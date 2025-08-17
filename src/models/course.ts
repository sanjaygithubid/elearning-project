
import { DataTypes, Model, Optional } from "sequelize";
import { sequelize } from "../config/database.js";

interface CourseAttributes {
  id: number;
  title: string;
  description: string;
  status: "draft" | "published" | "archived";
  instructorId: number;
  categoryId?: number | null;
  createdAt?: Date;
  updatedAt?: Date;
}

interface CourseCreation extends Optional<CourseAttributes, "id" | "status" | "categoryId"> {}

export class Course extends Model<CourseAttributes, CourseCreation> implements CourseAttributes {
  id!: number;
  title!: string;
  description!: string;
  status!: "draft" | "published" | "archived";
  instructorId!: number;
  categoryId!: number | null;
}

Course.init(
  {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    title: { type: DataTypes.STRING(200), allowNull: false },
    description: { type: DataTypes.TEXT, allowNull: false },
    status: { type: DataTypes.ENUM("draft", "published", "archived"), defaultValue: "draft" },
    instructorId: { type: DataTypes.INTEGER, allowNull: false },
    categoryId: { type: DataTypes.INTEGER, allowNull: true }
  },
  { sequelize, modelName: "Course", tableName: "courses" }
);
