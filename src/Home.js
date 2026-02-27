import { Link, useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();

  return (
    <div className="bg-black min-h-screen text-white">

      {/* NAVBAR */}
      <nav className="flex justify-between items-center px-10 py-5 border-b border-gray-800">
        
        {/* Left */}
        <div className="text-xl font-bold">LearningX</div>

        {/* Center Menu */}
        <div className="flex space-x-10 text-lg">
          <Link to="/courses" className="hover:text-yellow-400">Courses</Link>
          <Link to="/mylearning" className="hover:text-yellow-400">My Learning</Link>
          <Link to="/dashboard" className="hover:text-yellow-400">Dashboard</Link>
          <Link to="/userdetails" className="hover:text-yellow-400">User Details</Link>
        </div>

        {/* Right */}
        <div className="space-x-4">
          <button onClick={() => navigate('/login')} className="px-4 py-1 border border-white rounded hover:bg-white hover:text-black">
            Log In
          </button>
          <button className="px-4 py-1 bg-white text-black rounded">
            Sign Up
          </button>
        </div>
      </nav>

      {/* HERO SECTION */}
      <div className="flex flex-col md:flex-row items-center justify-between px-10 py-20">

        {/* LEFT TEXT */}
        <div className="md:w-1/2">
          <h1 className="text-6xl font-bold leading-tight">
            EMPOWER YOUR FUTURE
            WITH  <br />
            SMART LEARNING <br />
          </h1>

          <button className="mt-8 px-6 py-3 border border-white rounded-full hover:bg-white hover:text-black">
            Courses →
          </button>
        </div>

        {/* RIGHT IMAGE */}
        <div className="md:w-1/2 mt-10 md:mt-0 flex justify-center">
          <img
            src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
            alt="student"
            className="rounded-3xl w-96"
          />
        </div>
      </div>

      {/* CARDS SECTION */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 px-10 pb-20">

        <div className="bg-blue-600 p-6 rounded-2xl">
          <h2 className="text-lg font-semibold">ALUMNI PROGRAM</h2>
          <p className="mt-4 text-2xl">EMPLOYMENT ASSISTANCE</p>
        </div>

        <div className="bg-gray-200 text-black p-6 rounded-2xl">
          <h2 className="text-lg font-semibold">LEARNING PLATFORM</h2>
          <p className="mt-4 text-2xl">WALKTHROUGH</p>
        </div>

        <div className="bg-yellow-400 text-black p-6 rounded-2xl">
          <h2 className="text-lg font-semibold">LEARNING PLATFORM</h2>
          <p className="mt-4 text-4xl font-bold">700+</p>
        </div>

      </div>

    </div>
  );
}

export default Home;