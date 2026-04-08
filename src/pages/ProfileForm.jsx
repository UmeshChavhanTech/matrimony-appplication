import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Button from "../components/Button";
import InputField from "../components/InputField";

const ProfileForm = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    firstName: "",
    email: "",
    phone: "",
  });

  const [errors, setErrors] = useState({});

  const validate = () => {
    let err = {};

    if (!form.firstName) err.firstName = "First name required";
    if (!form.email.includes("@")) err.email = "Invalid email";
    if (form.phone.length !== 10) err.phone = "Phone must be 10 digits";

    setErrors(err);
    return Object.keys(err).length === 0;
  };

  const handleSubmit = () => {
    if (validate()) {
      navigate("/preferences");
    }
  };

  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-4">Profile</h2>

      <InputField
        placeholder="First Name"
        value={form.firstName}
        onChange={(e) => setForm({ ...form, firstName: e.target.value })}
        error={errors.firstName}
      />

      <InputField
        placeholder="Email"
        value={form.email}
        onChange={(e) => setForm({ ...form, email: e.target.value })}
        error={errors.email}
      />

      <InputField
        placeholder="Phone"
        value={form.phone}
        onChange={(e) => setForm({ ...form, phone: e.target.value })}
        error={errors.phone}
      />

      <Button text="Next" onClick={handleSubmit} />
    </div>
  );
};

export default ProfileForm;