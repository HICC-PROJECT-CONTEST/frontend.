import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import "./App.css";
import MainPage from "./pages/MainPage";
import LoginPage from "./pages/LoginPage";
import MyPage from "./pages/MyPage";
import RecommendPage from "./pages/RecommendPage";
import RecommendResultPage from "./pages/RecommendResultPage";
import MyWardrobePage from "./pages/MyWardrobePage";
import RegisterClothesPage from "./pages/RegisterClothesPage";
import GeneralRegisterPage from "./pages/GeneralRegisterPage";
import GoogleRegisterPage from "./pages/GoogleRegisterPage";
import RegisterCompletePage from "./pages/RegisterCompletePage";
import headerLogo from "./assets/images/header_logo.svg";
import ProtectedRoute from "./ProtectedRoute";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(
    () => !!localStorage.getItem("access")
  );

  useEffect(() => {
    const handleStorage = (e: StorageEvent) => {
      if (e.key === "access") {
        setIsLoggedIn(!!e.newValue);
      }
    };
    window.addEventListener("storage", handleStorage);
    return () => window.removeEventListener("storage", handleStorage);
  }, []);

  return (
    <Router>
      <div className="mobile-container">
        <header className="app-header">
          <Link to="/" className="logo">
            <img src={headerLogo} alt="Header Logo" />
          </Link>
          <nav className="navigation">
            <Link to="#community">커뮤니티</Link>
            <Link to="/recommend">옷 추천</Link>
            <Link to="/wardrobe">내 옷장</Link>
            {isLoggedIn ? (
              <Link to="/mypage">마이페이지</Link>
            ) : (
              <Link to="/login">로그인</Link>
            )}
          </nav>
        </header>

        <Routes>
          <Route path="/" element={<MainPage />} />

          {/* 로그인/회원가입 페이지 */}
          <Route
            path="/login"
            element={<LoginPage setIsLoggedIn={setIsLoggedIn} />}
          />
          <Route path="/register" element={<GeneralRegisterPage />} />
          <Route path="/register/google" element={<GoogleRegisterPage />} />
          <Route path="/register/complete" element={<RegisterCompletePage />} />

          {/* 보호 라우트 */}
          <Route
            path="/mypage"
            element={
              <ProtectedRoute>
                <MyPage setIsLoggedIn={setIsLoggedIn} />
              </ProtectedRoute>
            }
          />
          <Route
            path="/recommend"
            element={
              <ProtectedRoute>
                <RecommendPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/recommend/result"
            element={
              <ProtectedRoute>
                <RecommendResultPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/wardrobe"
            element={
              <ProtectedRoute>
                <MyWardrobePage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/wardrobe/register"
            element={
              <ProtectedRoute>
                <RegisterClothesPage />
              </ProtectedRoute>
            }
          />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
