export default function StudentDetailModal({ student, onClose }) {
  if (!student) return null;

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="modal-title">
      <div className="modal-card">
        <div className="modal-header">
          <h3 id="modal-title">Student Details</h3>
          <button
            type="button"
            className="close-btn"
            onClick={onClose}
            aria-label="Close modal"
          >
            ✕
          </button>
        </div>

        <dl className="detail-list">
          <div>
            <dt>Full Name</dt>
            <dd>{student.name}</dd>
          </div>
          <div>
            <dt>Roll Number</dt>
            <dd className="mono">{student.rollNumber}</dd>
          </div>
          <div>
            <dt>Email</dt>
            <dd>{student.email}</dd>
          </div>
          <div>
            <dt>Phone</dt>
            <dd>{student.phone}</dd>
          </div>
          <div>
            <dt>Department</dt>
            <dd>{student.department}</dd>
          </div>
          <div>
            <dt>Academic Year</dt>
            <dd>{student.year}</dd>
          </div>
          <div>
            <dt>CGPA</dt>
            <dd>{student.cgpa.toFixed(2)} / 10.00</dd>
          </div>
        </dl>

        <div className="modal-footer">
          <button type="button" className="btn btn-primary" onClick={onClose}>
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
