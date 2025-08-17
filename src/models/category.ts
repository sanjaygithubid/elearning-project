
import { DataTypes, Model, Optional } from "sequelize";
import { sequelize } from "../config/database.js";

interface CategoryAttributes { id: number; name: string; slug: string; }
interface CategoryCreation extends Optional<CategoryAttributes, "id"> {}

export class Category extends Model<CategoryAttributes, CategoryCreation> implements CategoryAttributes {
  id!: number; name!: string; slug!: string;
}

Category.init(
  {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    name: { type: DataTypes.STRING(120), allowNull: false, unique: true },
    slug: { type: DataTypes.STRING(140), allowNull: false, unique: true }
  },
  { sequelize, modelName: "Category", tableName: "categories" }
);
