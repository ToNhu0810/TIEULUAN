import React from "react";
import styled from "styled-components";
import { FiCheckCircle, FiSearch } from "react-icons/fi";

const Wrapper = styled.section`
  @import url("https://fonts.googleapis.com/css2?family=Poppins:wght@600&display=swap");
  background-color: #e0f0ff;
  position: relative;
  padding: 20px 10px;
  min-height: 270px;
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  text-align: center;
  color: #0d1b2a;
  z-index: 1;
  font-family: "Poppins", sans-serif;

  .slogan {
    position: relative;
    z-index: 2;
    font-size: 24px;
    font-weight: 600;
    color: #0a3d62;
    margin: 0 auto 20px;
    max-width: 550px;
    padding-top: 20px;
    padding-bottom: 5px;
  }

  .search-box,
  .features {
    position: relative;
    z-index: 2;
    max-width: 550px;
    margin-left: auto;
    margin-right: auto;
    font-weight: 500;
  }

  .search-box {
    min-width: 430px;

    margin-bottom: 20px;
    display: flex;
    border-radius: 12px;
    overflow: hidden;
    border: 1px solid #ddd;

    input {
      flex: 1;
      padding: 10px 18px;
      border: none;
      outline: none;
      font-size: 16px;
    }

    button {
      background-color: #378be0ff;
      border: none;
      color: white;
      padding: 0 10px;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      font-size: 20px;
      transition: background 0.2s;

      &:hover {
        background-color: #115293;
      }
    }
  }

  .features {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    max-width: 510px;
    margin: 0 auto;
    gap: 8px;

    .item {
      display: flex;
      align-items: flex-start;
      gap: 10px;
      font-size: 16px;
      color: #0a3d62;

      svg {
        flex-shrink: 0;
        width: 20px;
        height: 20px;
        margin-top: 2px;
        color: #4caf50;
      }
    }
  }
`;

export const HeroSection = () => {
  const handleSearch = () => {
    // TODO: xử lý tìm kiếm
  };

  return (
    <Wrapper>
      <h2 className="slogan">Chăm Sóc Tận Tâm - Kết Nối Bền Vững</h2>
      <div className="search-box">
        <input type="text" placeholder="Tìm kiếm..." />
        <button onClick={handleSearch}>
          <FiSearch />
        </button>
      </div>
      <div className="features">
        <div className="item">
          <FiCheckCircle /> Đặt khám nhanh - Lấy số thứ tự trực tuyến - Tư vấn
          sức khỏe từ xa
        </div>
        <div className="item">
          <FiCheckCircle /> Đặt khám theo giờ - Đặt càng sớm để có số thứ tự
          thấp nhất
        </div>
        <div className="item">
          <FiCheckCircle /> Được hoàn tiền khi hủy khám - Có cơ hội nhận ưu đãi
          hoàn tiền
        </div>
      </div>
    </Wrapper>
  );
};
