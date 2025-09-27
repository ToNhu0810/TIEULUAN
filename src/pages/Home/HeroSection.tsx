import styled from "styled-components";
import { FiCheckCircle, FiSearch } from "react-icons/fi";

const Wrapper = styled.section`
  background: #f5fafd;
  padding: 60px 20px;
  text-align: center;
  color: #0d1b2a;

  .search-box {
    max-width: 550px;
    margin: 0 auto 20px;
    display: flex; /* để input + nút nằm cùng hàng */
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
    max-width: 470px;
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
`;

export const HeroSection = () => {
  const handleSearch = () => {};

  return (
    <Wrapper>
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
