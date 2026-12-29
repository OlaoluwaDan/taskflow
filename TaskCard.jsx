function TaskCard({
  task,
  onArchive,
  onDelete,
  onRestore,
  onEdit,
  onComplete,
  showRestore = false,
}) {
  return (
    <div className="task-card">
<h3>{task.title}</h3>

<p>
  {task.description || "No description"}
</p>

<div className={`priority priority-${task.priority || "medium"}`}>
  {task.priority === "high" && "🔴 High Priority"}
  {task.priority === "medium" && "🟡 Medium Priority"}
  {task.priority === "low" && "🟢 Low Priority"}
</div>

      <div className="task-dates">
        <p>
          📅 Start: {task.startDate || "Not set"}
        </p>

        <p>
          ⏰ Due: {task.dueDate || "Not set"}
        </p>
      </div>


      <div className="task-actions">
        {showRestore ? (
          <>
            <button
              className="restore-btn"
              onClick={() => onRestore(task.id)}
            >
              ↩️ Restore
            </button>

            <button
              className="delete-btn"
              onClick={() => onDelete(task.id)}
            >
              ❌ Permanently Delete
            </button>
          </>
        ) : (
          <>
            <button
              className="complete-btn"
              onClick={() => onComplete(task.id)}
            >
              ✅ Complete
            </button>

            <button
              className="edit-btn"
              onClick={() => onEdit(task)}
            >
              ✏️ Edit
            </button>

            <button
              className="archive-btn"
              onClick={() => onArchive(task.id)}
            >
              📦 Archive
            </button>

            <button
              className="delete-btn"
              onClick={() => onDelete(task.id)}
            >
              🗑️ Delete
            </button>
          </>
        )}
      </div>
    </div>
  );
}

export default TaskCard;