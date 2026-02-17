import { useState, useEffect } from "react";
import { Home } from "./pages/Home";
import { GamePage } from "./pages/GamePage";
import { AuthPage } from "./pages/AuthPage";
import { ProfilePage } from "./pages/ProfilePage";
import { AdminPage } from "./pages/AdminPage";
import type { User } from "./types";
import styles from "./App.module.css";

function App() {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [selectedGameId, setSelectedGameId] = useState<number | null>(null);
  const [showProfile, setShowProfile] = useState(false);
  const [showAdmin, setShowAdmin] = useState(false);

  useEffect(() => {
    const savedUser = localStorage.getItem("music_quiz_user");
    if (savedUser) setCurrentUser(JSON.parse(savedUser));
  }, []);
  const handleLogin = (user: User) => {
    setCurrentUser(user);
    localStorage.setItem("music_quiz_user", JSON.stringify(user));
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setSelectedGameId(null);
    setShowProfile(false);
    setShowAdmin(false);
    localStorage.removeItem("music_quiz_user");
  };
  if (!currentUser) {
    return <AuthPage onLoginSuccess={handleLogin} />;
  }
  if (showAdmin) {
    return <AdminPage />;
  }
  if (selectedGameId) {
    return (
      <GamePage
        gameId={selectedGameId}
        userId={currentUser.id}
        onBack={() => setSelectedGameId(null)}
      />
    );
  }
  if (showProfile) {
    return (
      <ProfilePage user={currentUser} onBack={() => setShowProfile(false)} />
    );
  }

  return (
    <>
      <div className={styles.nav}>
        <span onClick={() => setShowProfile(true)} className={styles.username}>
          Hi, {currentUser.username}!
        </span>

        <button
          onClick={() => setShowAdmin(true)}
          className={`${styles.button} ${styles.adminBtn}`}
        >
          ⚙️ Admin
        </button>

        <button
          onClick={handleLogout}
          className={`${styles.button} ${styles.logoutBtn}`}
        >
          Logout
        </button>
      </div>

      <Home onPlay={(id) => setSelectedGameId(id)} />
    </>
  );
}

export default App;
