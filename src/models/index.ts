import { sequelize } from "../config/database.js";
import { User } from "./user.js";
import { Course } from "./course.js";
import { Lesson } from "./lesson.js";
import { Category } from "./category.js";
import { Enrollment } from "./enrollment.js";
import { Progress } from "./progress.js";
import { Review } from "./review.js";

export {
  sequelize,
  User,
  Course,
  Lesson,
  Category,
  Enrollment,
  Progress,
  Review
};

export const associateModels = () => {
  // User (instructor) -> Course (one-to-many)
  User.hasMany(Course, { foreignKey: "instructorId", as: "courses" });
  Course.belongsTo(User, { foreignKey: "instructorId", as: "instructor" });

  // Category -> Course
  Category.hasMany(Course, { foreignKey: "categoryId", as: "courses" });
  Course.belongsTo(Category, { foreignKey: "categoryId", as: "category" });

  // Course -> Lesson
  Course.hasMany(Lesson, { foreignKey: "courseId", as: "lessons", onDelete: "CASCADE" });
  Lesson.belongsTo(Course, { foreignKey: "courseId", as: "course" });

  // Enrollment (many-to-many via Enrollment table)
  User.belongsToMany(Course, { through: Enrollment, foreignKey: "userId", as: "enrolledCourses" });
  Course.belongsToMany(User, { through: Enrollment, foreignKey: "courseId", as: "students" });

  Enrollment.belongsTo(User, { foreignKey: "userId" });
  Enrollment.belongsTo(Course, { foreignKey: "courseId" });

  // Progress
  User.hasMany(Progress, { foreignKey: "userId" });
  Course.hasMany(Progress, { foreignKey: "courseId" });
  Lesson.hasMany(Progress, { foreignKey: "lessonId" });

  Progress.belongsTo(User, { foreignKey: "userId" });
  Progress.belongsTo(Course, { foreignKey: "courseId" });
  Progress.belongsTo(Lesson, { foreignKey: "lessonId" });

  // Reviews
  User.hasMany(Review, { foreignKey: "userId", as: "reviews" });
  Course.hasMany(Review, { foreignKey: "courseId", as: "reviews" });

  Review.belongsTo(User, { foreignKey: "userId" });
  Review.belongsTo(Course, { foreignKey: "courseId" });
};

export const syncDb = async (force = false) => {
  await sequelize.authenticate();
  associateModels();
  await sequelize.sync({ alter: !force, force });
};
