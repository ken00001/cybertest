import React from "react";
import { Link, useLocation } from "react-router-dom";
import { hooks } from "../hooks";
import Button from "./Button";

interface AppHeaderProps {
  showLogOff?: boolean;
}

export const AppHeader: React.FC<AppHeaderProps> = ({ showLogOff = true }) => {
  const navigate = hooks.useNavigate();
  const location = useLocation();

  const handleLogOut = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("userid");
    navigate("/");
  };

  // Determine which button should be active based on current path
  const isActive = (path: string) => {
    if (path === "/rank-now") {
      // Active for rank-now and all rating pages
      return location.pathname === "/rank-now" || 
             location.pathname === "/ranknow-two" ||
             location.pathname.startsWith("/rankupdateOne/") ||
             location.pathname.startsWith("/rankupdatefinal/");
    }
    return location.pathname === path;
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
            Log Out
          </button>
        )}
      </div>

      <Link to="/faq" className="cursor-pointer">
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
            style={{ opacity: isActive("/rank-now") ? 0.7 : 1 }}
          />
          <Button
            title="People Rated"
            onClick={() => navigate("/ranked-people")}
            size="sm"
            variant="fill"
            fullWidth
            style={{ opacity: isActive("/ranked-people") ? 0.7 : 1 }}
          />
          <Button
            title="FAQ"
            onClick={() => navigate("/faq")}
            size="sm"
            variant="fill"
            fullWidth
            style={{ opacity: isActive("/faq") ? 0.7 : 1 }}
          />
          <Button
            title="My Rating"
            onClick={() => navigate("/my-rating")}
            size="sm"
            variant="fill"
            fullWidth
            style={{ opacity: isActive("/my-rating") ? 0.7 : 1 }}
          />
        </div>
      </div>
    </div>
  );
};

export default AppHeader;
