import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

const MyLearningPage = () => {
  const [savedCourses, setSavedCourses] = useState([]);
  const [timetable, setTimetable] = useState([]);
  const [notes, setNotes] = useState([]);
  const [task, setTask] = useState({ subject: "", time: "" });
  const [noteText, setNoteText] = useState("");
  const [selectedCourse, setSelectedCourse] = useState("");
  const [editingNoteId, setEditingNoteId] = useState(null);

  // ✅ Load Data
  useEffect(() => {
    const storedCourses = JSON.parse(localStorage.getItem("savedCourses")) || [];
    const storedNotes = JSON.parse(localStorage.getItem("notes")) || [];
    setSavedCourses(storedCourses);
    setNotes(storedNotes);
  }, []);

  // ✅ Save Notes
  const saveNote = () => {
    if (!noteText || !selectedCourse) return;

    let updated;

    if (editingNoteId) {
      updated = notes.map((note) =>
        note.id === editingNoteId
          ? { ...note, text: noteText, course: selectedCourse }
          : note
      );
      setEditingNoteId(null);
    } else {
      const newNote = {
        id: Date.now(),
        course: selectedCourse,
        text: noteText,
      };
      updated = [...notes, newNote];
    }

    setNotes(updated);
    localStorage.setItem("notes", JSON.stringify(updated));
    setNoteText("");
  };

  const editNote = (note) => {
    setNoteText(note.text);
    setSelectedCourse(note.course);
    setEditingNoteId(note.id);
  };

  const deleteNote = (id) => {
    const updated = notes.filter((note) => note.id !== id);
    setNotes(updated);
    localStorage.setItem("notes", JSON.stringify(updated));
  };

  // ✅ Completion Toggle
  const toggleCompleted = (title) => {
    const updated = savedCourses.map((course) =>
      course.title === title
        ? { ...course, completed: !course.completed }
        : course
    );

    setSavedCourses(updated);
    localStorage.setItem("savedCourses", JSON.stringify(updated));
  };

  // ✅ Timetable
  const addTask = () => {
    if (task.subject && task.time) {
      const updated = [...timetable, { ...task, id: Date.now() }];
      setTimetable(updated);
      setTask({ subject: "", time: "" });
    }
  };

  const removeTask = (id) => {
    setTimetable(timetable.filter((item) => item.id !== id));
  };

  return (
    <>
      {/* NAVBAR */}
      <nav className="bg-black text-white flex justify-between items-center px-10 py-5 shadow-lg">
        <div className="text-2xl font-bold">LearningX</div>
        <div className="flex space-x-8 text-lg font-semibold">
          <Link to="/courses" className="hover:text-yellow-400">Courses</Link>
          <Link to="/mylearning" className="text-yellow-400 border-b-2 border-yellow-400 pb-1">My Learning</Link>
          <Link to="/dashboard" className="hover:text-yellow-400">Dashboard</Link>
          <Link to="/userdetails" className="hover:text-yellow-400">User Details</Link>
        </div>
      </nav>

      <div className="min-h-screen bg-black text-gray-100 p-10">
        <h1 className="text-4xl font-bold mb-8">My Learning</h1>

        {/* ✅ Saved Courses */}
        <section className="mb-14">
          <h2 className="text-2xl text-gray-300 mb-6">Saved Courses</h2>

          {savedCourses.length === 0 && (
            <p className="text-gray-500">No courses added yet.</p>
          )}

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {savedCourses.map((course) => (
              <div key={course.title} className="bg-zinc-900 border border-gray-800 rounded-2xl p-6">
                <h3 className="text-xl font-semibold mb-3">{course.title}</h3>
                <p className="text-gray-400 text-sm mb-4">Instructor: {course.instructor}</p>

                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={course.completed || false}
                    onChange={() => toggleCompleted(course.title)}
                    className="w-5 h-5 accent-yellow-400 cursor-pointer"
                  />
                  <span className="text-gray-400 text-sm">Mark as Completed</span>
                </div>

                {course.completed && (
                  <p className="text-green-400 mt-2 font-semibold">✔ Completed</p>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* ✅ Notes Section */}
        <section className="mb-14">
          <h2 className="text-2xl text-gray-300 mb-6">📝 My Notes</h2>

          <div className="bg-zinc-900 border border-gray-800 rounded-2xl p-6 mb-6">
            <select
              value={selectedCourse}
              onChange={(e) => setSelectedCourse(e.target.value)}
              className="bg-black border border-gray-700 rounded-lg px-4 py-2 mb-4 w-full"
            >
              <option value="">Select Course</option>
              {savedCourses.map((course) => (
                <option key={course.title} value={course.title}>
                  {course.title}
                </option>
              ))}
            </select>

            <textarea
              placeholder="Write your notes here..."
              value={noteText}
              onChange={(e) => setNoteText(e.target.value)}
              className="w-full bg-black border border-gray-700 rounded-lg px-4 py-3 h-32 focus:border-yellow-400 focus:outline-none"
            />

            <button
              onClick={saveNote}
              className="mt-4 bg-yellow-400 text-black font-semibold px-6 py-2 rounded-lg hover:bg-yellow-500"
            >
              {editingNoteId ? "Update Note" : "Save Note"}
            </button>
          </div>

          {/* Notes List */}
          <div className="space-y-4">
            {notes.map((note) => (
              <div key={note.id} className="bg-zinc-900 border border-gray-800 rounded-xl p-4">
                <h4 className="text-yellow-400 font-semibold mb-2">{note.course}</h4>
                <p className="text-gray-300 mb-3">{note.text}</p>

                <div className="flex gap-4">
                  <button onClick={() => editNote(note)} className="text-blue-400 hover:underline">
                    Edit
                  </button>
                  <button onClick={() => deleteNote(note.id)} className="text-red-500 hover:underline">
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ✅ Timetable */}
        <section>
          <h2 className="text-2xl text-gray-300 mb-6">Timetable</h2>

          <div className="bg-zinc-900 border border-gray-800 rounded-2xl p-6 mb-6">
            <div className="grid md:grid-cols-3 gap-4">
              <input
                type="text"
                placeholder="Subject"
                value={task.subject}
                onChange={(e) => setTask({ ...task, subject: e.target.value })}
                className="bg-black border border-gray-700 rounded-lg px-4 py-2 focus:border-yellow-400 focus:outline-none"
              />
              <input
                type="time"
                value={task.time}
                onChange={(e) => setTask({ ...task, time: e.target.value })}
                className="bg-black border border-gray-700 rounded-lg px-4 py-2 focus:border-yellow-400 focus:outline-none"
              />
              <button
                onClick={addTask}
                className="bg-yellow-400 text-black font-semibold rounded-lg hover:bg-yellow-500"
              >
                Add Schedule
              </button>
            </div>
          </div>

          <div className="space-y-4">
            {timetable.map((item) => (
              <div key={item.id} className="flex justify-between bg-zinc-900 border border-gray-800 rounded-xl p-4">
                <div>
                  <h4 className="font-semibold">{item.subject}</h4>
                  <p className="text-gray-400">Time: {item.time}</p>
                </div>
                <button onClick={() => removeTask(item.id)} className="text-red-500">
                  Delete
                </button>
              </div>
            ))}
          </div>
        </section>
      </div>
    </>
  );
};

export default MyLearningPage;
