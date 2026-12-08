import { useState, useEffect } from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Tooltip,
  Legend,
} from 'chart.js';
import { Bar, Doughnut } from 'react-chartjs-2';
import './App.css';

ChartJS.register(CategoryScale, LinearScale, BarElement, ArcElement, Tooltip, Legend);

const API_URL = 'http://localhost:8080/api/students';

function App() {
  const [students, setStudents] = useState([]);
  const [darkMode, setDarkMode] = useState(() => localStorage.getItem('theme') === 'dark');
  const [search, setSearch] = useState('');
  const [filterType, setFilterType] = useState('all');

  // State สำหรับฟอร์มเพิ่มข้อมูล
  const [form, setForm] = useState({ type: 'regular', name: '', age: '', score: '', bonusScore: '' });
  const [formErrors, setFormErrors] = useState([]);

  // State สำหรับหน้าต่าง Edit Modal
  const [editingStudent, setEditingStudent] = useState(null);
  const [editErrors, setEditErrors] = useState([]);

  // ซิงค์ธีม Dark/Light
  useEffect(() => {
    document.body.classList.toggle('dark-mode', darkMode);
    localStorage.setItem('theme', darkMode ? 'dark' : 'light');
  }, [darkMode]);

  // โหลดข้อมูลจาก Spring Boot API
  const fetchStudents = async () => {
    try {
      const res = await fetch(API_URL);
      const data = await res.json();
      setStudents(data);
    } catch (err) {
      console.error('เชื่อมต่อ Backend ไม่สำเร็จ:', err);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  // คำนวณเกรด
  const getGrade = (s) => {
    if (s.grade) return s.grade;
    if (s.finalScore >= 80) return 'A';
    if (s.finalScore >= 70) return 'B';
    if (s.finalScore >= 60) return 'C';
    if (s.finalScore >= 50) return 'D';
    return 'F';
  };

  // เพิ่มนักเรียนใหม่
  const handleAddSubmit = async (e) => {
    e.preventDefault();
    setFormErrors([]);

    const payload = {
      type: form.type,
      name: form.name,
      age: parseInt(form.age) || 0,
      score: parseFloat(form.score) || 0,
      ...(form.type === 'scholarship' && { bonusScore: parseFloat(form.bonusScore) || 0 }),
    };

    const res = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    if (res.ok) {
      setForm({ type: 'regular', name: '', age: '', score: '', bonusScore: '' });
      fetchStudents();
    } else {
      const errors = await res.json();
      setFormErrors(Object.values(errors));
    }
  };

  // บันทึกการแก้ไขใน Modal
  const handleEditSubmit = async (e) => {
    e.preventDefault();
    setEditErrors([]);

    const payload = {
      type: editingStudent.type || 'regular',
      name: editingStudent.name,
      age: parseInt(editingStudent.age) || 0,
      score: parseFloat(editingStudent.score) || 0,
      ...(editingStudent.type === 'scholarship' && {
        bonusScore: parseFloat(editingStudent.bonusScore) || 0,
      }),
    };

    const res = await fetch(`${API_URL}/${editingStudent.id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    if (res.ok) {
      setEditingStudent(null);
      fetchStudents();
    } else {
      const errors = await res.json();
      setEditErrors(Object.values(errors));
    }
  };

  // ลบนักเรียน
  const handleDelete = async (id, name) => {
    if (!window.confirm(`ต้องการลบข้อมูลของ ${name} (ID: ${id}) ใช่หรือไม่?`)) return;
    await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
    fetchStudents();
  };

  // คำนวณสถิติ Dashboard
  const total = students.length;
  const avg = total > 0 ? (students.reduce((acc, s) => acc + s.finalScore, 0) / total).toFixed(1) : '0.0';
  const passedCount = students.filter((s) => s.passed).length;
  const schCount = students.filter((s) => s.type === 'scholarship').length;

  // เตรียมข้อมูลกราฟ
  const gradeCounts = { A: 0, B: 0, C: 0, D: 0, F: 0 };
  students.forEach((s) => {
    const g = getGrade(s);
    if (gradeCounts[g] !== undefined) gradeCounts[g]++;
  });

  const textColor = darkMode ? '#cbd5e1' : '#475569';
  const gridColor = darkMode ? '#334155' : '#e2e8f0';
  const chartColors = ['#10b981', '#3b82f6', '#f59e0b', '#f97316', '#ef4444'];

  const chartData = {
    labels: ['เกรด A', 'เกรด B', 'เกรด C', 'เกรด D', 'เกรด F'],
    datasets: [
      {
        label: 'จำนวนนักเรียน (คน)',
        data: [gradeCounts.A, gradeCounts.B, gradeCounts.C, gradeCounts.D, gradeCounts.F],
        backgroundColor: chartColors,
        borderRadius: 6,
      },
    ],
  };

  // กรองรายชื่อในตาราง
  const filteredStudents = students.filter((s) => {
    const matchName = s.name.toLowerCase().includes(search.toLowerCase());
    const matchType = filterType === 'all' || s.type === filterType;
    return matchName && matchType;
  });

  return (
    <div className="container">
      <div className="header">
        <h1>⚛️ ระบบจัดการข้อมูลนักเรียน (React + Spring Boot)</h1>
        <button className="btn-theme" onClick={() => setDarkMode(!darkMode)}>
          {darkMode ? '☀️ โหมดกลางวัน' : '🌙 โหมดกลางคืน'}
        </button>
      </div>

      {/* Summary Dashboard */}
      <div className="stats-grid">
        <div className="stat-card"><h3>นักเรียนทั้งหมด</h3><p>{total} คน</p></div>
        <div className="stat-card"><h3>คะแนนสุทธิเฉลี่ย</h3><p>{avg}</p></div>
        <div className="stat-card"><h3>สอบผ่าน</h3><p style={{ color: '#10b981' }}>{passedCount} คน</p></div>
        <div className="stat-card"><h3>นักเรียนทุน</h3><p style={{ color: '#f59e0b' }}>{schCount} คน</p></div>
      </div>

      {/* Charts */}
      <div className="charts-grid">
        <div className="chart-card">
          <h3>📊 จำนวนนักเรียนแยกตามระดับเกรด (A – F)</h3>
          <div className="chart-wrapper">
            <Bar
              data={chartData}
              options={{
                responsive: true,
                maintainAspectRatio: false,
                plugins: { legend: { display: false } },
                scales: {
                  y: { beginAtZero: true, ticks: { stepSize: 1, color: textColor }, grid: { color: gridColor } },
                  x: { ticks: { color: textColor }, grid: { display: false } },
                },
              }}
            />
          </div>
        </div>
        <div className="chart-card">
          <h3>🍩 สัดส่วนเกรดทั้งห้อง</h3>
          <div className="chart-wrapper">
            <Doughnut
              data={chartData}
              options={{
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                  legend: { position: 'right', labels: { color: textColor, boxWidth: 12, font: { size: 11 } } },
                },
              }}
            />
          </div>
        </div>
      </div>

      {/* Error Alert */}
      {formErrors.length > 0 && (
        <div className="error-box">
          <strong>⚠️ กรุณาตรวจสอบข้อมูล:</strong>
          {formErrors.map((err, i) => <div key={i}>{err}</div>)}
        </div>
      )}

      {/* Add Student Form */}
      <form onSubmit={handleAddSubmit}>
        <div className="form-grid">
          <select value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })}>
            <option value="regular">นักเรียนทั่วไป</option>
            <option value="scholarship">นักเรียนทุน</option>
          </select>
          <input
            type="text"
            placeholder="ชื่อนักเรียน"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />
          <input
            type="number"
            placeholder="อายุ (ปี)"
            value={form.age}
            onChange={(e) => setForm({ ...form, age: e.target.value })}
          />
          <input
            type="number"
            step="0.1"
            placeholder="คะแนนสอบ (0-100)"
            value={form.score}
            onChange={(e) => setForm({ ...form, score: e.target.value })}
          />
          {form.type === 'scholarship' && (
            <input
              type="number"
              step="0.1"
              placeholder="คะแนนโบนัส"
              value={form.bonusScore}
              onChange={(e) => setForm({ ...form, bonusScore: e.target.value })}
            />
          )}
          <button type="submit">+ เพิ่มนักเรียน</button>
        </div>
      </form>

      {/* Search & Filter */}
      <div className="filter-bar">
        <input
          type="text"
          placeholder="🔍 ค้นหาชื่อนักเรียน..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select value={filterType} onChange={(e) => setFilterType(e.target.value)}>
          <option value="all">แสดงทุกประเภท</option>
          <option value="regular">เฉพาะนักเรียนทั่วไป</option>
          <option value="scholarship">เฉพาะนักเรียนทุน</option>
        </select>
      </div>

      {/* Student Table */}
      <div className="table-responsive">
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>ประเภท</th>
              <th>ชื่อ</th>
              <th>อายุ</th>
              <th>คะแนนดิบ</th>
              <th>โบนัส</th>
              <th>คะแนนสุทธิ</th>
              <th>เกรด</th>
              <th>สถานะ</th>
              <th>จัดการ</th>
            </tr>
          </thead>
          <tbody>
            {filteredStudents.map((s) => {
              const isSch = s.type === 'scholarship';
              const grade = getGrade(s);
              return (
                <tr key={s.id}>
                  <td>{s.id}</td>
                  <td>
                    <span className={`badge ${isSch ? 'badge-sch' : 'badge-reg'}`}>
                      {isSch ? 'นักเรียนทุน' : 'ทั่วไป'}
                    </span>
                  </td>
                  <td><strong>{s.name}</strong></td>
                  <td>{s.age ?? '-'}</td>
                  <td>{s.score}</td>
                  <td>{isSch ? s.bonusScore : '-'}</td>
                  <td><strong>{s.finalScore}</strong></td>
                  <td><span className={`grade-badge grade-${grade}`}>{grade}</span></td>
                  <td className={s.passed ? 'pass' : 'fail'}>{s.passed ? 'ผ่าน' : 'ไม่ผ่าน'}</td>
                  <td>
                    <button className="btn-edit" onClick={() => { setEditErrors([]); setEditingStudent({ ...s }); }}>
                      แก้ไข
                    </button>
                    <button className="btn-del" onClick={() => handleDelete(s.id, s.name)}>
                      ลบ
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Full Edit Modal */}
      {editingStudent && (
        <div className="modal-overlay">
          <div className="modal">
            <h2>✏️ แก้ไขข้อมูลนักเรียน (ID: {editingStudent.id})</h2>
            {editErrors.length > 0 && (
              <div className="error-box">
                <strong>⚠️ กรุณาตรวจสอบข้อมูล:</strong>
                {editErrors.map((err, i) => <div key={i}>{err}</div>)}
              </div>
            )}
            <form onSubmit={handleEditSubmit}>
              <div className="modal-group">
                <label>ชื่อนักเรียน</label>
                <input
                  type="text"
                  value={editingStudent.name}
                  onChange={(e) => setEditingStudent({ ...editingStudent, name: e.target.value })}
                />
              </div>
              <div className="modal-group">
                <label>อายุ (ปี)</label>
                <input
                  type="number"
                  value={editingStudent.age || ''}
                  onChange={(e) => setEditingStudent({ ...editingStudent, age: e.target.value })}
                />
              </div>
              <div className="modal-group">
                <label>คะแนนสอบ (0-100)</label>
                <input
                  type="number"
                  step="0.1"
                  value={editingStudent.score}
                  onChange={(e) => setEditingStudent({ ...editingStudent, score: e.target.value })}
                />
              </div>
              {editingStudent.type === 'scholarship' && (
                <div className="modal-group">
                  <label>คะแนนโบนัส (0-100)</label>
                  <input
                    type="number"
                    step="0.1"
                    value={editingStudent.bonusScore}
                    onChange={(e) => setEditingStudent({ ...editingStudent, bonusScore: e.target.value })}
                  />
                </div>
              )}
              <div className="modal-actions">
                <button type="button" className="btn-cancel" onClick={() => setEditingStudent(null)}>
                  ยกเลิก
                </button>
                <button type="submit">บันทึกการแก้ไข</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;