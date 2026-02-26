import React, { useState } from "react";

const MyLearningPage = () => {
  const [savedCourses] = useState([
    { id: 1, title: "React Basics", progress: "40%" },
    { id: 2, title: "Node.js Mastery", progress: "20%" },
  ]);

  const [timetable, setTimetable] = useState([]);
  const [task, setTask] = useState({ subject: "", time: "" });

  const addTask = () => {
    if (task.subject && task.time) {
      setTimetable([...timetable, { ...task, id: Date.now() }]);
      setTask({ subject: "", time: "" });
    }
  };

  const removeTask = (id) => {
    setTimetable(timetable.filter((item) => item.id !== id));
  };

  return (
    <div className="min-h-screen bg-black text-white p-8">
      <h1 className="text-4xl font-bold mb-8">My Learning</h1>

      {/* Saved Courses Section */}
      <section className="mb-12">
        <h2 className="text-2xl font-semibold mb-4 text-gray-300">
          Saved Courses
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {savedCourses.map((course) => (
            <div
              key={course.id}
              className="bg-zinc-900 border border-gray-800 rounded-2xl p-6 shadow-lg"
            >
              <h3 className="text-xl font-semibold mb-2">{course.title}</h3>
              <p className="text-gray-400">Progress: {course.progress}</p>
              <button className="mt-4 px-4 py-2 bg-purple-600 hover:bg-purple-700 rounded-lg text-sm">
                Continue Learning
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Timetable Section */}
      <section>
        <h2 className="text-2xl font-semibold mb-4 text-gray-300">
          Timetable
        </h2>

        <div className="bg-zinc-900 border border-gray-800 rounded-2xl p-6 mb-6">
          <div className="grid md:grid-cols-3 gap-4">
            <input
              type="text"
              placeholder="Subject"
              value={task.subject}
              onChange={(e) => setTask({ ...task, subject: e.target.value })}
              className="bg-black border border-gray-700 rounded-lg px-4 py-2 focus:outline-none focus:border-purple-600"
            />
            <input
              type="time"
              value={task.time}
              onChange={(e) => setTask({ ...task, time: e.target.value })}
              className="bg-black border border-gray-700 rounded-lg px-4 py-2 focus:outline-none focus:border-purple-600"
            />
            <button
              onClick={addTask}
              className="bg-purple-600 hover:bg-purple-700 rounded-lg px-4 py-2 font-semibold"
            >
              Add Schedule
            </button>
          </div>
        </div>

        <div className="space-y-4">
          {timetable.map((item) => (
            <div
              key={item.id}
              className="flex justify-between items-center bg-zinc-900 border border-gray-800 rounded-xl p-4"
            >
              <div>
                <h4 className="font-semibold">{item.subject}</h4>
                <p className="text-gray-400">Time: {item.time}</p>
              </div>
              <button
                onClick={() => removeTask(item.id)}
                className="text-red-500 hover:text-red-600"
              >
                Delete
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default MyLearningPage;
