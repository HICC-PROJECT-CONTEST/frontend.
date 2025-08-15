import React from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import "./RecommendResultPage.css";

function RecommendResultPage() {
  const location = useLocation();
  const navigate = useNavigate();

  // RecommendPage에서 전달한 state
  const result = location.state?.result;
  const recommendations = result?.recommendations || [];
  const summary = result?.summary || "";

  // API 응답이 없으면 /recommend로 리다이렉트
  React.useEffect(() => {
    if (!result) {
      navigate("/recommend");
    }
  }, [result, navigate]);

  return (
    <div className="result-container">
      <h1 className="result-title">옷 추천 완료!</h1>
      <p className="result-subtitle">
        입력하신 정보를 기반으로
        <br />
        AI가 코디를 추천했어요
      </p>

      {/* 추천 아이템 카드 */}
      <div className="cody-card">
        <div className="cody-images">
          {recommendations.map((rec: any, idx: number) => (
            <img
              key={idx}
              src={rec.clothing.image?.image_url || "/default-clothing.png"}
              alt={`${rec.clothing.main_category} ${rec.clothing.sub_category}`}
            />
          ))}
        </div>
      </div>

      {summary && (
        <div className="recommend-summary">
          <p>{summary}</p>
        </div>
      )}

      {/* 다시 추천 요청 */}
      <div className="retry-section">
        <p className="retry-text">
          마음에 들지 않거나
          <br />더 많은 코디 추천을 원하시나요?
        </p>
        <Link to="/recommend" className="retry-button">
          AI에게 옷 추천 다시 요청하기
        </Link>
      </div>
    </div>
  );
}

export default RecommendResultPage;
