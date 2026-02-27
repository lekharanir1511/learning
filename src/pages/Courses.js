import CourseCard from "../components/CourseCard";
import { Link } from "react-router-dom";
import { useState } from "react";

export default function Courses() {

  const [searchTerm, setSearchTerm] = useState("");

  // ✅ Save Course Function
  const saveToMyLearning = async (course) => {
    try {
      const response = await fetch('http://localhost:5000/api/enrolled', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: course.title,
          instructor: course.instructor,
          image: course.image
        })
      });
      if (response.ok) {
        alert("Course Saved Successfully ✅");
      } else {
        alert("Failed to save course");
      }
    } catch (err) {
      console.error('Error saving course:', err);
      alert("Error saving course");
    }
  };

  const webDevCourses = [
    {
      title: "The Complete 2024 Web Development Bootcamp",
      instructor: "Dr. Angela Yu",
      image: "https://img-c.udemycdn.com/course/480x270/1565838_e54e_16.jpg",
      link: "https://www.udemy.com/course/the-complete-web-development-bootcamp/"
    },
    {
      title: "HTML, CSS & JavaScript for Beginners",
      instructor: "Coursera",
      image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085",
      link: "https://www.coursera.org/specializations/web-design"
    },
    {
      title: "React - The Complete Guide",
      instructor: "Maximilian Schwarzmüller",
      image: "https://img-c.udemycdn.com/course/480x270/1362070_b9a1_2.jpg",
      link: "https://www.udemy.com/course/react-the-complete-guide-incl-redux/"
    },
    {
      title: "JavaScript Masterclass",
      instructor: "Udemy",
      image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c",
      link: "https://www.udemy.com/topic/javascript/"
    },
    {
      title: "Frontend Developer Career Path",
      instructor: "Scrimba",
      image: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6",
      link: "https://scrimba.com/learn/frontend"
    }
  ];

  const fullStackCourses = [
    {
      title: "Full Stack Web Development",
      instructor: "Coursera",
      image: "https://images.unsplash.com/photo-1518770660439-4636190af475",
      link: "https://www.coursera.org/professional-certificates/meta-full-stack-developer"
    },
    {
      title: "MERN Stack Course",
      instructor: "Udemy",
      image: "https://images.unsplash.com/photo-1508780709619-79562169bc64",
      link: "https://www.udemy.com/topic/mern-stack/"
    },
    {
      title: "Node.js Complete Guide",
      instructor: "Udemy",
      image: "https://images.unsplash.com/photo-1504639725590-34d0984388bd",
      link: "https://www.udemy.com/course/nodejs-the-complete-guide/"
    },
    {
      title: "Django Full Stack",
      instructor: "Udemy",
      image: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d",
      link: "https://www.udemy.com/topic/django/"
    },
    {
      title: "Full Stack Open",
      instructor: "University of Helsinki",
      image: "https://images.unsplash.com/photo-1484417894907-623942c8ee29",
      link: "https://fullstackopen.com/en/"
    }
  ];

  const cyberCourses = [
    {
      title: "Google Cybersecurity Certificate",
      instructor: "Coursera",
      image: "https://images.unsplash.com/photo-1510519138101-570d1dca3d66",
      link: "https://www.coursera.org/professional-certificates/google-cybersecurity"
    },
    {
      title: "Complete Cyber Security Course",
      instructor: "Udemy",
      image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b",
      link: "https://www.udemy.com/course/the-complete-internet-security-privacy-course-volume-1/"
    },
    {
      title: "Ethical Hacking Bootcamp",
      instructor: "Udemy",
      image: "https://images.unsplash.com/photo-1507149833265-60c372daea22",
      link: "https://www.udemy.com/topic/ethical-hacking/"
    },
    {
      title: "Cyber Security Specialization",
      instructor: "Coursera",
      image: "https://images.unsplash.com/photo-1563986768609-322da13575f3",
      link: "https://www.coursera.org/specializations/it-security"
    },
    {
      title: "Network Security",
      instructor: "Udemy",
      image: "https://images.unsplash.com/photo-1555949963-aa79dcee981c",
      link: "https://www.udemy.com/topic/network-security/"
    }
  ];

  const Section = ({ title, courses }) => (
    <div className="mb-16">
      <h2 className="text-3xl font-bold mb-8 text-white border-b border-gray-300 pb-2">
        {title}
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
        {courses.map((course, index) => (
          <CourseCard
            key={index}
            {...course}
            onSave={() => saveToMyLearning(course)}
          />
        ))}
      </div>
    </div>
  );

  // Filter courses based on search term
  const filteredWebDevCourses = webDevCourses.filter(course =>
    course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    course.instructor.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const filteredFullStackCourses = fullStackCourses.filter(course =>
    course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    course.instructor.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const filteredCyberCourses = cyberCourses.filter(course =>
    course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    course.instructor.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-black text-white">

      {/* NAVBAR */}
      <nav className="bg-black text-white flex justify-between items-center px-10 py-5 shadow-lg">
        <div className="text-2xl font-bold tracking-wide">
          LearningX
        </div>

        <div className="flex space-x-10 text-lg font-semibold">
          <Link to="/courses" className="text-yellow-400 border-b-2 border-yellow-400 pb-1">
            Courses
          </Link>

          <Link to="/mylearning" className="hover:text-yellow-400 transition duration-300">
            My Learning
          </Link>

          <Link to="/dashboard" className="hover:text-yellow-400 transition duration-300">
            Dashboard
          </Link>

          <Link to="/userdetails" className="hover:text-yellow-400 transition duration-300">
            User Details
          </Link>
        </div>
      </nav>

      <div className="px-10 py-12">
        {/* Search Bar */}
        <div className="mb-8">
          <input
            type="text"
            placeholder="Search courses by title or instructor..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full max-w-md bg-black border border-gray-700 rounded-lg px-4 py-2 focus:border-yellow-400 focus:outline-none text-white"
          />
        </div>

        <Section title="Web Development" courses={filteredWebDevCourses} />
        <Section title="Full Stack Development" courses={filteredFullStackCourses} />
        <Section title="Cyber Security" courses={filteredCyberCourses} />
      </div>

    </div>
  );
}