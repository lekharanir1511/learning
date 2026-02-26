import { Routes, Route } from "react-router-dom";
import Home from "./Home"; 
import Courses from "./pages/Courses";
import MyLearning from "./pages/MyLearning";
import Dashboard from "./pages/Dashboard";
import UserDetails from "./pages/UserDetails";
function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/courses" element={<Courses />} />
      <Route path="/mylearning" element={<MyLearning />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/userdetails" element={<UserDetails />} />
    </Routes>
  );
}

export default App;