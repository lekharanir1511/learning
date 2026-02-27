import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

const Dashboard = () => {

  const [totalCourses, setTotalCourses] = useState(0);
  const [completedCourses, setCompletedCourses] = useState(0);
  const [activeCourses, setActiveCourses] = useState(0);
  const [totalNotes, setTotalNotes] = useState(0);
  const [totalTasks, setTotalTasks] = useState(0);

  useEffect(() => {
    // Fetch enrolled courses
    fetch('http://localhost:5000/api/enrolled')
      .then(res => res.json())
      .then(data => {
        const total = data.length;
        const completed = data.filter(c => c.completed).length;
        const active = total - completed;
        setTotalCourses(total);
        setCompletedCourses(completed);
        setActiveCourses(active);
      })
      .catch(err => console.error('Error fetching enrolled:', err));

    // Fetch notes
    fetch('http://localhost:5000/api/notes')
      .then(res => res.json())
      .then(data => setTotalNotes(data.length))
      .catch(err => console.error('Error fetching notes:', err));

    // Fetch schedules
    fetch('http://localhost:5000/api/schedule')
      .then(res => res.json())
      .then(data => setTotalTasks(data.length))
      .catch(err => console.error('Error fetching schedules:', err));
  }, []);

  const badges = [
    { title: "Beginner", condition: completedCourses >= 1 },
    { title: "Intermediate", condition: completedCourses >= 5 },
    { title: "Pro Learner", condition: completedCourses >= 10 }
  ];

  const activityTimeline = [
    "Completed React Course",
    "Added New Note",
    "Scheduled Timetable Task",
    "Completed Node.js Course"
  ];

  const upcomingTasks = [
    { task: "React Revision", time: "10:00 AM" },
    { task: "Backend Practice", time: "2:00 PM" }
  ];

  return (
    <div className="min-h-screen bg-black text-white">

      {/* NAVBAR */}
      <nav className="bg-black border-b border-gray-800 flex justify-between items-center px-10 py-5">
        <div className="text-2xl font-bold">LearningX</div>
        <div className="flex space-x-8 text-lg">
          <Link to="/courses" className="hover:text-yellow-400">Courses</Link>
          <Link to="/mylearning" className="hover:text-yellow-400">My Learning</Link>
          <Link to="/dashboard" className="text-yellow-400 border-b-2 border-yellow-400 pb-1">Dashboard</Link>
          <Link to="/userdetails" className="hover:text-yellow-400">User Details</Link>
        </div>
      </nav>

      <div className="p-10">
        <h1 className="text-4xl font-bold mb-10">📊 Student Dashboard</h1>

        {/* ================= STATS CARDS ================= */}
        <section className="grid md:grid-cols-3 lg:grid-cols-5 gap-6 mb-12">
          {[
            { label: "Total Courses", value: totalCourses },
            { label: "Completed", value: completedCourses },
            { label: "Active", value: activeCourses },
            { label: "Total Notes", value: totalNotes },
            { label: "Total Tasks", value: totalTasks }
          ].map((stat, index) => (
            <div key={index} className="bg-zinc-900 border border-gray-800 rounded-2xl p-6 text-center hover:scale-105 transition">
              <h2 className="text-3xl font-bold text-yellow-400">{stat.value}</h2>
              <p className="text-gray-400 mt-2">{stat.label}</p>
            </div>
          ))}
        </section>

        {/* ================= BADGES ================= */}
        <section className="mb-12">
          <h2 className="text-2xl font-semibold mb-6">🏆 Achievements</h2>
          <div className="flex gap-6 flex-wrap">
            {badges.map((badge, index) => (
              <div
                key={index}
                className={`px-6 py-3 rounded-full border ${badge.condition ? "border-yellow-400 text-yellow-400" : "border-gray-700 text-gray-600"}`}
              >
                {badge.title}
              </div>
            ))}
          </div>
        </section>

        {/* ================= ACTIVITY TIMELINE ================= */}
        <section className="bg-zinc-900 border border-gray-800 rounded-2xl p-8 mb-12">
          <h2 className="text-2xl font-semibold mb-6">📜 Activity Timeline</h2>
          <div className="space-y-4">
            {activityTimeline.map((activity, index) => (
              <div key={index} className="flex items-center gap-4">
                <div className="w-3 h-3 bg-yellow-400 rounded-full"></div>
                <p className="text-gray-300">{activity}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ================= UPCOMING TASKS ================= */}
        <section>
          <h2 className="text-2xl font-semibold mb-6">⏰ Upcoming Tasks</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {upcomingTasks.map((task, index) => (
              <div key={index} className="bg-zinc-900 border border-gray-800 rounded-2xl p-6 hover:scale-105 transition">
                <h3 className="text-lg font-bold text-yellow-400">{task.task}</h3>
                <p className="text-gray-400 mt-2">Time: {task.time}</p>
              </div>
            ))}
          </div>
        </section>

      </div>
    </div>
  );
};

export default Dashboard;
