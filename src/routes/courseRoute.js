import express from "express";
import {
  createCourse,
  getAllCourses,
  getCourse,
  updateCourse,
  deleteCourse,
} from "../controllers/courseController.js";
import { protect } from "../middlewares/authMiddleware.js";

const router = express.Router();

router.route("/").get(getAllCourses).post(protect, createCourse);
router.route("/:id").get(getCourse).put(protect, updateCourse).delete(protect, deleteCourse);

export default router;
