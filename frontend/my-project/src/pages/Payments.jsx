import { useEffect, useState } from "react";
import API from "../api/api";

export default function Payments() {
  const [payments, setPayments] = useState([]);
  const [students, setStudents] = useState([]);
  const [classes, setClasses] = useState([]);
  const [form, setForm] = useState({
    student: "",
    className: "",
    amount: "",
    method: "Cash",
    status: "Paid",
    date: ""
  });
  const [editId, setEditId] = useState(null);

  // FETCH DATA
  const fetchAll = async () => {
    const [p, s, c] = await Promise.all([
      API.get("/payments"),
      API.get("/students"),
      API.get("/classes")
    ]);
    setPayments(p.data);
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

    const payload = {
      ...form,
      amount: Number(form.amount)
    };

    if (editId) {
      await API.put(`/payments/${editId}`, payload);
    } else {
      await API.post("/payments", payload);
    }

    setForm({
      student: "",
      className: "",
      amount: "",
      method: "Cash",
      status: "Paid",
      date: ""
    });
    setEditId(null);
    fetchAll();
  };

  // EDIT
  const handleEdit = (p) => {
    setForm(p);
    setEditId(p._id);
  };

  // DELETE
  const handleDelete = async (id) => {
    if (window.confirm("Delete this payment?")) {
      await API.delete(`/payments/${id}`);
      fetchAll();
    }
  };

  return (
    <div className="p-4 md:ml-64">
      <h2 className="text-2xl font-bold mb-4">Payments</h2>

      {/* FORM */}
      <form
        onSubmit={handleSubmit}
        className="bg-white p-4 rounded shadow grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4 mb-6"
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
          type="number"
          name="amount"
          placeholder="Amount"
          value={form.amount}
          onChange={handleChange}
          required
          className="border p-2 rounded"
        />

        <select
          name="method"
          value={form.method}
          onChange={handleChange}
          className="border p-2 rounded"
        >
          <option>Cash</option>
          <option>UPI</option>
          <option>Card</option>
          <option>Online</option>
        </select>

        <select
          name="status"
          value={form.status}
          onChange={handleChange}
          className="border p-2 rounded"
        >
          <option>Paid</option>
          <option>Pending</option>
        </select>

        <input
          type="date"
          name="date"
          value={form.date}
          onChange={handleChange}
          required
          className="border p-2 rounded"
        />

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
              <th>Amount</th>
              <th>Method</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {payments.map((p) => (
              <tr key={p._id} className="text-center border-b">
                <td>{p.date}</td>
                <td>{p.student}</td>
                <td>{p.className}</td>
                <td>₹{p.amount}</td>
                <td>{p.method}</td>
                <td>
                  <span
                    className={`px-2 py-1 rounded text-white ${
                      p.status === "Paid"
                        ? "bg-green-600"
                        : "bg-yellow-500"
                    }`}
                  >
                    {p.status}
                  </span>
                </td>
                <td className="space-x-2">
                  <button
                    onClick={() => handleEdit(p)}
                    className="bg-yellow-500 text-white px-3 py-1 rounded"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(p._id)}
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
        {payments.map((p) => (
          <div key={p._id} className="bg-white p-4 rounded shadow">
            <p><strong>Date:</strong> {p.date}</p>
            <p><strong>Student:</strong> {p.student}</p>
            <p><strong>Class:</strong> {p.className}</p>
            <p><strong>Amount:</strong> ₹{p.amount}</p>
            <p><strong>Method:</strong> {p.method}</p>
            <p>
              <strong>Status:</strong>{" "}
              <span
                className={`text-white px-2 rounded ${
                  p.status === "Paid" ? "bg-green-600" : "bg-yellow-500"
                }`}
              >
                {p.status}
              </span>
            </p>

            <div className="flex gap-2 mt-2">
              <button
                onClick={() => handleEdit(p)}
                className="flex-1 bg-yellow-500 text-white py-1 rounded"
              >
                Edit
              </button>
              <button
                onClick={() => handleDelete(p._id)}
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
