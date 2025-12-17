import { useEffect, useState } from "react";
import API from "../api/api";

export default function Schedules() {
  const [schedules, setSchedules] = useState([]);
  const [classes, setClasses] = useState([]);
  const [instructors, setInstructors] = useState([]);
  const [editId, setEditId] = useState(null);

  const [form, setForm] = useState({
    class: "",
    instructor: "",
    day: "",
    time: ""
  });

  const fetchAll = async () => {
    const [sch, cls, ins] = await Promise.all([
      API.get("/schedules"),
      API.get("/classes"),
      API.get("/instructors")
    ]);
    setSchedules(sch.data);
    setClasses(cls.data);
    setInstructors(ins.data);
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchAll();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (editId) {
      await API.put(`/schedules/${editId}`, form);
    } else {
      await API.post("/schedules", form);
    }
    setForm({ class: "", instructor: "", day: "", time: "" });
    setEditId(null);
    fetchAll();
  };

  const handleEdit = (s) => {
    setForm({
      class: s.class._id,
      instructor: s.instructor._id,
      day: s.day,
      time: s.time
    });
    setEditId(s._id);
  };

  const handleDelete = async (id) => {
    if (window.confirm("Delete this schedule?")) {
      await API.delete(`/schedules/${id}`);
      fetchAll();
    }
  };

  return (
    <div className="p-4 md:ml-64">
      <h2 className="text-2xl font-bold mb-4">Schedules</h2>

      {/* FORM */}
      <form
        onSubmit={handleSubmit}
        className="bg-white p-4 rounded shadow mb-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
      >
        <select
          name="class"
          value={form.class}
          onChange={handleChange}
          className="border p-2 rounded"
          required
        >
          <option value="">Select Class</option>
          {classes.map((c) => (
            <option key={c._id} value={c._id}>
              {c.title}
            </option>
          ))}
        </select>

        <select
          name="instructor"
          value={form.instructor}
          onChange={handleChange}
          className="border p-2 rounded"
          required
        >
          <option value="">Select Instructor</option>
          {instructors.map((i) => (
            <option key={i._id} value={i._id}>
              {i.name}
            </option>
          ))}
        </select>

        <input
          type="text"
          name="day"
          placeholder="Day (Monday)"
          value={form.day}
          onChange={handleChange}
          className="border p-2 rounded"
          required
        />

        <input
          type="text"
          name="time"
          placeholder="Time (6:00 PM)"
          value={form.time}
          onChange={handleChange}
          className="border p-2 rounded"
          required
        />

        <button
          type="submit"
          className={`${
            editId ? "bg-green-600" : "bg-blue-600"
          } text-white rounded px-4 py-2`}
        >
          {editId ? "Update Schedule" : "Add Schedule"}
        </button>
      </form>

      {/* DESKTOP TABLE */}
      <div className="hidden md:block">
        <table className="w-full bg-white shadow rounded">
          <thead className="bg-gray-200">
            <tr>
              <th>Class</th>
              <th>Instructor</th>
              <th>Day</th>
              <th>Time</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {schedules.map((s) => (
              <tr key={s._id} className="text-center border-b">
                <td>{s.class.title}</td>
                <td>{s.instructor.name}</td>
                <td>{s.day}</td>
                <td>{s.time}</td>
                <td className="space-x-2">
                  <button
                    onClick={() => handleEdit(s)}
                    className="bg-yellow-500 text-white px-3 py-1 rounded"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(s._id)}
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
        {schedules.map((s) => (
          <div key={s._id} className="bg-white p-4 rounded shadow">
            <p><strong>Class:</strong> {s.class.title}</p>
            <p><strong>Instructor:</strong> {s.instructor.name}</p>
            <p><strong>Day:</strong> {s.day}</p>
            <p><strong>Time:</strong> {s.time}</p>

            <div className="flex gap-2 mt-2">
              <button
                onClick={() => handleEdit(s)}
                className="flex-1 bg-yellow-500 text-white py-1 rounded"
              >
                Edit
              </button>
              <button
                onClick={() => handleDelete(s._id)}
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
