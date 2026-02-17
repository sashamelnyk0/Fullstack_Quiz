import React, { useState } from "react";
import type { Gamemode } from "../types";
import styles from "./GameCard.module.css";

interface GameCardProps {
  game: Gamemode;
  onPlay: (id: number) => void;
}

interface ScoreRecord {
  userId: number;
  best_result: number;
  user: { username: string };
}

export const GameCard: React.FC<GameCardProps> = ({ game, onPlay }) => {
  const [showLeaderboard, setShowLeaderboard] = useState(false);
  const [scores, setScores] = useState<ScoreRecord[]>([]);

  const handleToggleLeaderboard = async (e: React.MouseEvent) => {
    e.stopPropagation();

    if (!showLeaderboard) {
      try {
        const res = await fetch(`http://localhost:3000/api/scores/${game.id}`);
        const data = await res.json();
        setScores(data);
      } catch (err) {
        console.error(err);
      }
    }
    setShowLeaderboard(!showLeaderboard);
  };

  const getDifficultyClass = (diff: number) => {
    if (diff <= 2) return styles.easy;
    if (diff <= 4) return styles.medium;
    return styles.hard;
  };

  return (
    <div
      className={styles.card}
      onClick={() => !showLeaderboard && onPlay(game.id)}
    >
      <div className={styles.topSection}>
        {!showLeaderboard ? (
          <img src={game.photo} alt={game.name} className={styles.image} />
        ) : (
          <div className={styles.leaderboard}>
            <h4>Top Players</h4>
            {scores.length === 0 ? (
              <p>No scores yet...</p>
            ) : (
              <ul>
                {scores.map((s, idx) => (
                  <li key={idx}>
                    <span>
                      {idx + 1}. {s.user.username}
                    </span>
                    <span className={styles.scoreValue}>{s.best_result}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
      </div>
      <div className={styles.content}>
        <h3 className={styles.title}>{game.name}</h3>

        <div className={styles.footer}>
          <span
            className={`${styles.difficulty} ${getDifficultyClass(
              game.difficulty
            )}`}
          >
            Difficulty: {game.difficulty}/5
          </span>

          <div className={styles.actions}>
            <button
              className={`${styles.button} ${styles.trophyBtn}`}
              onClick={handleToggleLeaderboard}
            >
              {showLeaderboard ? "X" : "🏆"}
            </button>
            <button className={`${styles.button} ${styles.playBtn}`}>
              Play
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
