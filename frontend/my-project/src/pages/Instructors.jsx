import { useEffect, useState } from "react";
import API from "../api/api";

export default function Instructors() {
  const [instructors, setInstructors] = useState([]);
  const [form, setForm] = useState({
    name: "",
    specialization: "",
    phone: ""
  });
  const [editId, setEditId] = useState(null);

  const fetchInstructors = async () => {
    const res = await API.get("/instructors");
    setInstructors(res.data);
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchInstructors();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (editId) {
      await API.put(`/instructors/${editId}`, form);
    } else {
      await API.post("/instructors", form);
    }
    setForm({ name: "", specialization: "", phone: "" });
    setEditId(null);
    fetchInstructors();
  };

  const handleEdit = (i) => {
    setForm({
      name: i.name,
      specialization: i.specialization,
      phone: i.phone
    });
    setEditId(i._id);
  };

  const handleDelete = async (id) => {
    if (window.confirm("Delete this instructor?")) {
      await API.delete(`/instructors/${id}`);
      fetchInstructors();
    }
  };

  return (
    <div className="p-4 md:ml-64">
      <h2 className="text-2xl font-bold mb-4">Instructors</h2>

      {/* FORM */}
      <form
        onSubmit={handleSubmit}
        className="bg-white p-4 rounded shadow mb-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
      >
        <input
          type="text"
          name="name"
          placeholder="Instructor Name"
          value={form.name}
          onChange={handleChange}
          className="border p-2 rounded w-full"
          required
        />

        <input
          type="text"
          name="specialization"
          placeholder="Specialization"
          value={form.specialization}
          onChange={handleChange}
          className="border p-2 rounded w-full"
          required
        />

        <input
          type="text"
          name="phone"
          placeholder="Phone Number"
          value={form.phone}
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
          {editId ? "Update Instructor" : "Add Instructor"}
        </button>
      </form>

      {/* DESKTOP TABLE */}
      <div className="hidden md:block overflow-x-auto">
        <table className="w-full bg-white shadow rounded">
          <thead className="bg-gray-200">
            <tr>
              <th className="p-2">Name</th>
              <th>Specialization</th>
              <th>Phone</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {instructors.map((i) => (
              <tr key={i._id} className="text-center border-b">
                <td className="p-2">{i.name}</td>
                <td>{i.specialization}</td>
                <td>{i.phone}</td>
                <td className="space-x-2">
                  <button
                    onClick={() => handleEdit(i)}
                    className="bg-yellow-500 text-white px-3 py-1 rounded"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(i._id)}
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
        {instructors.map((i) => (
          <div
            key={i._id}
            className="bg-white p-4 rounded shadow flex flex-col gap-2"
          >
            <p><strong>Name:</strong> {i.name}</p>
            <p><strong>Specialization:</strong> {i.specialization}</p>
            <p><strong>Phone:</strong> {i.phone}</p>

            <div className="flex gap-2 mt-2">
              <button
                onClick={() => handleEdit(i)}
                className="flex-1 bg-yellow-500 text-white py-1 rounded"
              >
                Edit
              </button>
              <button
                onClick={() => handleDelete(i._id)}
                className="flex-1 bg-red-600 text-white py-1 rounded"
              >
                Delete
              </button>
            </div>
          </div>
        ))}

        {instructors.length === 0 && (
          <p className="text-center text-gray-500">No instructors found</p>
        )}
      </div>
    </div>
  );
}
