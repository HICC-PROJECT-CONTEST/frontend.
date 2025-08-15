import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./MyWardrobePage.css";

type ImageType = {
  image_url?: string | null;
  width?: number;
  height?: number;
  id?: string;
};

type ClothingType = {
  id: number;
  name: string;
  main_category: string;
  sub_category?: string;
  image?: ImageType | null;
};

type PaginatedResponse<T> = {
  count: number;
  next: string | null;
  previous: string | null;
  results: T[];
};

const MyWardrobePage: React.FC = () => {
  const [clothes, setClothes] = useState<ClothingType[]>([]);
  const [error, setError] = useState<string | null>(null);

  const isNonEmpty = (v?: string | null) =>
    typeof v === "string" && v.trim().length > 0;

  useEffect(() => {
    const token = localStorage.getItem("access");

    fetch("http://localhost:8000/api/closet/clothing/", {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then(async (res) => {
        if (!res.ok) {
          const txt = await res.text();
          throw new Error(`옷장 조회 실패(${res.status}): ${txt}`);
        }
        return res.json();
      })
      .then((data: PaginatedResponse<ClothingType> | ClothingType[]) => {
        const list = Array.isArray(data) ? data : data.results ?? [];
        setClothes(list);
      })
      .catch((err: any) => setError(err.message ?? "옷장 불러오기 실패"));
  }, []);

  return (
    <div className="wardrobe-container">
      <h1 className="wardrobe-title">내 옷장</h1>

      {error && <div className="error-banner">{error}</div>}

      <div className="wardrobe-items">
        {clothes.map((item) => {
          const url = item.image?.image_url ?? null;
          const hasImage = isNonEmpty(url);

          return (
            <div key={item.id} className="wardrobe-item">
              {hasImage ? (
                <>
                  <img
                    src={url as string}
                    alt={item.name || `${item.main_category} 이미지`}
                    className="wardrobe-thumb"
                  />
                  <p>
                    #{item.main_category} <br />
                    {item.name}
                  </p>
                </>
              ) : (
                <div
                  className="wardrobe-thumb placeholder"
                  aria-label="이미지 없음"
                />
              )}
            </div>
          );
        })}
      </div>

      <Link to="/wardrobe/register" className="add-wardrobe-button">
        내 옷장 추가하러 가기
      </Link>
    </div>
  );
};

export default MyWardrobePage;
