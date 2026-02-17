import React, { useState, useEffect } from "react";
import type { Question } from "../types";
import styles from "./GamePage.module.css";

interface GamePageProps {
  gameId: number;
  userId: number;
  onBack: () => void;
}

export const GamePage: React.FC<GamePageProps> = ({
  gameId,
  userId,
  onBack,
}) => {
  const [questions, setQuestions] = useState<Question[]>([]);
  const [loading, setLoading] = useState(true);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedOptionId, setSelectedOptionId] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [isFinished, setIsFinished] = useState(false);

  useEffect(() => {
    const fetchQuestions = async () => {
      try {
        const res = await fetch(`http://localhost:3000/api/game/${gameId}`);
        const data = await res.json();
        setQuestions(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchQuestions();
  }, [gameId]);

  useEffect(() => {
    if (isFinished) {
      fetch("http://localhost:3000/api/score", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId, gamemodeId: gameId, score }),
      }).catch(console.error);
    }
  }, [isFinished, userId, gameId, score]);

  const handleOptionClick = (optionId: number) => {
    if (isAnswered) return;

    setSelectedOptionId(optionId);
    setIsAnswered(true);

    if (optionId === questions[currentIndex].correctAnsw) {
      setScore(score + 1);
    }
  };

  const handleNext = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex((prev) => prev + 1);
      setIsAnswered(false);
      setSelectedOptionId(null);
    } else {
      setIsFinished(true);
    }
  };

  const getOptionStyle = (optionId: number) => {
    if (!isAnswered) return "";
    const correctId = questions[currentIndex].correctAnsw;
    if (optionId === correctId) return styles.correct;
    if (optionId === selectedOptionId) return styles.wrong;
    return "";
  };
  if (loading)
    return <div className={styles.container}>Loading questions...</div>;

  if (!questions.length) {
    return (
      <div className={styles.container}>
        <p>No questions found.</p>
        <button onClick={onBack} className={styles.nextButton}>
          Back to Menu
        </button>
      </div>
    );
  }

  if (isFinished) {
    return (
      <div className={styles.container}>
        <h2 className={styles.gameOverTitle}>Game Over!</h2>
        <p className={styles.finalScoreText}>
          Score: <span className={styles.scoreHighlight}>{score}</span> /{" "}
          {questions.length}
        </p>
        <button className={styles.nextButton} onClick={onBack}>
          Back to Menu
        </button>
      </div>
    );
  }

  const question = questions[currentIndex];

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <button onClick={onBack} className={styles.backButton}>
          ← Exit
        </button>
        <span>
          Question {currentIndex + 1}/{questions.length}
        </span>
        <span>
          Score: <span className={styles.scoreHighlight}>{score}</span>
        </span>
      </div>
      <div className={styles.playerSection}>
        <div className={styles.visualizer}>🎵</div>
        <audio
          controls
          autoPlay
          key={question.audioUrl}
          className={styles.audioControl}
        >
          <source src={question.audioUrl} type="audio/mpeg" />
        </audio>
      </div>
      <div className={styles.optionsGrid}>
        {question.options.map((opt) => (
          <button
            key={opt.id}
            className={`${styles.optionButton} ${getOptionStyle(opt.id)}`}
            onClick={() => handleOptionClick(opt.id)}
            disabled={isAnswered}
          >
            {opt.imageUrl && (
              <img src={opt.imageUrl} alt="" className={styles.optionImage} />
            )}
            {opt.title}
          </button>
        ))}
      </div>
      {isAnswered && (
        <button className={styles.nextButton} onClick={handleNext}>
          {currentIndex === questions.length - 1
            ? "Finish Game"
            : "Next Question"}
        </button>
      )}
    </div>
  );
};
