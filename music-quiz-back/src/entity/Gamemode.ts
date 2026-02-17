import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from "typeorm";
import { Question } from "./Question";
import { BestScores } from "./BestScores";

@Entity()
export class Gamemode {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 20 })
  name: string;

  @Column({ type: "text", nullable: true })
  photo: string;

  @Column("decimal", { precision: 5, scale: 1 })
  difficulty: number;

  @OneToMany(() => Question, (question) => question.gamemode)
  questions: Question[];

  @OneToMany(() => BestScores, (score) => score.gamemode)
  scores: BestScores[];
}
