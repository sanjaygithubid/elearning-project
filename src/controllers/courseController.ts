
import { Request, Response, NextFunction } from "express";
import { Course } from "../models/course.js";
import { AppError } from "../utils/AppError.js";
import { Op } from "sequelize";

// Create a new course
export const createCourse = async (req: Request, res: Response, next: NextFunction) => {
  try {
    if (!req.user) {
      return next(new AppError("Unauthorized", 401));
    };
    const { title, description, categoryId, status } = req.body;
    // Validate required fields
    if (!title || !description) {
      return next(new AppError("Title and description are required", 400));
    }
    const course = await Course.create({
      title,
      description,
      categoryId: categoryId || null,
      instructorId: req.user.id,
      status: status || "draft"
    });
    res.status(201).json({ data: course });
  } catch (err) {
    next(err);
  }
};

// List all courses with pagination and filtering
export const listCourses = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { page = "1", limit = "10", q, status, categoryId } = req.query as any;
    const where: any = {};
    if (q) where.title = { [Op.like]: `%${q}%` };
    if (status) where.status = status;
    if (categoryId) where.categoryId = categoryId;

    const pageNum = Math.max(1, Number(page));
    const pageSize = Math.max(1, Number(limit));
    const offset = (pageNum - 1) * pageSize;

    const { count, rows } = await Course.findAndCountAll({
      where,
      limit: pageSize,
      offset,
      order: [["createdAt", "DESC"]]
    });

    res.json({
      data: rows,
      meta: {
        total: count,
        page: pageNum,
        pageSize
      }
    });
  } catch (err) {
    next(err);
  }
};

// Get a single course by ID
export const getCourse = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const id = Number(req.params.id);
    // Validate course ID input
    const course = await Course.findByPk(id);

    if (!course){ 
      return next(new AppError("Course not found", 404))
    };
    res.json({ data: course });
  } catch (err) {
    next(err);
  }
};

// Update a course
export const updateCourse = async (req: Request, res: Response, next: NextFunction) => {
  try {

    if (!req.user) {
      return next(new AppError("Unauthorized", 401))
    };

    const id = Number(req.params.id);
    //database query to find the course
    const course = await Course.findByPk(id);

    if (!course) return next(new AppError("Course not found", 404));

    // Only instructor who owns it or admin can update
    if (req.user.role !== "admin" && course.instructorId !== req.user.id) {
      return next(new AppError("Forbidden", 403));
    }

    await course.update(req.body);
    res.json({ data: course });
  } catch (err) {
    next(err);
  }
};

// Delete a course
export const deleteCourse = async (req: Request, res: Response, next: NextFunction) => {
  try {
    if (!req.user){ 
      return next(new AppError("Unauthorized", 401))
    };
    const id = Number(req.params.id);
    // Validate course ID input
    const course = await Course.findByPk(id);

    // Check if course exists
    if (!course){
       return next(new AppError("Course not found", 404))
      };
    
    // Only instructor who owns it or admin can delete
    if (req.user.role !== "admin"){
       return next(new AppError("Forbidden - admin only", 403))
      };
    await course.destroy();
    res.status(204).send();
  } catch (err) {
    next(err);
  }
};

