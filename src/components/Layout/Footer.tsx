import styled from "styled-components";
import { Link } from "react-router-dom";
import logo from "../../assets/logo.png";
import appstore from "../../assets/app-store.png";
import googleplay from "../../assets/google-play.png";

const FooterWrapper = styled.footer`
  @import url("https://fonts.googleapis.com/css2?family=Poppins:wght@600&display=swap");
  background: #f9fbfc;
  padding: 30px 80px 10px;
  border-top: 1px solid #eee;
  color: #0d1b2a;
  font-family: "Poppins", sans-serif;

  .top {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    flex-wrap: wrap;
    gap: 40px;
    margin-bottom: 30px;
    max-width: 1020px;
    margin-left: auto;
    margin-right: auto;
  }

  .left {
    max-width: 380px;

    img.logo {
      width: 140px;
      margin-bottom: 10px;
    }

    p {
      font-size: 14px;
      margin: 4px 0;
      line-height: 1.5;
    }

    strong {
      font-weight: 600;
    }
  }

  .menus {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 20px 35px;
    max-width: 700px;
  }

  .menu-row {
    display: contents;
  }

  h4 {
    font-size: 15px;
    font-weight: 700;
    margin-bottom: 6px;
  }

  a {
    display: block;
    font-size: 14px;
    color: #0d1b2a;
    margin-bottom: 4px;
    text-decoration: none;

    &:hover {
      color: #00a6e9;
    }
  }
`;

const AppLinks = styled.div`
  text-align: center;
  margin: 20px 0;

  img {
    height: 25px;
    margin: 0 8px;
  }
`;

const BottomWrapper = styled.div`
  background-color: #19b0e7;
  padding: 5px;
  text-align: center;
  color: #fff;
  font-size: 13px;
`;

export const Footer = () => {
  return (
    <>
      <FooterWrapper>
        <div className="top">
          <div className="left">
            <img src={logo} alt="carefirst" className="logo" />
            <p style={{ fontSize: "25px", fontWeight: "600" }}>CareFirst</p>
            <p>
              <strong>Địa chỉ:</strong> 123 - P.Xuân Khánh, Q.Ninh Kiều, TP.Cần
              Thơ
            </p>
            <p>
              <strong>Website:</strong> https://carefirst.vn
            </p>
            <p>
              <strong>Email:</strong> cskh@carefirst.vn
            </p>
            <p>
              <strong>Điện thoại:</strong> 0123456789
            </p>
          </div>

          <div className="menus">
            <div className="menu-row">
              <div>
                <h4>Dịch vụ Y tế</h4>
                <Link to="#">Đặt khám tại cơ sở</Link>
                <Link to="#">Đặt khám chuyên khoa</Link>
                <Link to="#">Đặt khám theo bác sĩ</Link>
                <Link to="#">Mua thuốc</Link>
                <Link to="#">Đặt lịch xét nghiệm</Link>
                <Link to="#">Gói khám sức khỏe</Link>
                <Link to="#">Đặt lịch tiêm chủng</Link>
                <Link to="#">Đặt khám ngoài giờ</Link>
                <Link to="#">Thanh toán viện phí</Link>
              </div>
              <div>
                <h4>Cơ sở y tế</h4>
                <Link to="#">Phòng khám</Link>
                <Link to="#">Xét nghiệm</Link>
                <Link to="#">Y tế tại nhà</Link>
                <Link to="#">Tiêm chủng</Link>
              </div>
              <div>
                <h4>Hướng dẫn</h4>
                <Link to="#">Cài đặt ứng dụng</Link>
                <Link to="#">Đặt lịch khám</Link>
                <Link to="#">Câu hỏi thường gặp</Link>
                <Link to="#">Quy trình đi khám</Link>
              </div>
            </div>

            <div className="menu-row">
              <div>
                <h4>Liên hệ hợp tác</h4>
                <Link to="#">Cơ sở y tế</Link>
                <Link to="#">Phòng mạch</Link>
                <Link to="#">Quảng cáo</Link>
                <Link to="#">Tuyển dụng</Link>
              </div>
              <div>
                <h4>Tin tức</h4>
                <Link to="#">Tin dịch vụ</Link>
                <Link to="#">Tin Y tế</Link>
              </div>
              <div>
                <h4>Về CareFirst</h4>
                <Link to="#">Giới thiệu</Link>
                <Link to="#">Điều khoản dịch vụ</Link>
                <Link to="#">Chính sách bảo mật</Link>
                <Link to="#">Quy định sử dụng</Link>
              </div>
            </div>
          </div>
        </div>
      </FooterWrapper>

      <AppLinks>
        <img src={appstore} alt="App Store" />
        <img src={googleplay} alt="Google Play" />
      </AppLinks>

      <BottomWrapper>
        <p>&copy; 2025 - Bản quyền thuộc Công Ty Cổ Phần ABC</p>
      </BottomWrapper>
    </>
  );
};
