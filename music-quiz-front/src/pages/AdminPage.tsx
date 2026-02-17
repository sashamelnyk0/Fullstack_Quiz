import React, { useState, useEffect } from "react";
import styles from "./AdminPage.module.css";

interface AdminQuestion {
  id: number;
  audioUrl: string;
  gamemode: { name: string };
}

interface Gamemode {
  id: number;
  name: string;
}

export const AdminPage: React.FC = () => {
  const [questions, setQuestions] = useState<AdminQuestion[]>([]);
  const [gamemodes, setGamemodes] = useState<Gamemode[]>([]);

  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);

  const [newAudio, setNewAudio] = useState("");
  const [selectedGameId, setSelectedGameId] = useState<number | string>("");
  const [correctIndex, setCorrectIndex] = useState(0);
  const [options, setOptions] = useState([
    { title: "", imageUrl: "" },
    { title: "", imageUrl: "" },
    { title: "", imageUrl: "" },
    { title: "", imageUrl: "" },
  ]);

  const fetchQuestions = async (pageNumber: number) => {
    setLoading(true);
    try {
      const res = await fetch(
        `http://localhost:3000/api/admin/questions?page=${pageNumber}`
      );
      const data = await res.json();
      setQuestions(data.data);
      setTotalPages(data.totalPages);
      setPage(data.page);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const fetchGamemodes = async () => {
    try {
      const res = await fetch("http://localhost:3000/api/gamemodes");
      const data = await res.json();
      setGamemodes(data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchQuestions(1);
    fetchGamemodes();
  }, []);

  const handleDelete = async (id: number) => {
    if (!window.confirm("Delete this question?")) return;
    try {
      await fetch(`http://localhost:3000/api/admin/question/${id}`, {
        method: "DELETE",
      });
      fetchQuestions(page);
    } catch (err) {
      alert("Error deleting");
    }
  };

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedGameId) return alert("Select a game mode");

    const body = {
      audioUrl: newAudio,
      gamemodeId: Number(selectedGameId),
      options,
      correctOptionIndex: correctIndex,
    };

    try {
      const res = await fetch("http://localhost:3000/api/admin/question", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      if (res.ok) {
        alert("Created!");
        setNewAudio("");
        setOptions(options.map(() => ({ title: "", imageUrl: "" })));
        fetchQuestions(1);
      } else {
        alert("Error creating");
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleOptionChange = (index: number, val: string) => {
    const newOpts = [...options];
    newOpts[index].title = val;
    setOptions(newOpts);
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1 className={styles.title}>Admin Panel</h1>
        <a href="/" className={styles.backLink}>
          ← Back to Home
        </a>
      </div>

      <div className={styles.formCard}>
        <h3>Add New Question</h3>
        <form onSubmit={handleCreate}>
          <select
            className={styles.input}
            value={selectedGameId}
            onChange={(e) => setSelectedGameId(e.target.value)}
            required
          >
            <option value="">-- Select Game Mode --</option>
            {gamemodes.map((g) => (
              <option key={g.id} value={g.id}>
                {g.name}
              </option>
            ))}
          </select>

          <input
            className={styles.input}
            placeholder="Audio URL (e.g., https://example.com/song.mp3)"
            value={newAudio}
            onChange={(e) => setNewAudio(e.target.value)}
            required
          />

          <div className={styles.optionsGrid}>
            {options.map((opt, idx) => (
              <div key={idx} className={styles.optionCard}>
                <input
                  className={styles.input}
                  placeholder={`Answer Option ${idx + 1}`}
                  value={opt.title}
                  onChange={(e) => handleOptionChange(idx, e.target.value)}
                  required
                />
                <label className={styles.radioLabel}>
                  <input
                    type="radio"
                    name="correct"
                    checked={correctIndex === idx}
                    onChange={() => setCorrectIndex(idx)}
                  />
                  Correct Answer
                </label>
              </div>
            ))}
          </div>

          <button type="submit" className={styles.createBtn}>
            + Create Question
          </button>
        </form>
      </div>

      <h3>All Questions</h3>
      {loading ? (
        <p>Loading...</p>
      ) : (
        <>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>ID</th>
                <th>Game</th>
                <th>Audio URL</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {questions.map((q) => (
                <tr key={q.id}>
                  <td>{q.id}</td>
                  <td>{q.gamemode?.name}</td>
                  <td className={styles.audioCell}>{q.audioUrl}</td>
                  <td>
                    <button
                      className={styles.deleteBtn}
                      onClick={() => handleDelete(q.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className={styles.pagination}>
            <button
              className={styles.pageBtn}
              disabled={page <= 1}
              onClick={() => fetchQuestions(page - 1)}
            >
              Prev
            </button>
            <span>
              {page} / {totalPages}
            </span>
            <button
              className={styles.pageBtn}
              disabled={page >= totalPages}
              onClick={() => fetchQuestions(page + 1)}
            >
              Next
            </button>
          </div>
        </>
      )}
    </div>
  );
};
