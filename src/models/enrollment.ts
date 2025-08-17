
import { DataTypes, Model, Optional } from "sequelize";
import { sequelize } from "../config/database.js";

interface EnrollmentAttributes { id: number; userId: number; courseId: number; createdAt?: Date; }
interface EnrollmentCreation extends Optional<EnrollmentAttributes, "id"> {}

export class Enrollment extends Model<EnrollmentAttributes, EnrollmentCreation> implements EnrollmentAttributes {
  id!: number; userId!: number; courseId!: number;
}

Enrollment.init(
  {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    userId: { type: DataTypes.INTEGER, allowNull: false },
    courseId: { type: DataTypes.INTEGER, allowNull: false }
  },
  { sequelize, modelName: "Enrollment", tableName: "enrollments", timestamps: true, updatedAt: false }
);
