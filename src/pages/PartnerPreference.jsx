import { useNavigate } from "react-router-dom";
import Button from "../components/Button";

const PartnerPreference = () => {
  const navigate = useNavigate();

  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-4">Partner Preferences</h2>

      <select className="border p-2 w-full mb-3 rounded">
        <option>Select Age Range</option>
        <option>18-25</option>
        <option>25-30</option>
      </select>

      <select className="border p-2 w-full mb-3 rounded">
        <option>Select Religion</option>
        <option>Hindu</option>
        <option>Muslim</option>
      </select>

      <Button text="Save & Continue" onClick={() => navigate("/matches")} />
    </div>
  );
};

export default PartnerPreference;