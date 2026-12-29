import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  updateDoc,
} from "firebase/firestore";

import { onAuthStateChanged } from "firebase/auth";
import { db, auth } from "../Firebase";

const TaskContext = createContext();

export function TaskProvider({ children }) {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let unsubscribeTasks = null;

    const unsubscribeAuth = onAuthStateChanged(auth, (user) => {
      if (!user) {
        setTasks([]);
        setLoading(false);
        if (unsubscribeTasks) {
          unsubscribeTasks();
          unsubscribeTasks = null;
        }
        return;
      }

      setLoading(true);
      const tasksRef = collection(db, "users", user.uid, "tasks");
      const tasksQuery = query(tasksRef, orderBy("createdAt", "desc"));

      unsubscribeTasks = onSnapshot(
        tasksQuery,
        (snapshot) => {
          const taskList = snapshot.docs.map((task) => ({
            id: task.id,
            ...task.data(),
          }));
          setTasks(taskList);
          setLoading(false);
        },
        (error) => {
          console.error("Error loading tasks:", error);
          setLoading(false);
        }
      );
    });

    return () => {
      unsubscribeAuth();
      if (unsubscribeTasks) unsubscribeTasks();
    };
  }, []);

  async function addTask(task) {
    const user = auth.currentUser;
    if (!user) throw new Error("You must be logged in.");

    const tasksRef = collection(db, "users", user.uid, "tasks");
    await addDoc(tasksRef, {
      title: task.title,
      description: task.description,
      startDate: task.startDate,
      dueDate: task.dueDate,
      priority: task.priority || "medium",
      status: "active",
      createdAt: serverTimestamp(),
    });
  }

  async function updateTask(id, updatedTask) {
    const user = auth.currentUser;
    if (!user) throw new Error("You must be logged in.");

    const taskRef = doc(db, "users", user.uid, "tasks", id);
    await updateDoc(taskRef, {
      title: updatedTask.title,
      description: updatedTask.description,
      startDate: updatedTask.startDate,
      dueDate: updatedTask.dueDate,
      priority: updatedTask.priority || "medium",
    });
  }

  async function completeTask(id) {
    const user = auth.currentUser;
    if (!user) throw new Error("You must be logged in.");

    const taskRef = doc(db, "users", user.uid, "tasks", id);
    await updateDoc(taskRef, {
      status: "completed",
      completedAt: serverTimestamp(),
    });
  }

  async function archiveTask(id) {
    const user = auth.currentUser;
    if (!user) return;
    const taskRef = doc(db, "users", user.uid, "tasks", id);
    await updateDoc(taskRef, { status: "archived" });
  }

  async function deleteTask(id) {
    const user = auth.currentUser;
    if (!user) return;
    const taskRef = doc(db, "users", user.uid, "tasks", id);
    await updateDoc(taskRef, { status: "deleted" });
  }

  async function restoreTask(id) {
    const user = auth.currentUser;
    if (!user) return;
    const taskRef = doc(db, "users", user.uid, "tasks", id);
    await updateDoc(taskRef, { status: "active" });
  }

  async function permanentlyDeleteTask(id) {
    const user = auth.currentUser;
    if (!user) return;
    const taskRef = doc(db, "users", user.uid, "tasks", id);
    await deleteDoc(taskRef);
  }

  const activeTasks = tasks.filter((task) => task.status === "active");
  const completedTasks = tasks.filter((task) => task.status === "completed");
  const archivedTasks = tasks.filter((task) => task.status === "archived");
  const recycleBin = tasks.filter((task) => task.status === "deleted");

  return (
    <TaskContext.Provider
      value={{
        tasks: activeTasks,
        completedTasks,
        archivedTasks,
        recycleBin,
        loading,
        addTask,
        updateTask,
        completeTask,
        archiveTask,
        deleteTask,
        restoreTask,
        permanentlyDeleteTask,
      }}
    >
      {children}
    </TaskContext.Provider>
  );
}

export function useTasks() {
  return useContext(TaskContext);
}
