export default function HeaderStats({ totalStudents, filteredCount, averageCgpa, departmentCount }) {
  return (
    <section className="stats-grid" aria-label="Student summary statistics">
      <div className="stat-card">
        <span className="stat-label">Total Students</span>
        <strong className="stat-value">{totalStudents}</strong>
      </div>
      <div className="stat-card">
        <span className="stat-label">Showing</span>
        <strong className="stat-value">{filteredCount}</strong>
      </div>
      <div className="stat-card">
        <span className="stat-label">Average CGPA</span>
        <strong className="stat-value">{averageCgpa}</strong>
      </div>
      <div className="stat-card">
        <span className="stat-label">Departments</span>
        <strong className="stat-value">{departmentCount}</strong>
      </div>
    </section>
  );
}
