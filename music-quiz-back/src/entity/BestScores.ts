import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
} from "typeorm";
import { User } from "./User";
import { Gamemode } from "./Gamemode";

@Entity()
export class BestScores {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  userId: number;

  @Column()
  gamemodeId: number;

  @Column("float")
  best_result: number;

  @Column()
  time: Date;

  @ManyToOne(() => User, (user) => user.id)
  @JoinColumn({ name: "userId" })
  user: User;

  @ManyToOne(() => Gamemode, (gamemode) => gamemode.id)
  @JoinColumn({ name: "gamemodeId" })
  gamemode: Gamemode;
}
