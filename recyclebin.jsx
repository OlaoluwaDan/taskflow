import Layout from "../components/Layout";
import TaskCard from "../components/TaskCard";
import { useTasks } from "../context/TaskContext";

function RecycleBin() {
  const {
  recycleBin,
  restoreTask,
  permanentlyDeleteTask,
} = useTasks();

  return (
    <Layout>
      <h1>🗑️ Recycle Bin</h1>

      <p>Deleted tasks are kept here.</p>

      <div className="task-section">
        {recycleBin.length === 0 ? (
          <div className="empty-state">
            <h3>Recycle Bin is empty</h3>
            <p>Deleted tasks will appear here.</p>
          </div>
        ) : (
          recycleBin.map((task) => (
            <TaskCard
  key={task.id}
  task={task}
  showRestore={true}
  onRestore={restoreTask}
  onDelete={permanentlyDeleteTask}
/>
          ))
        )}
      </div>
    </Layout>
  );
}

export default RecycleBin;