export const DEPARTMENTS = [
  "Computer Science",
  "Information Technology",
  "AI & Data Science",
  "Electronics & Communication",
  "Mechanical Engineering",
];

export const YEARS = ["1st Year", "2nd Year", "3rd Year", "4th Year"];

export function validateStudentForm(values, existingStudents = [], editingId = null) {
  const errors = {};
  const name = (values.name || "").trim();
  const rollNumber = (values.rollNumber || "").trim().toUpperCase();
  const email = (values.email || "").trim();
  const phone = (values.phone || "").trim();
  const department = (values.department || "").trim();
  const year = (values.year || "").trim();
  const cgpaRaw = String(values.cgpa ?? "").trim();

  if (name.length < 2) {
    errors.name = "Full name must be at least 2 characters.";
  }

  if (!/^[A-Z0-9-]{4,20}$/.test(rollNumber)) {
    errors.rollNumber = "Roll number must be 4–20 alphanumeric characters (A-Z, 0-9, -).";
  } else {
    const duplicate = existingStudents.some(
      (student) =>
        student.rollNumber.toUpperCase() === rollNumber && student.id !== editingId
    );
    if (duplicate) {
      errors.rollNumber = "A student with this roll number is already registered.";
    }
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = "Enter a valid email address.";
  }

  if (!/^\d{10}$/.test(phone)) {
    errors.phone = "Enter a valid 10-digit mobile number.";
  }

  if (!department) {
    errors.department = "Please select a department.";
  }

  if (!year) {
    errors.year = "Please select an academic year.";
  }

  const cgpa = Number(cgpaRaw);
  if (cgpaRaw === "" || Number.isNaN(cgpa) || cgpa < 0 || cgpa > 10) {
    errors.cgpa = "CGPA must be a number between 0.0 and 10.0.";
  }

  return errors;
}
