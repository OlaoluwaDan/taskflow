import { useState } from "react";
import Layout from "../components/Layout";
import NewTaskModal from "../components/NewTaskModal";
import EditTaskModal from "../components/EditTaskModal";
import TaskCard from "../components/TaskCard";
import { useTasks } from "../context/TaskContext";


function Home() {
  const {
  tasks,
  completedTasks,
  archivedTasks,
  addTask,
  updateTask,
  completeTask,
  archiveTask,
  deleteTask,
} = useTasks();

  const completedCount = completedTasks.length;
  const archivedCount = archivedTasks.length;
  const [showModal, setShowModal] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [priorityFilter, setPriorityFilter] = useState("all");
  const [sortOption, setSortOption] = useState("newest");
  function getTime(timestamp) {
  if (!timestamp) return 0;

  if (timestamp.toDate) {
    return timestamp.toDate().getTime();
  }

  return new Date(timestamp).getTime();
}

function compareDates(a, b) {
  if (!a) return 1;
  if (!b) return -1;

  return new Date(a) - new Date(b);
}

function priorityValue(priority) {
  if (priority === "high") return 3;
  if (priority === "medium") return 2;
  if (priority === "low") return 1;

  return 0;
}
  const filteredTasks = tasks
  .filter((task) => {
    const search = searchTerm.toLowerCase();

    const matchesSearch =
      task.title.toLowerCase().includes(search) ||
      (task.description || "")
        .toLowerCase()
        .includes(search);

    const matchesPriority =
      priorityFilter === "all" ||
      task.priority === priorityFilter;

    return matchesSearch && matchesPriority;
  })
  .sort((a, b) => {
    if (sortOption === "newest") {
      return getTime(b.createdAt) - getTime(a.createdAt);
    }

    if (sortOption === "oldest") {
      return getTime(a.createdAt) - getTime(b.createdAt);
    }

    if (sortOption === "dueSoon") {
      return compareDates(a.dueDate, b.dueDate);
    }

    if (sortOption === "dueLate") {
      return compareDates(b.dueDate, a.dueDate);
    }

    if (sortOption === "priorityHigh") {
      return priorityValue(b.priority) - priorityValue(a.priority);
    }

    if (sortOption === "priorityLow") {
      return priorityValue(a.priority) - priorityValue(b.priority);
    }

    return 0;
  });
  const totalTasks = tasks.length;

const highPriorityTasks = tasks.filter(
  (task) => task.priority === "high"
).length;

  return (
    <Layout>
      <div className="dashboard-header">
        <div>
          <h1>Welcome back! 👋</h1>
          <p>
            Manage your tasks efficiently with TaskFlow.
          </p>
        </div>

        <div className="dashboard-stats">

  <div className="stat-card">
    <span>📋</span>
    <div>
      <h3>{totalTasks}</h3>
      <p>Active Tasks</p>
    </div>
  </div>

  <div className="stat-card">
    <span>🔴</span>
    <div>
      <h3>{highPriorityTasks}</h3>
      <p>High Priority</p>
    </div>
  </div>

  <div className="stat-card">
    <span>✅</span>
    <div>
      <h3>{completedCount}</h3>
      <p>Completed</p>
    </div>
  </div>

  <div className="stat-card">
    <span>📦</span>
    <div>
      <h3>{archivedCount}</h3>
      <p>Archived</p>
    </div>
  </div>

</div>

        <button
          className="new-task-btn"
          onClick={() => setShowModal(true)}
        >
          + New Task
        </button>
      </div>

      

      <div className="task-section">
        <h2>Today's Tasks</h2>

        <div className="task-filters">
  <input
    type="text"
    placeholder="🔎 Search tasks..."
    value={searchTerm}
    onChange={(e) => setSearchTerm(e.target.value)}
  />

  <select
    value={priorityFilter}
    onChange={(e) =>
      setPriorityFilter(e.target.value)
    }
  >
    <option value="all">All Priorities</option>
    <option value="high">🔴 High</option>
    <option value="medium">🟡 Medium</option>
    <option value="low">🟢 Low</option>
  </select>
  <select
  value={sortOption}
  onChange={(e) => setSortOption(e.target.value)}
>
  <option value="newest">🆕 Newest First</option>
  <option value="oldest">📜 Oldest First</option>
  <option value="dueSoon">📅 Due Soonest</option>
  <option value="dueLate">📅 Due Latest</option>
  <option value="priorityHigh">
    🔴 Highest Priority
  </option>
  <option value="priorityLow">
    🟢 Lowest Priority
  </option>
</select>
</div>

        {filteredTasks.length === 0 ? (
          <div className="empty-state">
            <h3>No tasks yet</h3>

            <p>
              Click "New Task" to create your first task.
            </p>
          </div>
        ) : (
          filteredTasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              onEdit={(selectedTask) =>
                setEditingTask(selectedTask)
              }
              onComplete={completeTask}
              onArchive={archiveTask}
              onDelete={deleteTask}
            />
          ))
        )}
      </div>

      {showModal && (
        <NewTaskModal
          onClose={() => setShowModal(false)}
          onSave={addTask}
        />
      )}

      {editingTask && (
        <EditTaskModal
          task={editingTask}
          onClose={() => setEditingTask(null)}
          onSave={updateTask}
        />
      )}
    </Layout>
  );
}

export default Home;