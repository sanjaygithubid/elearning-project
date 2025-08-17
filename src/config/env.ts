
import { z } from "zod";
import dotenv from "dotenv";
dotenv.config();

const envSchema = z.object({
  PORT: z.string().default("4000"),
  NODE_ENV: z.enum(["development", "test", "production"]).default("development"),
  DB_HOST: z.string("localhost"),
  DB_PORT: z.string().default("3306"),
  DB_USER: z.string("root"),
  DB_PASSWORD: z.string("Sanjay@12345"),
  DB_NAME: z.string("E_LEARNING_PLATFORM"),
  JWT_SECRET: z.string().min(20, "JWT_SECRET should be strong"),
  JWT_EXPIRES_IN: z.string().default("1d"),
  BCRYPT_SALT_ROUNDS: z.string().default("10")
});

export const env = envSchema.parse(process.env);
