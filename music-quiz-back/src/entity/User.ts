import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from "typeorm";
import { BestScores } from "./BestScores";

@Entity()
export class User {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 20 })
  username: string;

  @Column({ length: 20 })
  email: string;

  @Column({ length: 20 })
  password: string;

  @Column({ type: "date", nullable: true })
  profileA: Date;

  @OneToMany(() => BestScores, (score) => score.user)
  scores: BestScores[];
}
