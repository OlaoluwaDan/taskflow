import Layout from "../components/Layout";
import TaskCard from "../components/TaskCard";
import { useTasks } from "../context/TaskContext";

function Archive() {
  const {
  archivedTasks,
  restoreTask,
  permanentlyDeleteTask,
} = useTasks();

  return (
    <Layout>
      <h1>📦 Archive</h1>

      <p>Tasks you've archived are kept here.</p>

      <div className="task-section">
        {archivedTasks.length === 0 ? (
          <div className="empty-state">
            <h3>No archived tasks</h3>
            <p>Tasks you archive will appear here.</p>
          </div>
        ) : (
          archivedTasks.map((task) => (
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

export default Archive;