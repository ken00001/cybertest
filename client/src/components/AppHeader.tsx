import React from "react";
import { Link } from "react-router-dom";
import { hooks } from "../hooks";
import Button from "./Button";

interface AppHeaderProps {
  showLogOff?: boolean;
}

export const AppHeader: React.FC<AppHeaderProps> = ({ showLogOff = true }) => {
  const navigate = hooks.useNavigate();

  const handleLogOut = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("userid");
    navigate("/");
  };

  return (
    <div className="w-full flex flex-col items-center gap-2">
      <div className="w-full flex justify-between items-center mb-2">
        <a 
          href="https://PopyLi.com" 
          target="_blank" 
          rel="noopener noreferrer"
          className="text-primary font-semibold hover:underline text-sm"
        >
          PopyLi.com
        </a>
        {showLogOff && (
          <button
            onClick={handleLogOut}
            className="px-4 py-2 text-sm font-bold text-primary bg-transparent border border-primary rounded-lg hover:bg-primary hover:text-white transition-colors duration-200"
          >
            Log Off
          </button>
        )}
      </div>

      <Link to="/student-home" className="cursor-pointer">
        <img
          src={require("../assets/other/EyeRL.png")}
          alt="logo"
          className="w-24 h-24 rounded-xl"
        />
      </Link>

      <div className="w-full">
        <div className="grid grid-cols-2 gap-2">
          <Button
            title="Rate Now"
            variant="fill"
            onClick={() => navigate("/rank-now")}
            size="sm"
            fullWidth
          />
          <Button
            title="People Rated"
            onClick={() => navigate("/ranked-people")}
            size="sm"
            variant="fill"
            fullWidth
          />
          <Button
            title="FAQ"
            onClick={() => navigate("/faq")}
            size="sm"
            variant="fill"
            fullWidth
          />
          <Button
            title="My Rating"
            onClick={() => navigate("/my-rating")}
            size="sm"
            variant="fill"
            fullWidth
          />
        </div>
      </div>
    </div>
  );
};

export default AppHeader;
