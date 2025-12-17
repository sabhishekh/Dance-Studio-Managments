import { useEffect, useState } from "react";
import API from "../api/api";

export default function Classes() {
  const [classes, setClasses] = useState([]);
  const [instructors, setInstructors] = useState([]);
  const [form, setForm] = useState({
    title: "",
    instructor: "",
    schedule: ""
  });
  const [editId, setEditId] = useState(null);

  // FETCH DATA
  const fetchClasses = async () => {
    const res = await API.get("/classes");
    setClasses(res.data);
  };

  const fetchInstructors = async () => {
    const res = await API.get("/instructors");
    setInstructors(res.data);
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchClasses();
    fetchInstructors();
  }, []);

  // HANDLE INPUT
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // CREATE / UPDATE
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (editId) {
      await API.put(`/classes/${editId}`, form);
    } else {
      await API.post("/classes", form);
    }

    setForm({ title: "", instructor: "", schedule: "" });
    setEditId(null);
    fetchClasses();
  };

  // EDIT
  const handleEdit = (c) => {
    setForm({
      title: c.title,
      instructor: c.instructor,
      schedule: c.schedule
    });
    setEditId(c._id);
  };

  // DELETE
  const handleDelete = async (id) => {
    if (window.confirm("Delete this class?")) {
      await API.delete(`/classes/${id}`);
      fetchClasses();
    }
  };

  return (
    <div className="p-4 md:ml-64">
      <h2 className="text-2xl font-bold mb-4">Classes</h2>

      {/* FORM */}
      <form
        onSubmit={handleSubmit}
        className="bg-white p-4 rounded shadow mb-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
      >
        <input
          type="text"
          name="title"
          placeholder="Class Name"
          value={form.title}
          onChange={handleChange}
          className="border p-2 rounded w-full"
          required
        />

        <select
          name="instructor"
          value={form.instructor}
          onChange={handleChange}
          className="border p-2 rounded w-full"
          required
        >
          <option value="">Select Instructor</option>
          {instructors.map((i) => (
            <option key={i._id} value={i.name}>
              {i.name}
            </option>
          ))}
        </select>

        <input
          type="text"
          name="schedule"
          placeholder="Schedule (Mon-Wed-Fri 6PM)"
          value={form.schedule}
          onChange={handleChange}
          className="border p-2 rounded w-full"
          required
        />

        <button
          type="submit"
          className={`${
            editId ? "bg-green-600" : "bg-blue-600"
          } text-white rounded px-4 py-2 hover:opacity-90 w-full`}
        >
          {editId ? "Update Class" : "Add Class"}
        </button>
      </form>

      {/* DESKTOP TABLE */}
      <div className="hidden md:block overflow-x-auto">
        <table className="w-full bg-white shadow rounded">
          <thead className="bg-gray-200">
            <tr>
              <th className="p-2">Class</th>
              <th>Instructor</th>
              <th>Schedule</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {classes.map((c) => (
              <tr key={c._id} className="border-b text-center">
                <td className="p-2">{c.title}</td>
                <td>{c.instructor}</td>
                <td>{c.schedule}</td>
                <td className="space-x-2">
                  <button
                    onClick={() => handleEdit(c)}
                    className="bg-yellow-500 text-white px-3 py-1 rounded"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(c._id)}
                    className="bg-red-600 text-white px-3 py-1 rounded"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
            {classes.length === 0 && (
              <tr>
                <td colSpan="4" className="p-4 text-gray-500 text-center">
                  No classes found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* MOBILE CARDS */}
      <div className="md:hidden space-y-4">
        {classes.map((c) => (
          <div
            key={c._id}
            className="bg-white p-4 rounded shadow flex flex-col gap-2"
          >
            <p><strong>Class:</strong> {c.title}</p>
            <p><strong>Instructor:</strong> {c.instructor}</p>
            <p><strong>Schedule:</strong> {c.schedule}</p>

            <div className="flex gap-2 mt-2">
              <button
                onClick={() => handleEdit(c)}
                className="flex-1 bg-yellow-500 text-white py-1 rounded"
              >
                Edit
              </button>
              <button
                onClick={() => handleDelete(c._id)}
                className="flex-1 bg-red-600 text-white py-1 rounded"
              >
                Delete
              </button>
            </div>
          </div>
        ))}

        {classes.length === 0 && (
          <p className="text-center text-gray-500">No classes found</p>
        )}
      </div>
    </div>
  );
}
