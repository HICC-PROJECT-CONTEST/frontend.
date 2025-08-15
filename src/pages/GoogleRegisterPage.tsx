import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./GeneralRegisterPage.css";
import cameraIcon from "../assets/images/camera1.svg";

function GeneralRegisterPage() {
  const [selectedGender, setSelectedGender] = useState("남자");
  return (
    <div className="general-register-container">
      <div className="avatar-section">
        <div className="avatar-circle">
          <img src={cameraIcon} alt="Camera Icon" className="camera-icon" />
        </div>
      </div>

      <div className="inline-field underline">
        <input type="text" className="input-field" placeholder="닉네임" />
        <button type="button" className="inline-chip">
          중복확인
        </button>
      </div>

      <div className="gender-section">
        <button
          className={`gender-btn ${selectedGender === "남자" ? "active" : ""}`}
          onClick={() => setSelectedGender("남자")}
        >
          남자
        </button>
        <button
          className={`gender-btn ${selectedGender === "여자" ? "active" : ""}`}
          onClick={() => setSelectedGender("여자")}
        >
          여자
        </button>
      </div>

      <div className="size-section">
        <div className="size-input underline">
          <input type="number" placeholder="키" />
          <span>cm</span>
        </div>
        <div className="size-input underline">
          <input type="number" placeholder="몸무게" />
          <span>kg</span>
        </div>
      </div>

      <Link to="/register/complete" className="submit-button">
        회원가입 완료하기
      </Link>
    </div>
  );
}

export default GeneralRegisterPage;
