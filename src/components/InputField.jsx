const InputField = ({ placeholder, value, onChange, error }) => {
  return (
    <div className="mb-3">
      <input
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className="border p-2 w-full rounded"
      />
      {error && <p className="text-red-500 text-sm">{error}</p>}
    </div>
  );
};

export default InputField;