import { useEffect, useState } from "react";
import { DEPARTMENTS, YEARS, validateStudentForm } from "../utils/validation";

const EMPTY_FORM = {
  name: "",
  rollNumber: "",
  email: "",
  phone: "",
  department: "",
  year: "",
  cgpa: "",
};

export default function StudentForm({
  editingStudent,
  existingStudents,
  onSave,
  onCancelEdit,
}) {
  const [formData, setFormData] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (editingStudent) {
      setFormData({
        name: editingStudent.name,
        rollNumber: editingStudent.rollNumber,
        email: editingStudent.email,
        phone: editingStudent.phone,
        department: editingStudent.department,
        year: editingStudent.year,
        cgpa: String(editingStudent.cgpa),
      });
      setErrors({});
    } else {
      setFormData(EMPTY_FORM);
      setErrors({});
    }
  }, [editingStudent]);

  function handleChange(event) {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  }

  function handleSubmit(event) {
    event.preventDefault();
    const validationErrors = validateStudentForm(
      formData,
      existingStudents,
      editingStudent?.id ?? null
    );
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    onSave({
      name: formData.name.trim(),
      rollNumber: formData.rollNumber.trim().toUpperCase(),
      email: formData.email.trim(),
      phone: formData.phone.trim(),
      department: formData.department,
      year: formData.year,
      cgpa: Number(Number(formData.cgpa).toFixed(2)),
    });

    if (!editingStudent) {
      setFormData(EMPTY_FORM);
    }
    setErrors({});
  }

  function handleReset() {
    setFormData(EMPTY_FORM);
    setErrors({});
    if (editingStudent) {
      onCancelEdit();
    }
  }

  return (
    <section className="panel" aria-labelledby="form-heading">
      <div className="panel-header">
        <h2 id="form-heading">
          {editingStudent ? "Edit Student Record" : "Register New Student"}
        </h2>
        {editingStudent && (
          <span className="editing-badge">Editing {editingStudent.rollNumber}</span>
        )}
      </div>

      <form onSubmit={handleSubmit} className="student-form" noValidate>
        <div className="field">
          <label htmlFor="name">Full Name *</label>
          <input
            id="name"
            name="name"
            type="text"
            value={formData.name}
            onChange={handleChange}
            placeholder="e.g. Santhosh V"
          />
          {errors.name && <span className="error-text">{errors.name}</span>}
        </div>

        <div className="field-row">
          <div className="field">
            <label htmlFor="rollNumber">Roll Number *</label>
            <input
              id="rollNumber"
              name="rollNumber"
              type="text"
              value={formData.rollNumber}
              onChange={handleChange}
              placeholder="e.g. 211425104077"
            />
            {errors.rollNumber && (
              <span className="error-text">{errors.rollNumber}</span>
            )}
          </div>

          <div className="field">
            <label htmlFor="cgpa">CGPA (0–10) *</label>
            <input
              id="cgpa"
              name="cgpa"
              type="number"
              step="0.01"
              min="0"
              max="10"
              value={formData.cgpa}
              onChange={handleChange}
              placeholder="e.g. 8.4"
            />
            {errors.cgpa && <span className="error-text">{errors.cgpa}</span>}
          </div>
        </div>

        <div className="field">
          <label htmlFor="email">Email Address *</label>
          <input
            id="email"
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="student@college.edu"
          />
          {errors.email && <span className="error-text">{errors.email}</span>}
        </div>

        <div className="field">
          <label htmlFor="phone">Mobile Number *</label>
          <input
            id="phone"
            name="phone"
            type="tel"
            maxLength={10}
            value={formData.phone}
            onChange={handleChange}
            placeholder="10-digit mobile number"
          />
          {errors.phone && <span className="error-text">{errors.phone}</span>}
        </div>

        <div className="field-row">
          <div className="field">
            <label htmlFor="department">Department *</label>
            <select
              id="department"
              name="department"
              value={formData.department}
              onChange={handleChange}
            >
              <option value="">Select department</option>
              {DEPARTMENTS.map((dept) => (
                <option key={dept} value={dept}>
                  {dept}
                </option>
              ))}
            </select>
            {errors.department && (
              <span className="error-text">{errors.department}</span>
            )}
          </div>

          <div className="field">
            <label htmlFor="year">Academic Year *</label>
            <select
              id="year"
              name="year"
              value={formData.year}
              onChange={handleChange}
            >
              <option value="">Select year</option>
              {YEARS.map((yr) => (
                <option key={yr} value={yr}>
                  {yr}
                </option>
              ))}
            </select>
            {errors.year && <span className="error-text">{errors.year}</span>}
          </div>
        </div>

        <div className="form-actions">
          <button type="submit" className="btn btn-primary">
            {editingStudent ? "Update Student" : "Register Student"}
          </button>
          <button type="button" className="btn btn-secondary" onClick={handleReset}>
            {editingStudent ? "Cancel Edit" : "Clear"}
          </button>
        </div>
      </form>
    </section>
  );
}
