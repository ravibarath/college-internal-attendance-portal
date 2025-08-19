import React, { useState } from "react";
import {
  PlusCircle,
  Edit3,
  Trash2,
  BookOpen,
  TrendingUp,
  Users,
  Award,
} from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
} from "recharts";
import "./App.css";

function App() {
  const [subjects, setSubjects] = useState([
    { id: 1, name: "Mathematics", code: "MATH101", marks: 85, attendance: 92, credits: 4 },
    { id: 2, name: "Physics", code: "PHY101", marks: 78, attendance: 88, credits: 3 },
    { id: 3, name: "Computer Science", code: "CS101", marks: 92, attendance: 95, credits: 4 },
    { id: 4, name: "English", code: "ENG101", marks: 88, attendance: 90, credits: 2 },
  ]);

  const [formData, setFormData] = useState({ name: "", code: "", marks: "", attendance: "", credits: "" });
  const [editingId, setEditingId] = useState(null);
  const [activeTab, setActiveTab] = useState("subjects");

  const handleSubmit = () => {
    if (!formData.name || !formData.code || !formData.marks || !formData.attendance || !formData.credits) {
      alert("Please fill in all fields");
      return;
    }
    if (editingId) {
      setSubjects(
        subjects.map((subject) =>
          subject.id === editingId
            ? {
                ...formData,
                id: editingId,
                marks: Number(formData.marks),
                attendance: Number(formData.attendance),
                credits: Number(formData.credits),
              }
            : subject
        )
      );
      setEditingId(null);
    } else {
      const newSubject = {
        id: Date.now(),
        ...formData,
        marks: Number(formData.marks),
        attendance: Number(formData.attendance),
        credits: Number(formData.credits),
      };
      setSubjects([...subjects, newSubject]);
    }
    setFormData({ name: "", code: "", marks: "", attendance: "", credits: "" });
  };

  const handleEdit = (subject) => {
    setFormData(subject);
    setEditingId(subject.id);
  };

  const handleDelete = (id) => {
    setSubjects(subjects.filter((subject) => subject.id !== id));
  };

  const COLORS = ["#64748b", "#475569", "#334155", "#1e293b", "#0f172a"];

  const pieData = subjects.map((subject, index) => ({
    name: subject.name,
    value: subject.marks,
    color: COLORS[index % COLORS.length],
  }));

  const avgMarks = subjects.reduce((sum, subject) => sum + subject.marks, 0) / subjects.length;
  const avgAttendance = subjects.reduce((sum, subject) => sum + subject.attendance, 0) / subjects.length;
  const totalCredits = subjects.reduce((sum, subject) => sum + subject.credits, 0);

  return (
    <div className="app-container">
      {/* Header */}
      <header className="header">
        <h1 className="title">
          <BookOpen /> College Portal Dashboard
        </h1>
        <p className="subtitle">Internal Marks & Attendance Management System</p>
      </header>

      <main className="content">
        {/* Stats */}
        <div className="stats-grid">
          <div className="stat-card">
            <p>Total Subjects</p>
            <h2>{subjects.length}</h2>
            <BookOpen />
          </div>
          <div className="stat-card">
            <p>Avg Marks</p>
            <h2>{avgMarks.toFixed(1)}%</h2>
            <Award />
          </div>
          <div className="stat-card">
            <p>Avg Attendance</p>
            <h2>{avgAttendance.toFixed(1)}%</h2>
            <Users />
          </div>
          <div className="stat-card">
            <p>Total Credits</p>
            <h2>{totalCredits}</h2>
            <TrendingUp />
          </div>
        </div>

        {/* Tabs */}
        <div className="tabs">
          <button
            className={activeTab === "subjects" ? "active" : ""}
            onClick={() => setActiveTab("subjects")}
          >
            Manage Subjects
          </button>
          <button
            className={activeTab === "charts" ? "active" : ""}
            onClick={() => setActiveTab("charts")}
          >
            Analytics & Charts
          </button>
        </div>

        {/* Subjects Tab */}
        {activeTab === "subjects" && (
          <div className="subjects-section">
            {/* Form */}
            <div className="form">
              <h2>{editingId ? "Edit Subject" : "Add New Subject"}</h2>
              <div className="form-grid">
                <input
                  type="text"
                  placeholder="Subject Name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
                <input
                  type="text"
                  placeholder="Subject Code"
                  value={formData.code}
                  onChange={(e) => setFormData({ ...formData, code: e.target.value })}
                />
                <input
                  type="number"
                  placeholder="Marks (%)"
                  value={formData.marks}
                  onChange={(e) => setFormData({ ...formData, marks: e.target.value })}
                  min="0"
                  max="100"
                />
                <input
                  type="number"
                  placeholder="Attendance (%)"
                  value={formData.attendance}
                  onChange={(e) => setFormData({ ...formData, attendance: e.target.value })}
                  min="0"
                  max="100"
                />
                <input
                  type="number"
                  placeholder="Credits"
                  value={formData.credits}
                  onChange={(e) => setFormData({ ...formData, credits: e.target.value })}
                  min="1"
                />
                <button onClick={handleSubmit}>
                  {editingId ? "Update Subject" : "Add Subject"}
                </button>
              </div>
            </div>

            {/* Table */}
            <table className="subjects-table">
              <thead>
                <tr>
                  <th>Subject</th>
                  <th>Code</th>
                  <th>Marks (%)</th>
                  <th>Attendance (%)</th>
                  <th>Credits</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {subjects.map((subject) => (
                  <tr key={subject.id}>
                    <td>{subject.name}</td>
                    <td>{subject.code}</td>
                    <td>{subject.marks}%</td>
                    <td>{subject.attendance}%</td>
                    <td>{subject.credits}</td>
                    <td>
                      <button onClick={() => handleEdit(subject)} className="edit-btn">
                        <Edit3 />
                      </button>
                      <button onClick={() => handleDelete(subject.id)} className="delete-btn">
                        <Trash2 />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Charts Tab */}
        {activeTab === "charts" && (
          <div className="charts-grid">
            <div className="chart-card">
              <h3>Subject-wise Marks</h3>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={subjects}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="code" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="marks" fill="#64748b" />
                </BarChart>
              </ResponsiveContainer>
            </div>

            <div className="chart-card">
              <h3>Marks Distribution</h3>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    outerRadius={80}
                    dataKey="value"
                    label={({ name, value }) => `${name}: ${value}%`}
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={index} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>

            <div className="chart-card">
              <h3>Attendance Trend</h3>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={subjects}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="code" />
                  <YAxis />
                  <Tooltip />
                  <Line type="monotone" dataKey="attendance" stroke="#475569" />
                </LineChart>
              </ResponsiveContainer>
            </div>

            <div className="chart-card">
              <h3>Marks vs Attendance</h3>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={subjects}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="code" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="marks" fill="#64748b" />
                  <Bar dataKey="attendance" fill="#475569" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
