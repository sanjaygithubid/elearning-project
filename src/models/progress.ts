
import { DataTypes, Model, Optional } from "sequelize";
import { sequelize } from "../config/database.js";

interface ProgressAttributes { id: number; userId: number; courseId: number; lessonId: number; completed: boolean; completedAt?: Date; }
interface ProgressCreation extends Optional<ProgressAttributes, "id" | "completedAt"> {}

export class Progress extends Model<ProgressAttributes, ProgressCreation> implements ProgressAttributes {
  id!: number; userId!: number; courseId!: number; lessonId!: number; completed!: boolean; completedAt!: Date;
}

Progress.init(
  {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    userId: { type: DataTypes.INTEGER, allowNull: false },
    courseId: { type: DataTypes.INTEGER, allowNull: false },
    lessonId: { type: DataTypes.INTEGER, allowNull: false },
    completed: { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: false },
    completedAt: { type: DataTypes.DATE, allowNull: true }
  },
  { sequelize, modelName: "Progress", tableName: "progresses" }
);
