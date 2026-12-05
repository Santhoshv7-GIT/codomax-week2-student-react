import assert from "node:assert/strict";
import test from "node:test";
import { validateStudentForm } from "../src/utils/validation.js";

const EXISTING = [
  { id: "stu-1", rollNumber: "211425104077" },
];

test("accepts valid student registration payload", () => {
  const errors = validateStudentForm(
    {
      name: "Priya Ramesh",
      rollNumber: "211425104099",
      email: "priya@college.edu",
      phone: "9876543210",
      department: "Computer Science",
      year: "3rd Year",
      cgpa: "8.75",
    },
    EXISTING
  );
  assert.deepEqual(errors, {});
});

test("rejects invalid fields and duplicate roll number", () => {
  const errors = validateStudentForm(
    {
      name: "A",
      rollNumber: "211425104077",
      email: "not-an-email",
      phone: "12345",
      department: "",
      year: "",
      cgpa: "12",
    },
    EXISTING
  );
  assert.ok(errors.name);
  assert.ok(errors.rollNumber);
  assert.ok(errors.email);
  assert.ok(errors.phone);
  assert.ok(errors.department);
  assert.ok(errors.year);
  assert.ok(errors.cgpa);
});

test("allows keeping the same roll number when editing existing student", () => {
  const errors = validateStudentForm(
    {
      name: "Santhosh V",
      rollNumber: "211425104077",
      email: "santhoshv2179@gmail.com",
      phone: "6380096951",
      department: "Computer Science",
      year: "3rd Year",
      cgpa: "7.4",
    },
    EXISTING,
    "stu-1"
  );
  assert.deepEqual(errors, {});
});
