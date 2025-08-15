import React from "react";
import { Link } from "react-router-dom";
import "./RegisterCompletePage.css";
import loginLogo from "../assets/images/login_logo.svg";

function RegisterCompletePage() {
  return (
    <div className="signup-complete">
      <div className="login-logo">
        <img src={loginLogo} alt="Login Logo" />
      </div>
      <p className="welcome-text">
        회원이 되신 것을
        <br />
        환영합니다
      </p>

      <div className="action-buttons">
        <Link to="/" className="pill-button">
          메인 페이지로 돌아가기
        </Link>
        <Link to="/login" className="pill-button">
          로그인하러 가기
        </Link>
      </div>
    </div>
  );
}

export default RegisterCompletePage;
