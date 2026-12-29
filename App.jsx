import ProtectedRoute from "./components/ProtectedRoute";
import { TaskProvider } from "./context/TaskContext";
import "./app.css";
import "./history.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Landing from "./pages/Landing";
import Home from "./pages/home";
import Archive from "./pages/archive";
import RecycleBin from "./pages/recyclebin";
import Login from "./pages/login";
import Register from "./pages/register";
import Completed from "./pages/Completed";
import Calendar from "./pages/Calendar";
import Settings from "./pages/Settings";
import History from "./pages/History";

function App() {
  return <BrowserRouter><TaskProvider><Routes>
    <Route path="/" element={<Landing />} />
    <Route path="/dashboard" element={<ProtectedRoute><Home /></ProtectedRoute>} />
    <Route path="/calendar" element={<ProtectedRoute><Calendar /></ProtectedRoute>} />
    <Route path="/archive" element={<ProtectedRoute><Archive /></ProtectedRoute>} />
    <Route path="/completed" element={<ProtectedRoute><Completed /></ProtectedRoute>} />
    <Route path="/history" element={<ProtectedRoute><History /></ProtectedRoute>} />
    <Route path="/recycle" element={<ProtectedRoute><RecycleBin /></ProtectedRoute>} />
    <Route path="/settings" element={<ProtectedRoute><Settings /></ProtectedRoute>} />
    <Route path="/login" element={<Login />} />
    <Route path="/register" element={<Register />} />
  </Routes></TaskProvider></BrowserRouter>;
}
export default App;
