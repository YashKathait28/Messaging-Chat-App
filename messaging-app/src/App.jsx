import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";

// Right chatarea
// import RightChatArea from "./components/ChatArea/RightChatArea.jsx";

// Left sidebar (static)
import SideBar from "./components/SideBar/LeftSideBar.jsx";

// Other pages
import Properties from "./components/SideBar/Properties/Properties.jsx";
import Documents from "./components/SideBar/Documents/Documents.jsx";
import Profile from "./components/SideBar/Profile/Profile.jsx";
import Settings from "./components/SideBar/Settings/Settings.jsx";
import Chat from "./components/SideBar/Chat/Chat.jsx";

const App = () => {
  return (
    <div className="flex min-h-screen">
      <SideBar />  {/* Sidebar always visible */}

      <div className="flex-1">
        <Routes>
          {/* DEFAULT PAGE = PROPERTIES */}
          <Route path="/" element={<Navigate to="/properties" replace />} />
          {/* Pages */}
          <Route path="/properties" element={<Properties />} />
          <Route path="/documents" element={<Documents />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/chat" element={<Chat />} />
        </Routes>
      </div>
    </div>
  );
};

export default App;
