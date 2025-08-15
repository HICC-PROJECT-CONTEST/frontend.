import React, { useRef, useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "./RegisterClothesPage.css";
import cameraIcon from "../assets/images/camera2.svg";

const RegisterClothesPage: React.FC = () => {
  const [previewImage, setPreviewImage] = useState<string | null>(null);
  const [file, setFile] = useState<File | null>(null); // 실제 업로드할 파일
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const openFilePicker = () => {
    fileInputRef.current?.click();
  };

  const onFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.files?.[0];
    if (!selected) return;
    setFile(selected); // 서버 전송용 파일 저장
    const url = URL.createObjectURL(selected);
    setPreviewImage((prev) => {
      if (prev) URL.revokeObjectURL(prev);
      return url;
    });
  };

  useEffect(() => {
    return () => {
      if (previewImage) URL.revokeObjectURL(previewImage);
    };
  }, [previewImage]);

  const onKeyDownUpload = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      openFilePicker();
    }
  };

  /** 서버 업로드 요청 */
  const handleUpload = async () => {
    if (!file) {
      alert("이미지를 선택해주세요.");
      return;
    }

    const formData = new FormData();
    formData.append("image", file); // API에서 ClothingImageSerializer.image로 받음
    // name 같은 부가 필드도 필요하면 formData.append("name", "옷 이름");

    try {
      const res = await fetch("http://localhost:8000/api/closet/from-image/", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${localStorage.getItem("access")}`, // JWT 토큰
          // Content-Type 생략해야 multipart 정상 작동
        },
        body: formData,
      });

      if (!res.ok) {
        const errText = await res.text();
        throw new Error(errText);
      }

      const data = await res.json();
      console.log("등록 성공:", data);
      alert("옷 등록이 완료되었습니다!");
    } catch (err) {
      console.error("업로드 실패", err);
      alert("옷 등록 실패");
    }
  };

  return (
    <div className="register-clothes-container">
      <h1 className="register-clothes-title">내 옷장 등록하기</h1>

      <div
        className={`upload-section ${previewImage ? "has-image" : ""}`}
        onClick={openFilePicker}
        role="button"
        tabIndex={0}
        onKeyDown={onKeyDownUpload}
        aria-label="사진 업로드"
      >
        {previewImage ? (
          <img src={previewImage} alt="미리보기" className="upload-preview" />
        ) : (
          <>
            <div className="upload-icon">
              <img src={cameraIcon} alt="Camera Icon" className="camera-icon" />
            </div>
            <p className="upload-text">사진 업로드</p>
          </>
        )}
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          style={{ display: "none" }}
          onChange={onFileChange}
        />
      </div>
      <button onClick={handleUpload} className="submit-register-button">
        내 옷장 등록 완료하기
      </button>
    </div>
  );
};

export default RegisterClothesPage;
