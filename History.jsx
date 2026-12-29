import { useMemo, useState } from "react";
import Layout from "../components/Layout";
import { useTasks } from "../context/TaskContext";

const DAY_MS = 86400000;

function asDate(value) {
  if (!value) return null;
  if (typeof value.toDate === "function") return value.toDate();
  const result = value instanceof Date ? value : new Date(value);
  return Number.isNaN(result.getTime()) ? null : result;
}

function localDay(value) {
  if (!value) return null;

  // Firestore due dates are stored as YYYY-MM-DD strings.
  if (typeof value === "string") {
    const match = value.match(/^(\d{4})-(\d{2})-(\d{2})$/);
    if (match) {
      return new Date(Number(match[1]), Number(match[2]) - 1, Number(match[3]));
    }
  }

  const date = asDate(value);
  return date
    ? new Date(date.getFullYear(), date.getMonth(), date.getDate())
    : null;
}

function getTiming(task) {
  const due = localDay(task.dueDate);
  const completed = asDate(task.completedAt);

  if (!due || !completed) {
    return {
      type: "unknown",
      label: "Not enough data",
      detail: "Due date or completion time unavailable",
      days: null,
    };
  }

  const completedDate = new Date(
    completed.getFullYear(),
    completed.getMonth(),
    completed.getDate()
  );
  const days = Math.round((completedDate - due) / DAY_MS);

  if (days < 0) {
    const amount = Math.abs(days);
    return {
      type: "early",
      label: "Early",
      detail: `${amount} day${amount === 1 ? "" : "s"} early`,
      days,
    };
  }

  if (days === 0) {
    return { type: "ontime", label: "On time", detail: "Completed on the due date", days };
  }

  return {
    type: "late",
    label: "Late",
    detail: `${days} day${days === 1 ? "" : "s"} late`,
    days,
  };
}

function formatDate(value, withTime = false) {
  const date = asDate(value);
  if (!date) return "Not recorded";
  return new Intl.DateTimeFormat(undefined, withTime
    ? { dateStyle: "medium", timeStyle: "short" }
    : { dateStyle: "medium" }).format(date);
}

function startOfWeek(date) {
  const result = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  const day = (result.getDay() + 6) % 7; // Monday-based week
  result.setDate(result.getDate() - day);
  return result;
}

function dateKey(date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}

function History() {
  const { completedTasks = [], loading } = useTasks();
  const [period, setPeriod] = useState("weekly");
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");

  const records = useMemo(() => completedTasks.map((task) => ({
    ...task,
    timing: getTiming(task),
    completedDate: asDate(task.completedAt),
  })), [completedTasks]);

  const scored = records.filter((task) => task.timing.type !== "unknown");
  const earlyCount = scored.filter((task) => task.timing.type === "early").length;
  const onTimeCount = scored.filter((task) => task.timing.type === "ontime").length;
  const lateCount = scored.filter((task) => task.timing.type === "late").length;
  const onTimeRate = scored.length
    ? Math.round(((earlyCount + onTimeCount) / scored.length) * 100)
    : 0;

  const averageDays = scored.length
    ? scored.reduce((sum, task) => sum + task.timing.days, 0) / scored.length
    : null;

  // A completion streak counts consecutive calendar days with at least one completed task.
  const streak = useMemo(() => {
    const days = new Set(records
      .filter((task) => task.completedDate)
      .map((task) => dateKey(new Date(
        task.completedDate.getFullYear(),
        task.completedDate.getMonth(),
        task.completedDate.getDate()
      ))));

    if (!days.size) return 0;

    const today = new Date();
    today.setHours(0, 0, 0, 0);
    let cursor = today;

    // If nothing was completed today, allow a streak ending yesterday.
    if (!days.has(dateKey(cursor))) {
      cursor.setDate(cursor.getDate() - 1);
    }

    let count = 0;
    while (days.has(dateKey(cursor))) {
      count += 1;
      cursor.setDate(cursor.getDate() - 1);
    }
    return count;
  }, [records]);

  const chartData = useMemo(() => {
    const now = new Date();
    if (period === "weekly") {
      const currentWeek = startOfWeek(now);
      return Array.from({ length: 7 }, (_, index) => {
        const date = new Date(currentWeek);
        date.setDate(currentWeek.getDate() + index);
        const key = dateKey(date);
        const count = records.filter((task) =>
          task.completedDate && dateKey(new Date(
            task.completedDate.getFullYear(),
            task.completedDate.getMonth(),
            task.completedDate.getDate()
          )) === key
        ).length;
        return {
          label: new Intl.DateTimeFormat(undefined, { weekday: "short" }).format(date),
          count,
          key,
        };
      });
    }

    return Array.from({ length: 6 }, (_, index) => {
      const date = new Date(now.getFullYear(), now.getMonth() - (5 - index), 1);
      const count = records.filter((task) =>
        task.completedDate &&
        task.completedDate.getFullYear() === date.getFullYear() &&
        task.completedDate.getMonth() === date.getMonth()
      ).length;
      return {
        label: new Intl.DateTimeFormat(undefined, { month: "short" }).format(date),
        count,
        key: `${date.getFullYear()}-${date.getMonth()}`,
      };
    });
  }, [period, records]);

  const maxChartCount = Math.max(1, ...chartData.map((item) => item.count));

  const bestWeek = useMemo(() => {
    const weeks = new Map();
    scored.forEach((task) => {
      if (!task.completedDate) return;
      const key = dateKey(startOfWeek(task.completedDate));
      if (!weeks.has(key)) weeks.set(key, { total: 0, successful: 0 });
      const week = weeks.get(key);
      week.total += 1;
      if (task.timing.type === "early" || task.timing.type === "ontime") {
        week.successful += 1;
      }
    });

    let best = null;
    for (const [key, value] of weeks.entries()) {
      const rate = Math.round((value.successful / value.total) * 100);
      if (!best || rate > best.rate || (rate === best.rate && value.total > best.total)) {
        best = { key, rate, total: value.total };
      }
    }
    return best;
  }, [scored]);

  const visibleRecords = records
    .filter((task) => (task.title || "").toLowerCase().includes(search.toLowerCase()))
    .filter((task) => filter === "all" || task.timing.type === filter)
    .sort((a, b) => (b.completedDate?.getTime() || 0) - (a.completedDate?.getTime() || 0));

  const averageLabel = averageDays === null
    ? "—"
    : averageDays === 0
      ? "On deadline"
      : averageDays < 0
        ? `${Math.abs(averageDays).toFixed(1)} days early`
        : `${averageDays.toFixed(1)} days late`;

  return (
    <Layout>
      <div className="history-dashboard">
        <header className="history-hero">
          <div>
            <span className="history-kicker">TASKFLOW INSIGHTS</span>
            <h1>Your Performance</h1>
            <p>A clear picture of your productivity, consistency and deadline habits.</p>
          </div>
          <div className="history-completed-total">
            <span className="history-total-icon">✓</span>
            <div><strong>{completedTasks.length}</strong><span>Tasks completed</span></div>
          </div>
        </header>

        <section className="history-metric-grid" aria-label="Performance summary">
          <article className="history-metric-card history-metric-primary">
            <span className="history-metric-label">On-time rate</span>
            <strong>{scored.length ? `${onTimeRate}%` : "—"}</strong>
            <div className="history-progress-track">
              <span style={{ width: `${onTimeRate}%` }} />
            </div>
            <small>Early or on the deadline</small>
          </article>
          <article className="history-metric-card">
            <span className="history-metric-label">Average timing</span>
            <strong className="history-metric-text">{averageLabel}</strong>
            <small>Compared with your due dates</small>
          </article>
          <article className="history-metric-card">
            <span className="history-metric-label">Current streak</span>
            <strong>{streak} <em>day{streak === 1 ? "" : "s"}</em></strong>
            <small>Consecutive days with a completed task</small>
          </article>
          <article className="history-metric-card">
            <span className="history-metric-label">Best-performing week</span>
            <strong>{bestWeek ? `${bestWeek.rate}%` : "—"}</strong>
            <small>{bestWeek ? `${bestWeek.total} task${bestWeek.total === 1 ? "" : "s"} measured · week of ${formatDate(bestWeek.key)}` : "Not enough completion data yet"}</small>
          </article>
        </section>

        <section className="history-insights-grid">
          <article className="history-panel history-performance-panel">
            <div className="history-panel-heading">
              <div><span className="history-kicker">ACTIVITY</span><h2>Completion activity</h2></div>
              <div className="history-period-switch" role="group" aria-label="Chart period">
                <button className={period === "weekly" ? "selected" : ""} onClick={() => setPeriod("weekly")}>Week</button>
                <button className={period === "monthly" ? "selected" : ""} onClick={() => setPeriod("monthly")}>6 months</button>
              </div>
            </div>
            <div className="history-chart" aria-label={`Completed tasks by ${period === "weekly" ? "day this week" : "month over the last six months"}`}>
              {chartData.map((item) => (
                <div className="history-chart-column" key={item.key}>
                  <span className="history-chart-value">{item.count || ""}</span>
                  <div className="history-chart-bar-area">
                    <span className="history-chart-bar" style={{ height: `${item.count ? Math.max(8, (item.count / maxChartCount) * 100) : 3}%` }} />
                  </div>
                  <span className="history-chart-label">{item.label}</span>
                </div>
              ))}
            </div>
            <p className="history-chart-footnote">Based on the date each task was marked complete.</p>
          </article>

          <article className="history-panel history-breakdown-panel">
            <div className="history-panel-heading">
              <div><span className="history-kicker">DEADLINES</span><h2>How you did</h2></div>
              <span className="history-scored-total">{scored.length} measured</span>
            </div>
            <div className="history-breakdown">
              <div className="history-breakdown-row">
                <div><span className="history-dot early" />Early <strong>{earlyCount}</strong></div>
                <span>{scored.length ? Math.round(earlyCount / scored.length * 100) : 0}%</span>
              </div>
              <div className="history-breakdown-track"><span className="early" style={{ width: `${scored.length ? earlyCount / scored.length * 100 : 0}%` }} /></div>
              <div className="history-breakdown-row">
                <div><span className="history-dot ontime" />On time <strong>{onTimeCount}</strong></div>
                <span>{scored.length ? Math.round(onTimeCount / scored.length * 100) : 0}%</span>
              </div>
              <div className="history-breakdown-track"><span className="ontime" style={{ width: `${scored.length ? onTimeCount / scored.length * 100 : 0}%` }} /></div>
              <div className="history-breakdown-row">
                <div><span className="history-dot late" />Late <strong>{lateCount}</strong></div>
                <span>{scored.length ? Math.round(lateCount / scored.length * 100) : 0}%</span>
              </div>
              <div className="history-breakdown-track"><span className="late" style={{ width: `${scored.length ? lateCount / scored.length * 100 : 0}%` }} /></div>
            </div>
            <p className="history-breakdown-note">Tasks without a saved due date or completion time are excluded from deadline statistics.</p>
          </article>
        </section>

        <section className="history-panel history-table-panel">
          <div className="history-table-heading">
            <div><span className="history-kicker">YOUR RECORD</span><h2>Recent performance</h2><p>Every completed task, with its deadline result.</p></div>
            <div className="history-table-filters">
              <input type="search" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search tasks..." aria-label="Search task history" />
              <select value={filter} onChange={(event) => setFilter(event.target.value)} aria-label="Filter history">
                <option value="all">All results</option>
                <option value="early">Early</option>
                <option value="ontime">On time</option>
                <option value="late">Late</option>
                <option value="unknown">Timing unavailable</option>
              </select>
            </div>
          </div>

          {loading ? (
            <div className="history-table-empty">Loading your performance history...</div>
          ) : visibleRecords.length === 0 ? (
            <div className="history-table-empty">
              <strong>{records.length ? "No matching tasks" : "Your history starts here"}</strong>
              <span>{records.length ? "Try a different search or result filter." : "Complete a task and its performance will appear here."}</span>
            </div>
          ) : (
            <div className="history-table-scroll">
              <table className="history-table">
                <thead><tr><th>Task</th><th>Due date</th><th>Completed</th><th>Result</th><th>Difference</th></tr></thead>
                <tbody>
                  {visibleRecords.map((task) => (
                    <tr key={task.id}>
                      <td><strong>{task.title || "Untitled task"}</strong></td>
                      <td>{formatDate(task.dueDate)}</td>
                      <td>{formatDate(task.completedAt)}</td>
                      <td><span className={`history-result-pill ${task.timing.type}`}>{task.timing.label}</span></td>
                      <td className={`history-difference ${task.timing.type}`}>{task.timing.detail}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>

        <p className="history-data-note">Older completed tasks may not have a recorded completion time. Their deadline performance is shown as unavailable rather than estimated.</p>
      </div>
    </Layout>
  );
}

export default History;
