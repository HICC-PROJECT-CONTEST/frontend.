import React, { useCallback, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./RecommendPage.css";

type UserProfile = {
  gender: "M" | "F" | string;
  height_cm: number;
  weight_kg: number;
};

const API_BASE = "http://localhost:8000";

function RecommendPage() {
  const navigate = useNavigate();

  // 폼 상태
  const [schedule, setSchedule] = useState("");
  const [preferredStyle, setPreferredStyle] = useState("");
  const [otherRequests, setOtherRequests] = useState("");

  // 유저 프로필 상태
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);

  // UI 상태
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // 태그 프리셋
  const scheduleTags = ["데이트", "여행", "산책", "액티비티"];
  const styleTags = ["캐주얼", "스트릿", "데일리", "빈티지"];

  // access 토큰으로 프로필 가져오기
  const fetchUserProfile = useCallback(async (): Promise<void> => {
    const token = localStorage.getItem("access");
    if (!token) {
      setError("로그인이 필요합니다. 토큰이 없습니다.");
      return;
    }
    try {
      setError(null);
      const res = await fetch(`${API_BASE}/api/auth/me/`, {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!res.ok) {
        const text = await res.text();
        throw new Error(`프로필 조회 실패 (${res.status}): ${text}`);
      }

      const data = (await res.json()) as Partial<UserProfile>;
      if (
        data == null ||
        data.gender == null ||
        data.height_cm == null ||
        data.weight_kg == null
      ) {
        console.log(data.gender);
        console.log(data.height_cm);
        console.log(data.weight_kg);
        throw new Error("프로필에 gender/height/weight 값이 없습니다.");
      }

      setUserProfile({
        gender: data.gender,
        height_cm: Number(data.height_cm),
        weight_kg: Number(data.weight_kg),
      });
    } catch (e: any) {
      setError(e.message ?? "프로필 조회 중 오류가 발생했습니다.");
    }
  }, []);

  useEffect(() => {
    // 페이지 진입 시 1회 프로필 로드
    fetchUserProfile();
  }, [fetchUserProfile]);

  const handleSubmit = async () => {
    if (!userProfile) {
      setError("유저 프로필을 불러오지 못했습니다.");
      return;
    }
    if (!schedule.trim()) {
      setError("오늘 일정을 입력해주세요.");
      return;
    }
    if (!preferredStyle.trim()) {
      setError("원하는 스타일을 입력해주세요.");
      return;
    }

    const token = localStorage.getItem("access");
    if (!token) {
      setError("로그인이 필요합니다. 토큰이 없습니다.");
      return;
    }

    const payload = {
      // nx, ny는 현재 무시한다고 하셨지만, 백엔드 스키마에 있을 수 있어 기본값 포함
      nx: 60,
      ny: 127,
      gender: userProfile.gender,
      height: userProfile.height_cm,
      weight: userProfile.weight_kg,
      preferred_style: preferredStyle,
      schedule: schedule,
      other_requests: otherRequests || "",
    };

    try {
      setSubmitting(true);
      setError(null);

      const res = await fetch(`${API_BASE}/api/closet/recommend/`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const text = await res.text();
        throw new Error(`추천 요청 실패 (${res.status}): ${text}`);
      }

      const result = await res.json();

      // 결과 페이지로 이동 (state로 결과 전달)
      navigate("/recommend/result", { state: { result, payload } });
    } catch (e: any) {
      setError(e.message ?? "추천 요청 중 오류가 발생했습니다.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="recommend-container">
      <h1 className="recommend-title">AI 옷 추천</h1>

      {/* 오류 메시지 */}
      {error && <div className="error-banner">{error}</div>}

      <div className="form-group">
        <label>오늘 일정은 무엇인가요?</label>
        <input
          type="text"
          placeholder="일정을 입력해주세요 (예: 데이트)"
          value={schedule}
          onChange={(e) => setSchedule(e.target.value)}
        />
        <div className="tags">
          {scheduleTags.map((t) => (
            <button
              key={t}
              type="button"
              className={`tag ${schedule === t ? "tag--active" : ""}`}
              onClick={() => setSchedule(t)}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      <div className="form-group">
        <label>어떤 스타일을 원하시나요?</label>
        <input
          type="text"
          placeholder="원하는 스타일을 입력해주세요 (예: 캐주얼)"
          value={preferredStyle}
          onChange={(e) => setPreferredStyle(e.target.value)}
        />
        <div className="tags">
          {styleTags.map((t) => (
            <button
              key={t}
              type="button"
              className={`tag ${preferredStyle === t ? "tag--active" : ""}`}
              onClick={() => setPreferredStyle(t)}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      <div className="form-group">
        <label>AI가 추가로 고려할 부분이 있다면 입력해주세요</label>
        <input
          type="text"
          placeholder="추가 요청사항을 입력해주세요"
          value={otherRequests}
          onChange={(e) => setOtherRequests(e.target.value)}
        />
      </div>

      <button
        type="button"
        className="submit-button"
        onClick={handleSubmit}
        disabled={submitting}
      >
        {submitting ? "요청 중..." : "AI에게 옷 추천 요청하기"}
      </button>
    </div>
  );
}

export default RecommendPage;
