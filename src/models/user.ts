
import { DataTypes, Model, Optional } from "sequelize";
import { sequelize } from "../config/database.js";
import bcrypt from "bcrypt";
import { env } from "../config/env.js";

export type UserRole = "student" | "instructor" | "admin";

interface UserAttributes {
  id: number;
  name: string;
  email: string;
  password: string;
  role: UserRole;
  createdAt?: Date;
  updatedAt?: Date;
}

interface UserCreationAttributes extends Optional<UserAttributes, "id" | "role"> {}

export class User extends Model<UserAttributes, UserCreationAttributes> implements UserAttributes {
  public id!: number;
  public name!: string;
  public email!: string;
  public password!: string;
  public role!: UserRole;
  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;

  public async comparePassword(candidate: string) {
    return bcrypt.compare(candidate, this.password);
  }
}

User.init(
  {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    name: { type: DataTypes.STRING(120), allowNull: false },
    email: { type: DataTypes.STRING(180), allowNull: false, unique: true, validate: { isEmail: true } },
    password: { type: DataTypes.STRING(120), allowNull: false },
    role: { type: DataTypes.ENUM("student", "instructor", "admin"), allowNull: false, defaultValue: "student" }
  },
  { sequelize, modelName: "User", tableName: "users" }
);

User.beforeCreate(async (user) => {
  const saltRounds = Number(env.BCRYPT_SALT_ROUNDS);
  user.password = await bcrypt.hash(user.password, saltRounds);
});

User.beforeUpdate(async (user) => {
  if (user.changed("password")) {
    const saltRounds = Number(env.BCRYPT_SALT_ROUNDS);
    user.password = await bcrypt.hash(user.password, saltRounds);
  }
});
