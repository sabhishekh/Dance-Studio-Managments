import { useState } from "react";
import { Link } from "react-router-dom";

export default function Sidebar() {
  const [open, setOpen] = useState(false);

  const menuItem =
    "px-4 py-2 rounded hover:bg-gray-700 transition";

  return (
    <>
      {/* MOBILE TOP BAR */}
      <div className="md:hidden flex items-center justify-between bg-gray-900 text-white p-4">
        <h1 className="text-xl font-bold">Dance Admin</h1>
        <button
          onClick={() => setOpen(true)}
          className="text-2xl focus:outline-none"
        >
          ☰
        </button>
      </div>

      {/* OVERLAY */}
      {open && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 md:hidden"
          onClick={() => setOpen(false)}
        />
      )}

      {/* SIDEBAR */}
      <div
        className={`fixed z-50 top-0 left-0 h-screen w-64 bg-gray-900 text-white p-5 transform transition-transform duration-300
        ${open ? "translate-x-0" : "-translate-x-full"}
        md:translate-x-0`}
      >
        <h1 className="text-2xl font-bold mb-6 hidden md:block">
          Dance Admin
        </h1>

        {/* CLOSE BUTTON (MOBILE) */}
        <button
          onClick={() => setOpen(false)}
          className="md:hidden text-right w-full mb-4 text-xl"
        >
          ✕
        </button>

        <nav className="flex flex-col gap-3">
          <Link onClick={() => setOpen(false)} className={menuItem} to="/">
            Dashboard
          </Link>
          <Link onClick={() => setOpen(false)} className={menuItem} to="/students">
            Students
          </Link>
          <Link onClick={() => setOpen(false)} className={menuItem} to="/instructors">
            Instructors
          </Link>
          <Link onClick={() => setOpen(false)} className={menuItem} to="/classes">
            Classes
          </Link>
           <Link onClick={() => setOpen(false)} className={menuItem} to="/schedules">
            Schedules
          </Link>
          <Link onClick={() => setOpen(false)} className={menuItem} to="/attendance">
            Attendance
          </Link>
          <Link onClick={() => setOpen(false)} className={menuItem} to="/payments">
            Payments
          </Link>
        </nav>
      </div>
    </>
  );
}
