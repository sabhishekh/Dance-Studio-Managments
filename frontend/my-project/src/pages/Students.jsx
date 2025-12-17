import { useEffect, useState } from "react";
import API from "../api/api";

export default function Students() {
  const [students, setStudents] = useState([]);
  const [form, setForm] = useState({
    name: "",
    age: "",
    danceStyle: ""
  });
  const [editId, setEditId] = useState(null);

  // FETCH STUDENTS
  const fetchStudents = async () => {
    const res = await API.get("/students");
    setStudents(res.data);
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchStudents();
  }, []);

  // HANDLE INPUT
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // CREATE / UPDATE
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (editId) {
      await API.put(`/students/${editId}`, {
        name: form.name,
        age: Number(form.age),
        danceStyle: form.danceStyle
      });
    } else {
      await API.post("/students", {
        name: form.name,
        age: Number(form.age),
        danceStyle: form.danceStyle
      });
    }

    setForm({ name: "", age: "", danceStyle: "" });
    setEditId(null);
    fetchStudents();
  };

  // EDIT
  const handleEdit = (s) => {
    setForm({
      name: s.name,
      age: s.age,
      danceStyle: s.danceStyle
    });
    setEditId(s._id);
  };

  // DELETE
  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this student?")) {
      await API.delete(`/students/${id}`);
      fetchStudents();
    }
  };

  return (
    <div className="p-4 md:ml-64">
      <h2 className="text-2xl font-bold mb-4">Students</h2>

      {/* FORM */}
      <form
        onSubmit={handleSubmit}
        className="bg-white p-4 rounded shadow mb-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
      >
        <input
          type="text"
          name="name"
          placeholder="Student Name"
          value={form.name}
          onChange={handleChange}
          className="border p-2 rounded w-full"
          required
        />

        <input
          type="number"
          name="age"
          placeholder="Age"
          value={form.age}
          onChange={handleChange}
          className="border p-2 rounded w-full"
          required
        />

        <input
          type="text"
          name="danceStyle"
          placeholder="Dance Style"
          value={form.danceStyle}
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
          {editId ? "Update Student" : "Add Student"}
        </button>
      </form>

      {/* DESKTOP TABLE */}
      <div className="hidden md:block overflow-x-auto">
        <table className="w-full bg-white shadow rounded">
          <thead className="bg-gray-200">
            <tr>
              <th className="p-2">Name</th>
              <th>Age</th>
              <th>Dance</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {students.map((s) => (
              <tr key={s._id} className="text-center border-b">
                <td className="p-2">{s.name}</td>
                <td>{s.age}</td>
                <td>{s.danceStyle}</td>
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
        {students.map((s) => (
          <div
            key={s._id}
            className="bg-white p-4 rounded shadow flex flex-col gap-2"
          >
            <p><strong>Name:</strong> {s.name}</p>
            <p><strong>Age:</strong> {s.age}</p>
            <p><strong>Dance Style:</strong> {s.danceStyle}</p>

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

        {students.length === 0 && (
          <p className="text-center text-gray-500">No students found</p>
        )}
      </div>
    </div>
  );
}
