import express from "express";
const router = express.Router();
import {
  addStudent,
  getAllStudents,
  findStudent,
  deleteStudent,
  updateStudent,
} from "../controllers/studentController.js";

router.post("/", addStudent);
router.get("/:id", findStudent);
router.get("/", getAllStudents);
router.delete("/:id", deleteStudent);
router.put("/:id", updateStudent);

export default router;

