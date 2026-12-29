import Layout from "../components/Layout";
import TaskCard from "../components/TaskCard";
import { useTasks } from "../context/TaskContext";

function Completed() {
  const {
    completedTasks,
    restoreTask,
    permanentlyDeleteTask,
  } = useTasks();

  return (
    <Layout>
      <h1>✅ Completed Tasks</h1>

      <p>Tasks you have finished.</p>

      <div className="task-section">
        {completedTasks.length === 0 ? (
          <div className="empty-state">
            <h3>No completed tasks</h3>
            <p>
              Tasks you complete will appear here.
            </p>
          </div>
        ) : (
          completedTasks.map((task) => (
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

export default Completed;