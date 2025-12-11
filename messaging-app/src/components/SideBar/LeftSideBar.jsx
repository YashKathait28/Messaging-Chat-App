import React, { useState, useRef, useEffect } from "react";
import { Home, MessageSquare, FileText, User, Settings } from "lucide-react";
import { NavLink } from "react-router-dom";

const LeftSideBar = () => {
  const [profileImage, setProfileImage] = useState(null);
  const fileInputRef = useRef(null);

  useEffect(() => {
    return () => {
      if (profileImage) URL.revokeObjectURL(profileImage);
    };
  }, [profileImage]);

  const menuItems = [
    { icon: <Home size={18} />, label: "PROPERTIES", path: "/properties" },
    { icon: <MessageSquare size={18} />, label: "CHAT", path: "/chat" },
    { icon: <FileText size={18} />, label: "DOCUMENTS", path: "/documents" },
    { icon: <User size={18} />, label: "PROFILE", path: "/profile" },
    { icon: <Settings size={18} />, label: "SETTINGS", path: "/settings" },
  ];

  const handleImageChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    setProfileImage(url);
  };

  return (
    <div className="bg-purple-300 max-h-screen w-65 flex flex-col items-center py-8 shadow-xl shadow-gray-500 mr-3 rounded-tr-lg rounded-br-lg">
      {/* PROFILE */}
      <div className="flex flex-col items-center mb-12">
        <div
          className="w-40 h-40 rounded-full bg-gray-200 overflow-hidden mb-3 cursor-pointer border-2 border-white shadow"
          onClick={() => fileInputRef.current?.click()}
        >
          {profileImage ? (
            <img
              src={profileImage}
              alt="Profile"
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-md text-gray-500">
              Add photo
            </div>
          )}
        </div>

        <input
          type="file"
          accept="image/*"
          ref={fileInputRef}
          className="hidden"
          onChange={handleImageChange}
        />

        <p className="text-lg font-semibold tracking-wide">Yash Kathait</p>
      </div>

      {/* NAVIGATION */}
      <ul className="w-full space-y-1 px-2">
        {menuItems.map((item) => (
          <li key={item.label}>
            <NavLink
              to={item.path}
              className={({ isActive }) =>
                `w-full flex items-center gap-3 px-5 py-3 rounded-xl text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? "bg-white text-purple-600 shadow-sm"
                    : "text-black hover:bg-purple-400 hover:pl-7"
                }`
              }
            >
              {item.icon}
              <span>{item.label}</span>
            </NavLink>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default LeftSideBar;
