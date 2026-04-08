import { BrowserRouter, Route, Routes } from "react-router-dom";
import Intro from "../pages/Intro";
import Matches from "../pages/Matches";
import PartnerPreference from "../pages/PartnerPreference";
import ProfileForm from "../pages/ProfileForm";

const AppRoutes = () => {
  return (
    <BrowserRouter>
      <div className="flex justify-center items-center min-h-screen bg-gray-100">
        
        {/* MOBILE SCREEN BOX */}
        <div className="w-[360px] min-h-[740px] bg-white shadow-lg rounded-lg p-4">
          
          <Routes>
            <Route path="/" element={<Intro />} />
            <Route path="/profile" element={<ProfileForm />} />
            <Route path="/preferences" element={<PartnerPreference />} />
            <Route path="/matches" element={<Matches />} />
          </Routes>

        </div>

      </div>
    </BrowserRouter>
  );
};

export default AppRoutes;