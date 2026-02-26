import React from "react";
import { Link } from "react-router-dom";

const Dashboard = () => {

  // Dummy Data
  const exploreCourses = [
    {
      title: "React - The Complete Guide",
      platform: "Udemy",
      link: "https://www.udemy.com/",
      image: "https://source.unsplash.com/400x250/?reactjs"
    },
    {
      title: "Full Stack Web Development",
      platform: "Coursera",
      link: "https://www.coursera.org/",
      image: "https://source.unsplash.com/400x250/?webdevelopment"
    }
  ];

  const savedCourses = [
    { title: "Node.js Masterclass", platform: "Udemy" },
    { title: "UI/UX Design Basics", platform: "Coursera" }
  ];

  const recentlyViewed = [
    { title: "MongoDB for Beginners", platform: "Udemy" },
    { title: "JavaScript Advanced Concepts", platform: "Coursera" }
  ];

  const recommendedCourses = [
    { title: "Next.js Complete Bootcamp", level: "Intermediate" },
    { title: "Data Structures & Algorithms", level: "Advanced" }
  ];

  return (
    <div className="min-h-screen bg-gray-100">

      {/* NAVBAR */}
      <nav className="bg-black text-white flex justify-between items-center px-10 py-5 shadow-lg">
        <div className="text-2xl font-bold tracking-wide">
          LearningX
        </div>

        <div className="flex space-x-10 text-lg font-semibold">

          <Link to="/courses" className="hover:text-yellow-400 transition">
            Courses
          </Link>

          <Link to="/mylearning" className="hover:text-yellow-400 transition">
            My Learning
          </Link>

          <Link to="/dashboard" className="text-yellow-400 border-b-2 border-yellow-400 pb-1">
            Dashboard
          </Link>

          <Link to="/userdetails" className="hover:text-yellow-400 transition">
            User Details
          </Link>

        </div>
      </nav>

      <div className="p-10">

        <h1 className="text-3xl font-bold mb-8 text-gray-800">
          📊 Student Dashboard
        </h1>

        {/* 🌐 Explore Online Courses */}
        <section className="mb-12">
          <h2 className="text-2xl font-semibold mb-6">🌐 Explore Online Courses</h2>

          <div className="grid md:grid-cols-2 gap-6">
            {exploreCourses.map((course, index) => (
              <div key={index} className="bg-white shadow-lg rounded-lg overflow-hidden hover:shadow-xl transition">

                <img src={course.image} alt={course.title} className="w-full h-48 object-cover" />

                <div className="p-5">
                  <h3 className="text-lg font-bold text-gray-800">{course.title}</h3>
                  <p className="text-gray-600 mb-4">Platform: {course.platform}</p>

                  <a
                    href={course.link}
                    target="_blank"
                    rel="noreferrer"
                    className="bg-yellow-400 px-4 py-2 rounded font-semibold hover:bg-yellow-500 transition"
                  >
                    Visit Course ▶
                  </a>
                </div>

              </div>
            ))}
          </div>
        </section>


        {/* 🔖 Saved Courses */}
        <section className="mb-12">
          <h2 className="text-2xl font-semibold mb-6">🔖 Saved Courses</h2>

          <div className="bg-white rounded-lg shadow p-6 space-y-4">
            {savedCourses.map((course, index) => (
              <div key={index} className="flex justify-between border-b pb-3">
                <span className="font-medium text-gray-700">{course.title}</span>
                <span className="text-gray-500">{course.platform}</span>
              </div>
            ))}
          </div>
        </section>


        {/* ▶ Recently Viewed */}
        <section className="mb-12">
          <h2 className="text-2xl font-semibold mb-6">▶ Recently Viewed</h2>

          <div className="bg-white rounded-lg shadow p-6 space-y-4">
            {recentlyViewed.map((course, index) => (
              <div key={index} className="flex justify-between border-b pb-3">
                <span className="font-medium text-gray-700">{course.title}</span>
                <span className="text-gray-500">{course.platform}</span>
              </div>
            ))}
          </div>
        </section>


        {/* ⭐ Recommended Courses */}
        <section>
          <h2 className="text-2xl font-semibold mb-6">⭐ Recommended Courses</h2>

          <div className="grid md:grid-cols-2 gap-6">
            {recommendedCourses.map((course, index) => (
              <div key={index} className="bg-white shadow rounded-lg p-6 hover:shadow-xl transition">
                <h3 className="text-lg font-bold text-gray-800">{course.title}</h3>
                <p className="text-gray-600 mt-2">Level: {course.level}</p>

                <button className="mt-4 bg-black text-white px-4 py-2 rounded hover:bg-gray-800 transition">
                  Enroll Now
                </button>
              </div>
            ))}
          </div>
        </section>

      </div>
    </div>
  );
};

export default Dashboard;