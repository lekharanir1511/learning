export default function CourseCard({
  title,
  instructor,
  image,
  link,
  onSave
}) {
  return (
    <div className="bg-white rounded-xl shadow-md hover:shadow-xl transition duration-300 flex flex-col h-full text-white">

      {/* Image */}
      <img
        src={image}
        alt={title}
        className="w-full h-40 object-cover rounded-t-xl"
      />

      {/* Content */}
      <div className="p-4 flex flex-col flex-grow">

        <h3 className="font-bold text-lg mb-1 text-black">
          {title}
        </h3>

        <p className="text-gray-600 text-sm mb-3">
          {instructor}
        </p>

        <a
          href={link}
          target="_blank"
          rel="noreferrer"
          className="text-blue-600 font-medium mb-4 hover:underline"
        >
          View Course →
        </a>

        {/* Button always at bottom */}
        <div className="mt-auto">
          <button
            onClick={onSave}
            className="w-full bg-black text-white py-2 rounded-lg hover:bg-gray-800 transition duration-300"
          >
            Save to My Learning 🔖
          </button>
        </div>

      </div>
    </div>
  );
}