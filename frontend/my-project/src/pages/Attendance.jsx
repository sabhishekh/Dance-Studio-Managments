import { useEffect, useState } from "react";
import API from "../api/api";

export default function Attendance() {
  const [records, setRecords] = useState([]);
  const [students, setStudents] = useState([]);
  const [classes, setClasses] = useState([]);
  const [form, setForm] = useState({
    student: "",
    className: "",
    date: "",
    status: "Present"
  });
  const [editId, setEditId] = useState(null);

  // FETCH DATA
  const fetchAll = async () => {
    const [a, s, c] = await Promise.all([
      API.get("/attendance"),
      API.get("/students"),
      API.get("/classes")
    ]);
    setRecords(a.data);
    setStudents(s.data);
    setClasses(c.data);
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchAll();
  }, []);

  // HANDLE CHANGE
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // SUBMIT
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (editId) {
      await API.put(`/attendance/${editId}`, form);
    } else {
      await API.post("/attendance", form);
    }

    setForm({ student: "", className: "", date: "", status: "Present" });
    setEditId(null);
    fetchAll();
  };

  // EDIT
  const handleEdit = (r) => {
    setForm(r);
    setEditId(r._id);
  };

  // DELETE
  const handleDelete = async (id) => {
    if (window.confirm("Delete attendance?")) {
      await API.delete(`/attendance/${id}`);
      fetchAll();
    }
  };

  return (
    <div className="p-4 md:ml-64">
      <h2 className="text-2xl font-bold mb-4">Attendance</h2>

      {/* FORM */}
      <form
        onSubmit={handleSubmit}
        className="bg-white p-4 rounded shadow grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 mb-6"
      >
        <select
          name="student"
          value={form.student}
          onChange={handleChange}
          required
          className="border p-2 rounded"
        >
          <option value="">Select Student</option>
          {students.map((s) => (
            <option key={s._id} value={s.name}>
              {s.name}
            </option>
          ))}
        </select>

        <select
          name="className"
          value={form.className}
          onChange={handleChange}
          required
          className="border p-2 rounded"
        >
          <option value="">Select Class</option>
          {classes.map((c) => (
            <option key={c._id} value={c.title}>
              {c.title}
            </option>
          ))}
        </select>

        <input
          type="date"
          name="date"
          value={form.date}
          onChange={handleChange}
          required
          className="border p-2 rounded"
        />

        <select
          name="status"
          value={form.status}
          onChange={handleChange}
          className="border p-2 rounded"
        >
          <option>Present</option>
          <option>Absent</option>
        </select>

        <button
          type="submit"
          className={`${
            editId ? "bg-green-600" : "bg-blue-600"
          } text-white rounded px-4 py-2`}
        >
          {editId ? "Update" : "Add"}
        </button>
      </form>

      {/* DESKTOP TABLE */}
      <div className="hidden md:block overflow-x-auto">
        <table className="w-full bg-white shadow rounded">
          <thead className="bg-gray-200">
            <tr>
              <th>Date</th>
              <th>Student</th>
              <th>Class</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {records.map((r) => (
              <tr key={r._id} className="text-center border-b">
                <td>{r.date}</td>
                <td>{r.student}</td>
                <td>{r.className}</td>
                <td>
                  <span
                    className={`px-2 py-1 rounded text-white ${
                      r.status === "Present"
                        ? "bg-green-600"
                        : "bg-red-600"
                    }`}
                  >
                    {r.status}
                  </span>
                </td>
                <td className="space-x-2">
                  <button
                    onClick={() => handleEdit(r)}
                    className="bg-yellow-500 text-white px-3 py-1 rounded"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(r._id)}
                    className="bg-red-600 text-white px-3 py-1 rounded"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* MOBILE CARDS */}
      <div className="md:hidden space-y-4">
        {records.map((r) => (
          <div key={r._id} className="bg-white p-4 rounded shadow">
            <p><strong>Date:</strong> {r.date}</p>
            <p><strong>Student:</strong> {r.student}</p>
            <p><strong>Class:</strong> {r.className}</p>
            <p>
              <strong>Status:</strong>{" "}
              <span
                className={`text-white px-2 rounded ${
                  r.status === "Present" ? "bg-green-600" : "bg-red-600"
                }`}
              >
                {r.status}
              </span>
            </p>

            <div className="flex gap-2 mt-2">
              <button
                onClick={() => handleEdit(r)}
                className="flex-1 bg-yellow-500 text-white py-1 rounded"
              >
                Edit
              </button>
              <button
                onClick={() => handleDelete(r._id)}
                className="flex-1 bg-red-600 text-white py-1 rounded"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
