import { useEffect, useMemo, useState } from "react";
import HeaderStats from "./components/HeaderStats";
import SearchFilterBar from "./components/SearchFilterBar";
import StudentDetailModal from "./components/StudentDetailModal";
import StudentForm from "./components/StudentForm";
import StudentTable from "./components/StudentTable";
import { DEPARTMENTS } from "./utils/validation";

const STORAGE_KEY = "codomax_week2_students_v1";

const INITIAL_STUDENTS = [
  {
    id: "stu-1",
    name: "Santhosh V",
    rollNumber: "211425104077",
    email: "santhoshv2179@gmail.com",
    phone: "6380096951",
    department: "Computer Science",
    year: "3rd Year",
    cgpa: 7.4,
    createdAt: 1733356800000,
  },
  {
    id: "stu-2",
    name: "Ananya Krishnan",
    rollNumber: "211425104012",
    email: "ananya.k@college.edu",
    phone: "9876543210",
    department: "AI & Data Science",
    year: "3rd Year",
    cgpa: 8.95,
    createdAt: 1733356860000,
  },
  {
    id: "stu-3",
    name: "Karthik Subramanian",
    rollNumber: "211425105034",
    email: "karthik.s@college.edu",
    phone: "9123456780",
    department: "Information Technology",
    year: "2nd Year",
    cgpa: 8.2,
    createdAt: 1733356920000,
  },
];

export default function App() {
  const [students, setStudents] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : INITIAL_STUDENTS;
    } catch {
      return INITIAL_STUDENTS;
    }
  });

  const [editingStudent, setEditingStudent] = useState(null);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [departmentFilter, setDepartmentFilter] = useState("all");
  const [sortBy, setSortBy] = useState("newest");
  const [toast, setToast] = useState("");

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(students));
    } catch {
      // Ignore storage quota errors
    }
  }, [students]);

  useEffect(() => {
    if (!toast) return undefined;
    const timer = setTimeout(() => setToast(""), 2600);
    return () => clearTimeout(timer);
  }, [toast]);

  const filteredStudents = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();
    const list = students.filter((student) => {
      const matchesDept =
        departmentFilter === "all" || student.department === departmentFilter;
      if (!matchesDept) return false;
      if (!query) return true;
      return (
        student.name.toLowerCase().includes(query) ||
        student.rollNumber.toLowerCase().includes(query) ||
        student.email.toLowerCase().includes(query) ||
        student.department.toLowerCase().includes(query)
      );
    });

    return [...list].sort((a, b) => {
      if (sortBy === "name") return a.name.localeCompare(b.name);
      if (sortBy === "cgpa") return b.cgpa - a.cgpa;
      return (b.createdAt || 0) - (a.createdAt || 0);
    });
  }, [students, searchTerm, departmentFilter, sortBy]);

  const stats = useMemo(() => {
    const total = students.length;
    const avg =
      total === 0
        ? "0.00"
        : (
            students.reduce((sum, item) => sum + Number(item.cgpa), 0) / total
          ).toFixed(2);
    const activeDepartments = new Set(students.map((s) => s.department)).size;
    return {
      totalStudents: total,
      filteredCount: filteredStudents.length,
      averageCgpa: avg,
      departmentCount: activeDepartments,
    };
  }, [students, filteredStudents]);

  function handleSaveStudent(payload) {
    if (editingStudent) {
      setStudents((prev) =>
        prev.map((student) =>
          student.id === editingStudent.id ? { ...student, ...payload } : student
        )
      );
      setEditingStudent(null);
      setToast(`Updated record for ${payload.name}`);
      return;
    }

    const newStudent = {
      id: `stu-${Date.now()}`,
      ...payload,
      createdAt: Date.now(),
    };
    setStudents((prev) => [newStudent, ...prev]);
    setToast(`Registered ${payload.name}`);
  }

  function handleDeleteStudent(student) {
    setStudents((prev) => prev.filter((item) => item.id !== student.id));
    if (editingStudent?.id === student.id) {
      setEditingStudent(null);
    }
    if (selectedStudent?.id === student.id) {
      setSelectedStudent(null);
    }
    setToast(`Deleted record for ${student.name}`);
  }

  return (
    <div className="app-shell">
      <header className="app-header">
        <div className="container header-inner">
          <div>
            <span className="eyebrow">Codomax Internship · Module 02</span>
            <h1>Student Registration &amp; Management</h1>
            <p>
              Register, search, validate, update, and manage student profiles with React components &amp; state.
            </p>
          </div>
        </div>
      </header>

      <main className="container main-content">
        <HeaderStats {...stats} />

        <div className="workspace-grid">
          <StudentForm
            editingStudent={editingStudent}
            existingStudents={students}
            onSave={handleSaveStudent}
            onCancelEdit={() => setEditingStudent(null)}
          />

          <section className="panel" aria-labelledby="directory-heading">
            <div className="panel-header">
              <h2 id="directory-heading">Student Directory</h2>
              <span className="count-pill">{filteredStudents.length} records</span>
            </div>

            <SearchFilterBar
              searchTerm={searchTerm}
              onSearchChange={setSearchTerm}
              departmentFilter={departmentFilter}
              onDepartmentChange={setDepartmentFilter}
              sortBy={sortBy}
              onSortChange={setSortBy}
              departments={DEPARTMENTS}
            />

            <StudentTable
              students={filteredStudents}
              onView={setSelectedStudent}
              onEdit={setEditingStudent}
              onDelete={handleDeleteStudent}
            />
          </section>
        </div>
      </main>

      <StudentDetailModal
        student={selectedStudent}
        onClose={() => setSelectedStudent(null)}
      />

      {toast && (
        <div className="toast" role="status" aria-live="polite">
          {toast}
        </div>
      )}
    </div>
  );
}
