import React from "react";
import { Link, NavLink } from "react-router-dom";
import bellIcon from "../assets/bell.png";
import usersIcon from "../assets/user-settings.png";
import FinLogo from "../assets/fullLogo.png";
import GAvatar from "../assets/GirlAvatar.png";

const Header: React.FC = () => {
  return (
    <header className="sticky top-0 z-30 bg-white/80 backdrop-blur border-b border-slate-200">
      <div className="mx-auto max-w-6xl px-4 h-16 flex items-center justify-between">
        {/* Left: brand + nav */}
        <div className="flex items-center gap-8">
          <Link to="/" className="flex items-center gap-2">
            <img src={FinLogo} alt="FINLYTICS Logo" className="h-8 object-contain" />
          </Link>

          <nav className="hidden md:flex items-center gap-6 text-sm text-gray-900">
            <NavLink
              to="/"
              className={({ isActive }) =>
                isActive ? "text-gray-900" : "hover:text-blue-900"
              }
            >
              Home
            </NavLink>
            <a className="hover:text-slate-900" href="#">Community</a>
            <a className="hover:text-slate-900" href="#">Insights</a>
            <NavLink
              to="/profile/details"
              className={({ isActive }) =>
                isActive ? "text-slate-900" : "hover:text-slate-900"
              }
            >
              Profile
            </NavLink>
          </nav>
        </div>

        {/* Right: icons + user */}
        <div className="flex items-center gap-4">
            <img src={usersIcon} alt="Users" className="h-5 w-5 object-contain" />
            <img src={bellIcon} alt="Notifications" className="h-5 w-5 object-contain" />
            <div className="w-px h-5 bg-slate-200 mx-1" />
            <div className="flex items-center gap-2">
                <span className="hidden sm:block font-semibold text-sm">Habiba Nasser</span>
                <img
                    className="h-8 w-8 rounded-full object-cover"
                    src={GAvatar}
                    alt="Habiba Nasser"
                />
                </div>

          </div>
        </div>
    </header>
  );
};

export default Header;
