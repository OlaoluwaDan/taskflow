import { useState } from "react";

function EditTaskModal({ task, onClose, onSave }) {
  const [title, setTitle] = useState(task.title || "");
  const [description, setDescription] = useState(
    task.description || ""
  );
  const [startDate, setStartDate] = useState(
    task.startDate || ""
  );
  const [dueDate, setDueDate] = useState(
    task.dueDate || ""
  );
  const [saving, setSaving] = useState(false);

  const [priority, setPriority] = useState(
  task.priority || "medium"
);

  async function handleSave() {
    if (!title.trim()) {
      alert("Please enter a task title.");
      return;
    }

    setSaving(true);

    try {
      await onSave(task.id, {
  title: title.trim(),
  description: description.trim(),
  startDate,
  dueDate,
  priority,
});

      onClose();
    } catch (error) {
      console.error("Error updating task:", error);
      alert("There was a problem updating your task.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="modal-overlay">
      <div className="modal">
        <h2>✏️ Edit Task</h2>

        <input
          type="text"
          placeholder="Task Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <textarea
          placeholder="Description"
          value={description}
          onChange={(e) =>
            setDescription(e.target.value)
          }
        />

        <label>Start Date</label>

        <input
          type="date"
          value={startDate}
          onChange={(e) =>
            setStartDate(e.target.value)
          }
        />

        <label>Due Date</label>

        <input
          type="date"
          value={dueDate}
          onChange={(e) =>
            setDueDate(e.target.value)
          }
        />

        <div className="modal-buttons">
          <button
            type="button"
            onClick={onClose}
            disabled={saving}
          >
            Cancel
          </button>

          <button
            type="button"
            onClick={handleSave}
            disabled={saving}
          >
            {saving ? "Saving..." : "Save Changes"}
          </button>
        </div>

        <label>Priority</label>

<select
  value={priority}
  onChange={(e) => setPriority(e.target.value)}
>
  <option value="low">🟢 Low</option>
  <option value="medium">🟡 Medium</option>
  <option value="high">🔴 High</option>
</select>
      </div>
    </div>
  );
}

export default EditTaskModal;