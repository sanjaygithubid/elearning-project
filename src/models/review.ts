
import { DataTypes, Model, Optional } from "sequelize";
import { sequelize } from "../config/database.js";

interface ReviewAttributes { id: number; userId: number; courseId: number; rating: number; comment?: string | null; createdAt?: Date; }
interface ReviewCreation extends Optional<ReviewAttributes, "id" | "comment"> {}

export class Review extends Model<ReviewAttributes, ReviewCreation> implements ReviewAttributes {
  id!: number; userId!: number; courseId!: number; rating!: number; comment!: string | null;
}

Review.init(
  {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    userId: { type: DataTypes.INTEGER, allowNull: false },
    courseId: { type: DataTypes.INTEGER, allowNull: false },
    rating: { type: DataTypes.INTEGER, allowNull: false, validate: { min: 1, max: 5 } },
    comment: { type: DataTypes.TEXT, allowNull: true }
  },
  { sequelize, modelName: "Review", tableName: "reviews" }
);
