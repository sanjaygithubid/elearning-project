
import { Router } from "express";
import {
  createCourse,
  listCourses,
  getCourse,
  updateCourse,
  deleteCourse
} from "../controllers/courseController.js";
import { requireAuth } from "../middleware/authMiddleware.js";

const router = Router();

router.get("/", listCourses);
router.post("/", requireAuth(["instructor", "admin"]), createCourse);
router.get("/:id", getCourse);
router.put("/:id", requireAuth(["instructor", "admin"]), updateCourse);
router.delete("/:id", requireAuth(["admin"]), deleteCourse);

export default router;
