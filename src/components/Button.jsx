const Button = ({ text, onClick }) => {
  return (
    <button
      onClick={onClick}
      className="bg-amber-600 text-white w-full py-2 rounded-lg mt-4"
    >
      {text}
    </button>
  );
};

export default Button;