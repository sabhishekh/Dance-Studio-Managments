import { useEffect, useState } from "react";
import StatCard from "../components/StatCard";
import API from "../api/api";

export default function Dashboard() {
  const [stats, setStats] = useState({
    students: 0,
    instructors: 0,
    classes: 0,
    revenue: 0
  });

  const fetchStats = async () => {
    try {
      const [studentsRes, instructorsRes, classesRes, paymentsRes] =
        await Promise.all([
          API.get("/students"),
          API.get("/instructors"),
          API.get("/classes"),
          API.get("/payments")
        ]);

      // Calculate Revenue (Only Paid)
      const totalRevenue = paymentsRes.data
        .filter((p) => p.status === "Paid")
        .reduce((sum, p) => sum + p.amount, 0);

      setStats({
        students: studentsRes.data.length,
        instructors: instructorsRes.data.length,
        classes: classesRes.data.length,
        revenue: totalRevenue
      });
    } catch (err) {
      console.error("Dashboard Error", err);
    }
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchStats();
  }, []);

  return (
    <div className="p-4 md:ml-64">
      <h2 className="text-3xl font-bold mb-6">Admin Dashboard</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Students" value={stats.students} />
        <StatCard title="Instructors" value={stats.instructors} />
        <StatCard title="Classes" value={stats.classes} />
        <StatCard title="Revenue" value={`₹${stats.revenue}`} />
      </div>
    </div>
  );
}

