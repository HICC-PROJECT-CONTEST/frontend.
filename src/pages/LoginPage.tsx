import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./LoginPage.css";
import loginLogo from "../assets/images/login_logo.svg";

interface LoginPageProps {
  setIsLoggedIn: React.Dispatch<React.SetStateAction<boolean>>;
}

function LoginPage({ setIsLoggedIn }: LoginPageProps) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    try {
      const res = await fetch("http://localhost:8000/api/auth/login/", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          user_id: username,
          password: password,
        }),
      });

      if (!res.ok) {
        alert("로그인에 실패했습니다.");
        return;
      }

      const data = await res.json();
      // 토큰 저장
      localStorage.setItem("access", data.access);
      localStorage.setItem("refresh", data.refresh);
      setIsLoggedIn(true);
      navigate("/");
    } catch (error) {
      console.error("로그인 오류:", error);
      alert("오류가 발생했습니다.");
    }
  };

  return (
    <div className="login-container">
      <div className="login-logo">
        <img src={loginLogo} alt="Login Logo" />
      </div>
      <form className="login-form" onSubmit={handleLogin}>
        <input
          type="text"
          placeholder="아이디"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
        <input
          type="password"
          placeholder="비밀번호"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <div className="auto-login">
          <input type="checkbox" id="auto-login" />
          <label htmlFor="auto-login">자동 로그인</label>
        </div>
        <button type="submit" className="login-button">
          로그인
        </button>
      </form>
      <div className="find-credentials">
        <span>아이디 찾기</span> | <span>비밀번호 찾기</span>
      </div>
      <button className="google-start-button">구글로 시작하기</button>

      <div className="signup-section">
        <h2>AICODI의 회원이 아니신가요?</h2>
        <p>지금 회원가입하고, 유저들과 소통하세요!</p>
        <Link to="/register" className="signup-button">
          일반 회원가입
        </Link>
        <Link to="/register/google" className="google-signup-button">
          구글로 회원가입
        </Link>
      </div>
    </div>
  );
}

export default LoginPage;
