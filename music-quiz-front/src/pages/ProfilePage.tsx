import React, { useEffect, useState } from "react";
import type { User } from "../types";
import styles from "./ProfilePage.module.css";

interface ProfilePageProps {
  user: User;
  onBack: () => void;
}

interface HistoryItem {
  id: number;
  best_result: number;
  time: string;
  gamemode: { name: string };
}

export const ProfilePage: React.FC<ProfilePageProps> = ({ user, onBack }) => {
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [loading, setLoading] = useState(true);

  const avatarUrl = "./no.webp";

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const res = await fetch(
          `http://localhost:3000/api/user/${user.id}/history`
        );
        const data = await res.json();
        setHistory(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchHistory();
  }, [user.id]);

  return (
    <div className={styles.container}>
      <button onClick={onBack} className={styles.backButton}>
        ← Back to Menu
      </button>

      <div className={styles.profileHeader}>
        <img src={avatarUrl} alt="Avatar" className={styles.avatar} />
        <div className={styles.userInfo}>
          <h2>{user.username}</h2>
          <p>{user.email}</p>
          <p className={styles.userId}>User ID: #{user.id}</p>
        </div>
      </div>

      <div className={styles.historySection}>
        <h3 className={styles.historyTitle}>Recent Games History</h3>

        {loading ? (
          <p className={styles.loadingText}>Loading history...</p>
        ) : history.length === 0 ? (
          <p className={styles.emptyText}>
            No games played yet. Go play some music!
          </p>
        ) : (
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Date</th>
                <th>Game Mode</th>
                <th>Score</th>
              </tr>
            </thead>
            <tbody>
              {history.map((item) => (
                <tr key={item.id}>
                  <td>{new Date(item.time).toLocaleString()}</td>
                  <td>{item.gamemode?.name || "Unknown Game"}</td>
                  <td className={styles.score}>{item.best_result}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};
