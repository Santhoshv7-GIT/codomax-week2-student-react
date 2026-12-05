export default function SearchFilterBar({
  searchTerm,
  onSearchChange,
  departmentFilter,
  onDepartmentChange,
  sortBy,
  onSortChange,
  departments,
}) {
  return (
    <div className="toolbar">
      <div className="search-wrap">
        <input
          type="search"
          aria-label="Search students"
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search by name, roll no, email, or department..."
        />
      </div>

      <div className="toolbar-selects">
        <select
          aria-label="Filter by department"
          value={departmentFilter}
          onChange={(e) => onDepartmentChange(e.target.value)}
        >
          <option value="all">All Departments</option>
          {departments.map((dept) => (
            <option key={dept} value={dept}>
              {dept}
            </option>
          ))}
        </select>

        <select
          aria-label="Sort students"
          value={sortBy}
          onChange={(e) => onSortChange(e.target.value)}
        >
          <option value="newest">Sort: Newest First</option>
          <option value="name">Sort: Name (A–Z)</option>
          <option value="cgpa">Sort: Highest CGPA</option>
        </select>
      </div>
    </div>
  );
}
