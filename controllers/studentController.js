import { z } from "zod";
import { students } from "../data/studentData.js";

// Zod Schema for validation
export const studentSchema = z.object({
  name: z
    .string({ required_error: "Name is required" })
    .min(1, "Name cannot be empty")
    .trim(),
  age: z
    .number({ required_error: "Age is required" })
    .int("Age must be an integer")
    .positive("Age must be a positive number"),
  department: z
    .string({ required_error: "Department is required" })
    .min(1, "Department cannot be empty")
    .trim(),
});

export const updateStudentSchema = studentSchema.partial();

// 1. Add student (with Zod validation)
export const addStudent = (req, res) => {
  try {
    const validation = studentSchema.safeParse(req.body);

    if (!validation.success) {
      return res.status(400).json({
        success: false,
        message: "Validation failed",
        errors: validation.error.flatten().fieldErrors,
      });
    }

    const { name, age, department } = validation.data;

    const newId =
      students.length > 0
        ? Math.max(...students.map((s) => Number(s.id) || 0)) + 1
        : 1;

    const newStudent = {
      id: newId,
      name,
      age,
      department,
    };

    students.push(newStudent);

    return res.status(201).json({
      success: true,
      message: "Student added successfully",
      data: newStudent,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
      error: error.message,
    });
  }
};

// 2. Get all students
export const getAllStudents = (req, res) => {
  try {
    return res.status(200).json({
      success: true,
      count: students.length,
      data: students,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
      error: error.message,
    });
  }
};

// 3. Find one student
export const findStudent = (req, res) => {
  try {
    const { id } = req.params;
    const student = students.find((s) => String(s.id) === String(id));

    if (!student) {
      return res.status(404).json({
        success: false,
        message: `Student with ID ${id} not found`,
      });
    }

    return res.status(200).json({
      success: true,
      data: student,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
      error: error.message,
    });
  }
};

// 4. Delete Student
export const deleteStudent = (req, res) => {
  try {
    const { id } = req.params;
    const index = students.findIndex((s) => String(s.id) === String(id));

    if (index === -1) {
      return res.status(404).json({
        success: false,
        message: `Student with ID ${id} not found`,
      });
    }

    const [deletedStudent] = students.splice(index, 1);

    return res.status(200).json({
      success: true,
      message: "Student deleted successfully",
      data: deletedStudent,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
      error: error.message,
    });
  }
};

// 5. Update student
export const updateStudent = (req, res) => {
  try {
    const { id } = req.params;
    const index = students.findIndex((s) => String(s.id) === String(id));

    if (index === -1) {
      return res.status(404).json({
        success: false,
        message: `Student with ID ${id} not found`,
      });
    }

    const validation = updateStudentSchema.safeParse(req.body);

    if (!validation.success) {
      return res.status(400).json({
        success: false,
        message: "Validation failed",
        errors: validation.error.flatten().fieldErrors,
      });
    }

    if (Object.keys(validation.data).length === 0) {
      return res.status(400).json({
        success: false,
        message:
          "At least one field (name, age, department) is required to update",
      });
    }

    students[index] = {
      ...students[index],
      ...validation.data,
    };

    return res.status(200).json({
      success: true,
      message: "Student updated successfully",
      data: students[index],
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
      error: error.message,
    });
  }
};

// Aliases for flexibility
// export const createStudent = addStudent;
// export const getStudents = getAllStudents;
// export const findOneStudent = findStudent;
// export const getStudentById = findStudent;
