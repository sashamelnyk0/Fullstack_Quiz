import React, { useState, useEffect } from "react";
import { GameCard } from "../components/GameCard";
import type { Gamemode } from "../types";
import styles from "./Home.module.css";

interface HomeProps {
  onPlay: (id: number) => void;
}

export const Home: React.FC<HomeProps> = ({ onPlay }) => {
  const [games, setGames] = useState<Gamemode[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchGames = async () => {
      try {
        const res = await fetch("http://localhost:3000/api/gamemodes");
        const data = await res.json();
        setGames(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchGames();
  }, []);

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1 className={styles.title}>
          Music <span className={styles.highlight}>Quiz</span>
        </h1>
        <p className={styles.subtitle}>Choose a game mode:</p>
      </div>

      {loading ? (
        <p className={styles.loading}>Loading games...</p>
      ) : (
        <div className={styles.grid}>
          {games.map((game) => (
            <GameCard key={game.id} game={game} onPlay={onPlay} />
          ))}
        </div>
      )}
    </div>
  );
};
