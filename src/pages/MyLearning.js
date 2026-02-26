import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

export default function MyLearning() {

  const [courses, setCourses] = useState([]);

  // 🔥 Fetch from Backend (MongoDB Ready)
  useEffect(() => {
    axios.get("http://localhost:5000/api/enrolled")
      .then(res => {
        setCourses(res.data);
      })
      .catch(err => {
        console.log("Backend not connected, using dummy data");

        // Fallback Dummy Data
        setCourses([
          {
            title: "React - The Complete Guide",
            instructor: "Maximilian Schwarzmüller",
            progress: 100,
            lastLesson: "Redux Section",
            lastAccessed: "Yesterday"
          },
          {
            title: "MERN Stack Course",
            instructor: "Udemy",
            progress: 60,
            lastLesson: "MongoDB Setup",
            lastAccessed: "2 Days Ago"
          }
        ]);
      });
  }, []);

  return (
    <div className="min-h-screen bg-gray-100">

      {/* NAVBAR */}
      <nav className="bg-black text-white flex justify-between items-center px-10 py-5 shadow-lg">
        
        <div className="text-2xl font-bold tracking-wide">
          LearningX
        </div>

        <div className="flex space-x-10 text-lg font-semibold">
          
          <Link 
            to="/courses" 
            className="hover:text-yellow-400 transition duration-300"
          >
            Courses
          </Link>

          <Link 
            to="/mylearning" 
            className="text-yellow-400 border-b-2 border-yellow-400 pb-1"
          >
            My Learning
          </Link>

          <Link 
            to="/dashboard" 
            className="hover:text-yellow-400 transition duration-300"
          >
            Dashboard
          </Link>

          <Link 
            to="/userdetails" 
            className="hover:text-yellow-400 transition duration-300"
          >
            User Details
          </Link>

        </div>
      </nav>

      {/* PAGE CONTENT */}
      <div className="px-10 py-12">

        <h1 className="text-3xl font-bold mb-10 text-black">
          My Learning
        </h1>

        {/* 🔔 Reminder */}
        <div className="bg-yellow-100 border-l-4 border-yellow-500 p-4 mb-8 rounded">
          <p className="text-black font-medium">
            🔔 Reminder: Continue your learning journey today!
          </p>
        </div>

        {/* COURSES GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

          {courses.map((course, index) => (
            <div key={index} className="bg-white rounded-xl shadow-lg p-6">

              <h2 className="text-xl font-semibold text-black">
                {course.title}
              </h2>

              <p className="text-gray-600 mb-3">
                {course.instructor}
              </p>

              {/* 🏆 Achievement Badge */}
              <div className="mb-4">
                {course.progress === 100 && (
                  <span className="bg-green-500 text-white px-3 py-1 rounded-full text-sm">
                    Advanced
                  </span>
                )}
                {course.progress >= 50 && course.progress < 100 && (
                  <span className="bg-blue-500 text-white px-3 py-1 rounded-full text-sm">
                    Intermediate
                  </span>
                )}
                {course.progress < 50 && (
                  <span className="bg-gray-500 text-white px-3 py-1 rounded-full text-sm">
                    Beginner
                  </span>
                )}
              </div>

              {/* 📊 Progress Bar */}
              <div className="w-full bg-gray-200 rounded-full h-3 mb-3">
                <div
                  className="bg-yellow-400 h-3 rounded-full transition-all duration-500"
                  style={{ width: `${course.progress}%` }}
                ></div>
              </div>

              <p className="text-sm text-gray-500 mb-4">
                Progress: {course.progress}% <br />
                Last Lesson: {course.lastLesson} <br />
                Last Accessed: {course.lastAccessed}
              </p>

              {/* ▶ Resume Button */}
              <button className="bg-black text-white px-4 py-2 rounded mr-3 hover:bg-gray-800 transition">
                Resume
              </button>

              {/* ⭐ Certificate Button */}
              {course.progress === 100 && (
                <button className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 transition">
                  Download Certificate
                </button>
              )}

            </div>
          ))}

        </div>

        {/* 📅 Weekly Study Planner */}
        <div className="mt-16 bg-white p-8 rounded-xl shadow-md">

          <h2 className="text-2xl font-bold mb-6 text-black">
            Weekly Study Planner
          </h2>

          <ul className="space-y-3 text-gray-700">
            <li>📘 Monday: React Hooks</li>
            <li>📗 Tuesday: MongoDB Queries</li>
            <li>📙 Wednesday: Node.js APIs</li>
            <li>📕 Thursday: Cyber Security Basics</li>
            <li>📓 Friday: Practice Project</li>
          </ul>

        </div>

      </div>
    </div>
  );
}