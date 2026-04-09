import { useState } from "react";
import LoginPage from "./pages/LoginPage";
import StudentsPage from "./pages/StudentsPage";
import { Toaster } from "react-hot-toast";

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(!!localStorage.getItem("token"));

  const handleLogout = () => {
    localStorage.removeItem("token");
    setIsLoggedIn(false);
  };

  return (
    <>
      <Toaster position="top-right" reverseOrder={false} />

      {isLoggedIn ? (
        <StudentsPage onLogout={handleLogout} />
      ) : (
        <LoginPage onLogin={() => setIsLoggedIn(true)} />
      )}
    </>
  );
}
