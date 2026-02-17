import "reflect-metadata";
import { DataSource } from "typeorm";
import { User } from "./entity/User";
import { Gamemode } from "./entity/Gamemode";
import { Question } from "./entity/Question";
import { QuestionOption } from "./entity/QuestionOption";
import { BestScores } from "./entity/BestScores";
import * as dotenv from "dotenv";

dotenv.config();

export const AppDataSource = new DataSource({
  type: "postgres",
  host: process.env.DB_HOST || "localhost",
  port: 5432,
  username: process.env.DB_USER || "postgres",
  password: process.env.DB_PASSWORD || "root",
  database: process.env.DB_NAME || "music_quiz_db",
  synchronize: true,
  logging: false,
  entities: [User, Gamemode, Question, QuestionOption, BestScores],
  subscribers: [],
  migrations: [],
});
