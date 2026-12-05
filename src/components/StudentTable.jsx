export default function StudentTable({ students, onView, onEdit, onDelete }) {
  if (students.length === 0) {
    return (
      <div className="empty-state">
        <p>No student records match your current search or filter.</p>
      </div>
    );
  }

  return (
    <>
      <div className="table-wrap desktop-only">
        <table className="student-table">
          <thead>
            <tr>
              <th>Roll No</th>
              <th>Name</th>
              <th>Department</th>
              <th>Year</th>
              <th>CGPA</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {students.map((student) => (
              <tr key={student.id}>
                <td className="mono">{student.rollNumber}</td>
                <td>
                  <div className="student-cell">
                    <strong>{student.name}</strong>
                    <small>{student.email}</small>
                  </div>
                </td>
                <td>
                  <span className="dept-pill">{student.department}</span>
                </td>
                <td>{student.year}</td>
                <td>
                  <span className="cgpa-pill">{student.cgpa.toFixed(2)}</span>
                </td>
                <td>
                  <div className="row-actions">
                    <button
                      type="button"
                      className="btn-sm"
                      onClick={() => onView(student)}
                    >
                      View
                    </button>
                    <button
                      type="button"
                      className="btn-sm btn-edit"
                      onClick={() => onEdit(student)}
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      className="btn-sm btn-delete"
                      onClick={() => onDelete(student)}
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mobile-cards mobile-only">
        {students.map((student) => (
          <article key={student.id} className="mobile-card">
            <div className="mobile-card-top">
              <div>
                <strong>{student.name}</strong>
                <span className="mono mobile-roll">{student.rollNumber}</span>
              </div>
              <span className="cgpa-pill">{student.cgpa.toFixed(2)}</span>
            </div>
            <p className="mobile-meta">
              {student.department} · {student.year}
            </p>
            <p className="mobile-meta">{student.email} · {student.phone}</p>
            <div className="row-actions">
              <button type="button" className="btn-sm" onClick={() => onView(student)}>
                View
              </button>
              <button
                type="button"
                className="btn-sm btn-edit"
                onClick={() => onEdit(student)}
              >
                Edit
              </button>
              <button
                type="button"
                className="btn-sm btn-delete"
                onClick={() => onDelete(student)}
              >
                Delete
              </button>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
