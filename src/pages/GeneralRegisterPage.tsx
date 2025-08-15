import React, { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import "./GeneralRegisterPage.css";
import cameraIcon from "../assets/images/camera1.svg";

function GeneralRegisterPage() {
  const [selectedGender, setSelectedGender] = useState("남자");
  const [nickname, setNickname] = useState("");
  const [toastMessage, setToastMessage] = useState("");
  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [checking, setChecking] = useState(false);
  const [previewImage, setPreviewImage] = useState<string | null>(null);

  // 타입 안전한 file input ref
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // 카메라 클릭 시 파일 선택창 열기
  const handleImageClick = () => {
    fileInputRef.current?.click();
  };

  // 이미지 선택 시 미리보기
  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setPreviewImage(URL.createObjectURL(file));
    }
  };

  const handleCheckDuplicate = () => {
    if (true) {
      setToastMessage(
        "중복되는 닉네임이 존재해요.\n다른 닉네임을 입력해주세요."
      );
    } else {
      setToastMessage("사용 가능한 닉네임입니다.");
    }
  };

  const SendEmailCode = async () => {
    setLoading(true);
    try {
      const res = await fetch(
        "http://localhost:8000/api/auth/email/send-code/",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ email }), // email 값을 JSON으로 전송
        }
      );

      if (res.status === 400) {
        setToastMessage("잘못된 요청입니다. 이메일 주소를 확인해주세요.");
        return;
      }

      if (!res.ok) {
        setToastMessage("서버 오류가 발생했습니다. 잠시 후 다시 시도해주세요.");
        return;
      }

      setToastMessage("인증 번호가 발송 됐습니다.\n인증 번호를 입력해주세요.");
    } catch (error) {
      console.error("알 수 없는 오류", error);
      setToastMessage("오류가 발생했습니다.");
    } finally {
      setLoading(false);
    }
  };

  const VerifyEmailCode = async () => {
    try {
      const res = await fetch("http://localhost:8000/api/auth/email/verify/", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, code }),
      });

      if (res.status === 400) {
        setToastMessage("이메일과 인증 번호를 입력해주세요.");
        return;
      }

      if (!res.ok) {
        setToastMessage("서버 오류가 발생했습니다. 잠시 후 다시 시도해주세요.");
        return;
      }

      setToastMessage("인증이 완료됐습니다.");
      setChecking(true);
    } catch (error) {
      console.error("알 수 없는 오류", error);
      setToastMessage("오류가 발생했습니다.");
    }
  };

  useEffect(() => {
    if (toastMessage) {
      const timer = setTimeout(() => {
        setToastMessage("");
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [toastMessage]);

  return (
    <div className="general-register-container">
      <div className="avatar-section">
        <div className="avatar-circle" onClick={handleImageClick}>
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
      </div>

      <div className="inline-field underline">
        <input
          type="text"
          className="input-field"
          placeholder="닉네임"
          value={nickname}
          onChange={(e) => setNickname(e.target.value)}
        />
        <button
          type="button"
          className="inline-chip"
          onClick={handleCheckDuplicate}
        >
          중복확인
        </button>
        {toastMessage && <div className="toast-below">{toastMessage}</div>}
      </div>
      <input
        type="password"
        className="input-field underline"
        placeholder="비밀번호"
      />
      <div className="inline-field underline">
        <input
          type="email"
          className="input-field"
          placeholder="본인 확인용 이메일"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <button
          type="button"
          className="inline-chip"
          onClick={SendEmailCode}
          disabled={loading} // 로딩 중이면 버튼 클릭 불가
        >
          {loading ? "발송 중" : "인증 요청"}
        </button>
      </div>
      <div className="inline-field underline">
        <input
          type="text"
          className="input-field underline"
          placeholder="인증번호"
          value={code}
          onChange={(c) => setCode(c.target.value)}
        />
        <button
          type="button"
          className="inline-chip"
          onClick={VerifyEmailCode}
          disabled={checking}
        >
          {checking ? "인증 완료" : "인증 확인"}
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
