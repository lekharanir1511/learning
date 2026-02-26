import { Link } from "react-router-dom";
import { useState } from "react";

export default function UserDetails() {

  const [user] = useState({
    firstName: "Lekha",
    lastName: "Rani",
    email: "lekha@gmail.com",
    country: "India",
    username: "lekharani",
    bio: "Passionate MERN Stack Developer & Lifelong Learner 🚀"
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black text-white">

      {/* ================= NAVBAR ================= */}
      <nav className="bg-black text-white flex justify-between items-center px-10 py-5 shadow-lg border-b border-gray-800">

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
            className="hover:text-yellow-400 transition duration-300"
          >
            My Learning
          </Link>

          <Link
            to="/dashboard"
            className="hover:text-yellow-400 transition duration-300"
          >
            Dashboard
          </Link>

          {/* Active Page Highlight */}
          <Link
            to="/userdetails"
            className="text-yellow-400 border-b-2 border-yellow-400 pb-1"
          >
            User Details
          </Link>

        </div>
      </nav>

      {/* ================= PROFILE CARD ================= */}
      <div className="max-w-5xl mx-auto mt-12 bg-gray-900 rounded-2xl shadow-2xl p-10 border border-gray-800">

        {/* Profile Top Section */}
        <div className="flex items-center gap-6 mb-10">

          <div className="w-24 h-24 rounded-full bg-yellow-400 flex items-center justify-center text-black text-3xl font-bold">
            {user.firstName.charAt(0)}
          </div>

          <div>
            <h1 className="text-3xl font-bold">
              {user.firstName} {user.lastName}
            </h1>
            <p className="text-gray-400 mt-1">{user.email}</p>
            <p className="text-yellow-400 mt-2 text-sm">
              🌟 Premium Learner
            </p>
          </div>

        </div>

        {/* Learning Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">

          <div className="bg-black p-6 rounded-xl border border-gray-800 text-center">
            <p className="text-3xl font-bold text-yellow-400">8</p>
            <p className="text-gray-400 text-sm mt-2">Courses Enrolled</p>
          </div>

          <div className="bg-black p-6 rounded-xl border border-gray-800 text-center">
            <p className="text-3xl font-bold text-green-400">5</p>
            <p className="text-gray-400 text-sm mt-2">Completed</p>
          </div>

          <div className="bg-black p-6 rounded-xl border border-gray-800 text-center">
            <p className="text-3xl font-bold text-blue-400">3</p>
            <p className="text-gray-400 text-sm mt-2">In Progress</p>
          </div>

          <div className="bg-black p-6 rounded-xl border border-gray-800 text-center">
            <p className="text-3xl font-bold text-purple-400">5</p>
            <p className="text-gray-400 text-sm mt-2">Certificates</p>
          </div>

        </div>

        {/* Profile Form */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          <div>
            <label className="text-gray-400 text-sm">First Name</label>
            <input
              type="text"
              value={user.firstName}
              readOnly
              className="w-full mt-2 p-3 rounded-lg bg-black border border-gray-700 focus:border-yellow-400 focus:outline-none"
            />
          </div>

          <div>
            <label className="text-gray-400 text-sm">Last Name</label>
            <input
              type="text"
              value={user.lastName}
              readOnly
              className="w-full mt-2 p-3 rounded-lg bg-black border border-gray-700 focus:border-yellow-400 focus:outline-none"
            />
          </div>

          <div className="md:col-span-2">
            <label className="text-gray-400 text-sm">Email</label>
            <input
              type="email"
              value={user.email}
              readOnly
              className="w-full mt-2 p-3 rounded-lg bg-black border border-gray-700 focus:border-yellow-400 focus:outline-none"
            />
          </div>

          <div>
            <label className="text-gray-400 text-sm">Country</label>
            <input
              type="text"
              value={user.country}
              readOnly
              className="w-full mt-2 p-3 rounded-lg bg-black border border-gray-700 focus:border-yellow-400 focus:outline-none"
            />
          </div>

          <div>
            <label className="text-gray-400 text-sm">Username</label>
            <input
              type="text"
              value={user.username}
              readOnly
              className="w-full mt-2 p-3 rounded-lg bg-black border border-gray-700 focus:border-yellow-400 focus:outline-none"
            />
          </div>

          <div className="md:col-span-2">
            <label className="text-gray-400 text-sm">Bio</label>
            <textarea
              value={user.bio}
              rows="3"
              readOnly
              className="w-full mt-2 p-3 rounded-lg bg-black border border-gray-700 focus:border-yellow-400 focus:outline-none"
            />
          </div>

        </div>

        {/* Action Buttons */}
        <div className="flex justify-end gap-4 mt-10">

          <button className="px-6 py-3 bg-gray-800 rounded-lg hover:bg-gray-700 transition">
            Edit Profile
          </button>

          <button className="px-6 py-3 bg-yellow-400 text-black font-semibold rounded-lg hover:bg-yellow-300 transition">
            Save Changes
          </button>

        </div>

      </div>

    </div>
  );
}