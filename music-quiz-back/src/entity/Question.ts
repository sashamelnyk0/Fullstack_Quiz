import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  OneToMany,
} from "typeorm";
import { Gamemode } from "./Gamemode";
import { QuestionOption } from "./QuestionOption";

@Entity()
export class Question {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: "text" })
  audioUrl: string;

  @Column()
  correctAnsw: number;

  @ManyToOne(() => Gamemode, (gamemode) => gamemode.questions)
  gamemode: Gamemode;

  @OneToMany(() => QuestionOption, (option) => option.question)
  options: QuestionOption[];
}
