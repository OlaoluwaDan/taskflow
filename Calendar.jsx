import { useState } from "react";
import Layout from "../components/Layout";
import EditTaskModal from "../components/EditTaskModal";
import { useTasks } from "../context/TaskContext";

function Calendar() {
  const {
  tasks,
  updateTask,
  completeTask,
  archiveTask,
  deleteTask,
} = useTasks();

const [editingTask, setEditingTask] = useState(null);

  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedTask, setSelectedTask] = useState(null);

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const monthName = currentDate.toLocaleString("default", {
    month: "long",
  });

  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(
    year,
    month + 1,
    0
  ).getDate();

  function previousMonth() {
    setCurrentDate(new Date(year, month - 1, 1));
  }

  function nextMonth() {
    setCurrentDate(new Date(year, month + 1, 1));
  }

  function getTasksForDay(day) {
    const date = `${year}-${String(month + 1).padStart(
      2,
      "0"
    )}-${String(day).padStart(2, "0")}`;

    return tasks.filter((task) => task.dueDate === date);
  }

  const calendarDays = [];

  for (let i = 0; i < firstDay; i++) {
    calendarDays.push(null);
  }

  for (let day = 1; day <= daysInMonth; day++) {
    calendarDays.push(day);
  }

  return (
    <Layout>
      <div className="calendar-page">
      <div className="calendar-header">
        <div>
          <h1>📅 Your Calendar</h1>
<p className="calendar-subtitle">
  Keep track of your upcoming tasks and deadlines.
</p>
        </div>

        <div className="calendar-controls">
          <button onClick={previousMonth}>
            ← Previous
          </button>

          <h2>
            {monthName} {year}
          </h2>

          <button onClick={nextMonth}>
            Next →
          </button>
        </div>
      </div>

      <div className="calendar">
        <div className="calendar-weekdays">
          <div>Sun</div>
          <div>Mon</div>
          <div>Tue</div>
          <div>Wed</div>
          <div>Thu</div>
          <div>Fri</div>
          <div>Sat</div>
        </div>

        <div className="calendar-grid">
          {calendarDays.map((day, index) => (
            <div
              className={`calendar-day ${
                day === null ? "empty-day" : ""
              }`}
              key={index}
            >
              {day && (
                <>
                  <div className="calendar-date">
                    {day}
                  </div>

                  <div className="calendar-tasks">
                    {getTasksForDay(day).map((task) => (
                      <button
  className={`calendar-task priority-${task.priority || "medium"}`}
  key={task.id}
  onClick={() => setSelectedTask(task)}
>
  {task.title}
</button>
                    ))}
                  </div>
                </>
              )}
            </div>
          ))}
        </div>
      </div>
      {selectedTask && (
  <div
    className="task-details-overlay"
    onClick={() => setSelectedTask(null)}
  >
    <div
      className="task-details-modal"
      onClick={(e) => e.stopPropagation()}
    >
      <button
        className="close-details"
        onClick={() => setSelectedTask(null)}
      >
        ✕
      </button>

      <h2>{selectedTask.title}</h2>

      <p>
        {selectedTask.description || "No description"}
      </p>

      <div className="task-details-info">
        <p>
          ⭐ Priority:{" "}
          {selectedTask.priority || "medium"}
        </p>

        <p>
          📅 Start:{" "}
          {selectedTask.startDate || "Not set"}
        </p>

        <p>
          ⏰ Due:{" "}
          {selectedTask.dueDate || "Not set"}
        </p>
      </div>
      <div className="task-details-actions">
  <button
  className="edit-btn"
  onClick={() => {
    setEditingTask(selectedTask);
    setSelectedTask(null);
  }}
>
  ✏️ Edit
</button>

  <button
    className="complete-btn"
    onClick={async () => {
      await completeTask(selectedTask.id);
      setSelectedTask(null);
    }}
  >
    ✅ Complete
  </button>

  <button
    className="archive-btn"
    onClick={async () => {
      await archiveTask(selectedTask.id);
      setSelectedTask(null);
    }}
  >
    📦 Archive
  </button>

  <button
    className="delete-btn"
    onClick={async () => {
      await deleteTask(selectedTask.id);
      setSelectedTask(null);
    }}
  >
    🗑️ Delete
  </button>
</div>
    </div>
  </div>
)}
{editingTask && (
  <EditTaskModal
    task={editingTask}
    onClose={() => setEditingTask(null)}
    onSave={async (id, updatedTask) => {
      await updateTask(id, updatedTask);
      setEditingTask(null);
    }}
  />
)}
      </div>
    </Layout>
  );
}

export default Calendar;