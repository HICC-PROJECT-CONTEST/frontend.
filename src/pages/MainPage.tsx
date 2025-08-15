import React from "react";
import { Link } from "react-router-dom";
import "./MainPage.css";
import mainPageImg from "../assets/images/main_page.svg";

function MainPage() {
  const checkToken = () => {
    try {
      console.log("저장된 access:", localStorage.getItem("access"));
    } catch {}
  };

  return (
    <main className="app-main">
      <div className="recommendation-section">
        <h1>옷 고르기가 어렵다면?</h1>
        <p>여러분의 옷장을 바탕으로 AI가 상황별 맞춤 스타일을 추천해드려요.</p>
        <Link to="/recommend" className="recommendation-button">
          AI에게 옷 추천 요청하기
        </Link>
        <div className="main-page-img">
          <img src={mainPageImg} alt="Main Img" className="main-page-img" />
        </div>
      </div>
    </main>
  );
}

export default MainPage;
