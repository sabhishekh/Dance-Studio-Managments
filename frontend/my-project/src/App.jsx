import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useState } from "react";

import Sidebar from "./components/sidebar";
import Dashboard from "./pages/Dashboard";
import Students from "./pages/Students";
import Instructors from "./pages/Instructors";
import Classes from "./pages/Classes";
import Attendance from "./pages/Attendance";
import Payments from "./pages/Payments";
import Login from "./pages/Login";
import Schedule from "./pages/Schedules";

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <BrowserRouter>
      {isLoggedIn && <Sidebar />}

      <Routes>
        {/* LOGIN */}
        <Route path="/login" element={<Login setIsLoggedIn={setIsLoggedIn} />} />

        {/* PROTECTED ROUTES */}
        <Route
          path="/"
          element={isLoggedIn ? <Dashboard /> : <Navigate to="/login" />}
        />
        <Route
          path="/students"
          element={isLoggedIn ? <Students /> : <Navigate to="/login" />}
        />
        <Route
          path="/instructors"
          element={isLoggedIn ? <Instructors /> : <Navigate to="/login" />}
        />
        <Route
          path="/classes"
          element={isLoggedIn ? <Classes /> : <Navigate to="/login" />}
        />
        <Route
          path="/schedules"
          element={isLoggedIn ? <Schedule/> : <Navigate to="/login" />}
        />
        <Route
          path="/attendance"
          element={isLoggedIn ? <Attendance /> : <Navigate to="/login" />}
        />
        <Route
          path="/payments"
          element={isLoggedIn ? <Payments /> : <Navigate to="/login" />}
        />
      </Routes>
    </BrowserRouter>
  );
}
