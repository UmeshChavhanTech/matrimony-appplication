const Matches = () => {
  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-4">Matches</h2>

      <div className="bg-white shadow-md rounded-lg p-4">
        <img
          src="https://via.placeholder.com/300"
          alt="profile"
          className="rounded-lg w-full"
        />

        <h3 className="mt-3 font-bold text-lg">Pradeep Kumar - 25</h3>
        <p className="text-gray-500">Software Engineer</p>

        <div className="flex justify-between mt-4">
          <button className="text-green-600 font-bold">Like</button>
          <button className="text-red-500 font-bold">Reject</button>
        </div>
      </div>
    </div>
  );
};

export default Matches;