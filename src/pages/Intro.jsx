import { useNavigate } from "react-router-dom";

const Intro = () => {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col justify-center items-center text-center">
      <h1 className="text-3xl font-bold text-amber-700">Marry Me</h1>
      <p className="text-gray-500 mt-2">
        Modern matrimony for a modern generation
      </p>

      <button
        onClick={() => navigate("/profile")}
        className="mt-6 bg-amber-600 text-white px-6 py-2 rounded-lg"
      >
        Get Started
      </button>
    </div>
  );
};

export default Intro;