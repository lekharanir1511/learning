import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

const MyLearningPage = () => {
  const [savedCourses, setSavedCourses] = useState([]);
  const [timetable, setTimetable] = useState([]);
  const [notes, setNotes] = useState([]);
  const [task, setTask] = useState({ subject: "", time: "", date: "" });
  const [noteText, setNoteText] = useState("");
  const [selectedCourse, setSelectedCourse] = useState("");
  const [editingNoteId, setEditingNoteId] = useState(null);

  // ✅ Load Data
  useEffect(() => {
    // Fetch saved courses from backend
    fetch('http://localhost:5000/api/enrolled')
      .then(res => res.json())
      .then(data => {
        const mapped = data.map(item => ({ ...item, id: item._id }));
        setSavedCourses(mapped);
      })
      .catch(err => console.error('Error fetching enrolled:', err));

    // Fetch notes from backend
    fetch('http://localhost:5000/api/notes')
      .then(res => res.json())
      .then(data => {
        const mapped = data.map(item => ({ id: item._id, course: item.course, text: item.content }));
        setNotes(mapped);
      })
      .catch(err => console.error('Error fetching notes:', err));

    // Fetch timetable from backend
    fetch('http://localhost:5000/api/schedule')
      .then(res => res.json())
      .then(data => {
        const mapped = data.map(item => ({ subject: item.subject, time: item.time, date: item.date, id: item._id }));
        setTimetable(mapped);
      })
      .catch(err => console.error('Error fetching schedules:', err));
  }, []);

  // ✅ Save Notes
  const saveNote = async () => {
    if (!noteText || !selectedCourse) return;

    if (editingNoteId) {
      // Update existing note
      try {
        const res = await fetch(`http://localhost:5000/api/notes/${editingNoteId}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ content: noteText, course: selectedCourse })
        });
        const updatedNote = await res.json();
        const updated = notes.map((note) =>
          note.id === editingNoteId
            ? { id: updatedNote._id, course: updatedNote.course, text: updatedNote.content }
            : note
        );
        setNotes(updated);
        setEditingNoteId(null);
      } catch (err) {
        console.error('Error updating note:', err);
      }
    } else {
      // Add new note
      try {
        const res = await fetch('http://localhost:5000/api/notes', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ course: selectedCourse, content: noteText })
        });
        const newNote = await res.json();
        const addedNote = { id: newNote._id, course: newNote.course, text: newNote.content };
        setNotes([...notes, addedNote]);
      } catch (err) {
        console.error('Error saving note:', err);
      }
    }

    setNoteText("");
    setSelectedCourse("");
  };

  const editNote = (note) => {
    setNoteText(note.text);
    setSelectedCourse(note.course);
    setEditingNoteId(note.id);
  };

  const deleteNote = async (id) => {
    try {
      await fetch(`http://localhost:5000/api/notes/${id}`, { method: 'DELETE' });
      const updated = notes.filter((note) => note.id !== id);
      setNotes(updated);
    } catch (err) {
      console.error('Error deleting note:', err);
    }
  };

  // ✅ Completion Toggle
  const toggleCompleted = async (title) => {
    const course = savedCourses.find(c => c.title === title);
    if (!course) return;

    const newCompleted = !course.completed;

    try {
      await fetch(`http://localhost:5000/api/enrolled/${course.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ completed: newCompleted })
      });

      const updated = savedCourses.map((c) =>
        c.title === title ? { ...c, completed: newCompleted } : c
      );
      setSavedCourses(updated);
    } catch (err) {
      console.error('Error updating completion:', err);
    }
  };

  // ✅ Timetable
  const addTask = async () => {
    if (task.subject && task.time && task.date) {
      try {
        const res = await fetch('http://localhost:5000/api/schedule', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(task)
        });
        const newItem = await res.json();
        setTimetable([...timetable, { subject: newItem.subject, time: newItem.time, date: newItem.date, id: newItem._id }]);
        setTask({ subject: "", time: "", date: "" });
      } catch (err) {
        console.error('Error adding schedule:', err);
      }
    }
  };

  const removeTask = async (id) => {
    try {
      await fetch(`http://localhost:5000/api/schedule/${id}`, { method: 'DELETE' });
      setTimetable(timetable.filter((item) => item.id !== id));
    } catch (err) {
      console.error('Error deleting schedule:', err);
    }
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
            <div className="grid md:grid-cols-4 gap-4">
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
              <input
                type="date"
                value={task.date}
                onChange={(e) => setTask({ ...task, date: e.target.value })}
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
                  <p className="text-gray-400">Time: {item.time} | Date: {item.date}</p>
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
