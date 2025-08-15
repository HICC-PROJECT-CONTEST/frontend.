import React, { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import "./MyPage.css";
import cameraIcon from "../assets/images/camera1.svg";

interface MyPageProps {
  setIsLoggedIn: React.Dispatch<React.SetStateAction<boolean>>;
}

function MyPage({ setIsLoggedIn }: MyPageProps) {
  const [previewImage, setPreviewImage] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const navigate = useNavigate();

  const handleImageClick = () => {
    fileInputRef.current?.click();
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setPreviewImage(URL.createObjectURL(file));
    }
  };

  const handleLogout = async () => {
    const refresh = localStorage.getItem("refresh");

    try {
      const access = localStorage.getItem("access");
      if (!access) {
        console.error("Access token 없음");
        return;
      }
      await fetch("http://localhost:8000/api/auth/logout/", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${access}`,
        },
        body: JSON.stringify({ refresh }),
      });
    } catch (err) {
      console.error("로그아웃 API 호출 실패:", err);
    } finally {
      localStorage.removeItem("access");
      localStorage.removeItem("refresh");
      setIsLoggedIn(false);
      navigate("/");
    }
  };

  return (
    <div className="mypage-container">
      <h1 className="mypage-nickname">오리너구리</h1>

      <div className="mypage-avatar" onClick={handleImageClick}>
        {previewImage ? (
          <img src={previewImage} alt="Profile" className="avatar-image" />
        ) : (
          <img src={cameraIcon} alt="Camera Icon" className="camera-icon" />
        )}
      </div>
      <input
        type="file"
        accept="image/*"
        style={{ display: "none" }}
        ref={fileInputRef}
        onChange={handleImageChange}
      />

      <div className="mypage-section">
        <h2>개인 정보</h2>
        <p className="disabled-item">아이디</p>
        <p className="disabled-item">비밀번호 변경</p>
        <p className="disabled-item">체형 수정</p>
      </div>

      <div className="mypage-section">
        <h2>내 활동</h2>
        <p className="disabled-item">좋아요 누른 글</p>
        <p className="disabled-item">내가 쓴 글</p>
        <p className="logout-item" onClick={handleLogout}>
          로그아웃
        </p>
      </div>
    </div>
  );
}

export default MyPage;
