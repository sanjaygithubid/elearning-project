
import { DataTypes, Model, Optional } from "sequelize";
import { sequelize } from "../config/database.js";

interface LessonAttributes { id: number; courseId: number; title: string; contentUrl?: string | null; order: number; }
interface LessonCreation extends Optional<LessonAttributes, "id" | "contentUrl"> {}

export class Lesson extends Model<LessonAttributes, LessonCreation> implements LessonAttributes {
  id!: number; courseId!: number; title!: string; contentUrl!: string | null; order!: number;
}

Lesson.init(
  {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    courseId: { type: DataTypes.INTEGER, allowNull: false },
    title: { type: DataTypes.STRING(180), allowNull: false },
    contentUrl: { type: DataTypes.STRING(500), allowNull: true },
    order: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 1 }
  },
  { sequelize, modelName: "Lesson", tableName: "lessons" }
);
