import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from "typeorm";
import { Question } from "./Question";

@Entity()
export class QuestionOption {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 20 })
  title: string;

  @Column({ type: "text", nullable: true })
  imageUrl: string;

  @ManyToOne(() => Question, (question) => question.options)
  question: Question;
}
