import Sidebar from "../components/Sidebar";

export default function UserDetails() {
  return (
    <div className="flex">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <div className="flex-1 p-10 bg-gray-100 min-h-screen flex justify-center items-start">
        <div className="bg-white p-8 rounded-xl shadow-md w-full max-w-md">
          <h2 className="text-2xl font-bold mb-6 text-center">
            User Profile
          </h2>

          <div className="space-y-4">
            <div>
              <label className="text-gray-600 block mb-1">Name</label>
              <input
                type="text"
                defaultValue="Rahul Kumar"
                className="w-full p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="text-gray-600 block mb-1">Email</label>
              <input
                type="email"
                defaultValue="rahul@gmail.com"
                className="w-full p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="text-gray-600 block mb-1">Phone</label>
              <input
                type="text"
                defaultValue="+91 9876543210"
                className="w-full p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <button className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition">
              Update Profile
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}