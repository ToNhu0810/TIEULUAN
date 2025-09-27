import React from "react";
import styled from "styled-components";
import { Link } from "react-router-dom";
import { FaTiktok, FaFacebook, FaYoutube } from "react-icons/fa";
import { SiZalo } from "react-icons/si";
import { MdHeadsetMic, MdOutlinePhoneAndroid, MdPerson } from 'react-icons/md';
import { LanguageSelect } from "../../components/Layout/LanguageSelect";

const Wrapper = styled.header`
  background: #fff;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.06);
  position: sticky;
  top: 0;
  z-index: 1000;
  font-family: Arial, sans-serif;
`;

const Container = styled.div`
  display: grid;
  grid-template-columns: 200px 1fr;
  grid-template-rows: auto auto;
  padding: 10px 40px;
  border-bottom: 1px solid #eee;
  align-items: center;
`;

const Logo = styled(Link)`
  grid-row: 1 / span 2;
  font-size: 32px;
  font-weight: 700;
  color: #00a6e9;
  text-decoration: none;
  display: flex;
  align-items: center;
`;

const TopRow = styled.div`
  grid-column: 2;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-bottom: 6px;
  border-bottom: 1px solid #eee;
`;

const Socials = styled.div`
  display: flex;
  gap: 16px;
  font-size: 14px;

  a {
    display: flex;
    align-items: center;
    gap: 4px;
    text-decoration: none;
    color: #0d1b2a;
    font-weight: 500;
  }

  .tiktok {
    color: #000000;
  }
  .facebook {
    color: #1877f2;
  }
  .zalo {
    color: #0068ff;
  }
  .youtube {
    color: #ff0000;
  }

  svg {
    font-size: 16px;
  }

  span.separator {
    color: #ccc;
  }
`;

const Actions = styled.div`
  display: flex;
  align-items: center;
  gap: 14px;

  .download {
    background: #ffb74d;
    color: #fff;
    border: none;
    padding: 8px 12px;
    border-radius: 20px;
    font-weight: 600;
    display: flex;
    align-items: center;
    gap: 6px;
    font-size: 13px;
    cursor: pointer;
  }

  .account {
    border: 1px solid #1e88e5;
    color: #1e88e5;
    padding: 7px 12px;
    border-radius: 20px;
    text-decoration: none;
    font-weight: 600;
    font-size: 13px;
    display: flex;
    align-items: center;
    gap: 6px;
  }

  select {
    padding: 8px 10px;
    border: 1px solid #ddd;
    border-radius: 6px;
  }
`;

const BottomRow = styled.div`
  grid-column: 2;
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: 4px;
`;

const Hotline = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;

  .icon {
    color: #ff5252;
    font-size: 22px;
  }

  .text {
    display: flex;
    flex-direction: column;
    line-height: 1.2;
  }

  .label {
    font-size: 13px;
    font-weight: 600;
    color: #222;
  }

  .number {
    font-size: 20px;
    font-weight: 700;
    color: #f6a623;
  }
`;

const Nav = styled.nav`
  display: flex;
  gap: 28px;
  position: relative;

  a {
    text-decoration: none;
    color: #0d1b2a;
    font-weight: 600;
    font-size: 15px;
    position: relative;

    &:hover {
      color: #00a6e9;
    }
  }
`;

const Dropdown = styled.div`
  position: absolute;
  top: 100%;
  left: 0;
  background: #fff;
  border: 1px solid #eee;
  border-radius: 6px;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.1);
  min-width: 220px;
  display: none;
  flex-direction: column;
  z-index: 999;

  a {
    padding: 10px 16px;
    color: #0d1b2a;
    font-weight: 500;
    font-size: 14px;

    &:hover {
      background: #f5f5f5;
      color: #00a6e9;
    }
  }
`;

const NavItem = styled.div`
  position: relative;

  &:hover ${Dropdown} {
    display: flex;
  }
`;

const NoticeBar = styled.div`
  background: #93dcf5ff;
  color: #111;
  font-size: 14px;
  font-weight: 600;
  padding: 8px 40px;
  overflow: hidden;
  position: relative;

  .marquee {
    display: inline-block;
    white-space: nowrap;
    padding-left: 100%;
    animation: marquee 15s linear infinite;
  }

  @keyframes marquee {
    from {
      transform: translateX(0%);
    }
    to {
      transform: translateX(-100%);
    }
  }
`;

export const Header: React.FC = () => {
  return (
    <Wrapper>
      <Container>
        <Logo to="/">CareFirst</Logo>

        <TopRow>
          <Socials>
            <a href="#" className="tiktok">
              <FaTiktok /> Tiktok
            </a>
            <span className="separator">|</span>
            <a href="#" className="facebook">
              <FaFacebook /> Facebook
            </a>
            <span className="separator">|</span>
            <a href="#" className="zalo">
              <SiZalo /> Zalo
            </a>
            <span className="separator">|</span>
            <a href="#" className="youtube">
              <FaYoutube /> Youtube
            </a>
          </Socials>

          <Actions>
            <button className="download">
              <MdOutlinePhoneAndroid /> Tải ứng dụng
            </button>
            <Link className="account" to="/account">
              <MdPerson style={{fontSize: "16px"}}/> Tài khoản
            </Link>
            <LanguageSelect />
          </Actions>
        </TopRow>

        <BottomRow>
          <Hotline>
            <MdHeadsetMic className="icon" />
            <div className="text">
              <span className="label">Hỗ trợ đặt khám</span>
              <span className="number">1900 1234</span>
            </div>
          </Hotline>

          <Nav>
            <NavItem>
              <Link to="/clinics">Cơ sở y tế ▾</Link>
              <Dropdown>
                <Link to="/clinics/phong-kham">Phòng khám</Link>
                <Link to="/clinics/xet-nghiem">Xét nghiệm</Link>
                <Link to="/clinics/tiem-chung">Tiêm chủng</Link>
                <Link to="/clinics/y-te-tai-nha">Y tế tại nhà</Link>
              </Dropdown>
            </NavItem>
            <NavItem>
              <Link to="/clinics">Dịch vụ y tế ▾</Link>
              <Dropdown>
                <Link to="/clinics/dat-kham-tai-co-so">Đặt khám tại cơ sở</Link>
                <Link to="/clinics/dat-kham-chuyen-khoa">
                  Đặt khám chuyên khoa
                </Link>
                <Link to="/clinics/dat-kham-theo-bac-si">
                  Đặt khám theo bác sĩ
                </Link>
                <Link to="/clinics/dat-lich-xet-nghiem">
                  Đặt lịch xét nghiệm
                </Link>
                <Link to="/clinics/-mua-thuoc">Mua thuốc</Link>
                <Link to="/clinics/goi-kham-suc-khoe">Gói khám sức khỏe</Link>
                <Link to="/clinics/dat-lich-tiem-chung">
                  Đặt lịch tiêm chủng
                </Link>
                <Link to="/clinics/dat-kham-ngoai-gio">Đặt khám ngoài giờ</Link>
                <Link to="/clinics/thanh-toan-vien-phi">
                  Thanh toán viện phí
                </Link>
              </Dropdown>
            </NavItem>
            <Link to="/business">Khám sức khỏe doanh nghiệp</Link>
            <NavItem>
              <Link to="/clinics">Tin tức ▾</Link>
              <Dropdown>
                <Link to="/clinics/tin-dich-vu">Tin dịch vụ</Link>
                <Link to="/clinics/tin-y-te">Tin Y tế</Link>
              </Dropdown>
            </NavItem>
            <NavItem>
              <Link to="/clinics">Hướng dẫn ▾</Link>
              <Dropdown>
                <Link to="/clinics/cai-dat-ung-dung">Cài đặt ứng dụng</Link>
                <Link to="/clinics/dat-lich-kham">Đặt lịch khám</Link>
                <Link to="/clinics/quy-trinh-di-kham">Quy trình đi khám</Link>
                <Link to="/clinics/cau-hoi-thuong-gap">Câu hỏi thường gặp</Link>
              </Dropdown>
            </NavItem>
            <NavItem>
              <Link to="/clinics">Liên hệ hợp tác ▾</Link>
              <Dropdown>
                <Link to="/clinics/co-so-y-te">Cơ sở y tế</Link>
                <Link to="/clinics/phong-mach">Phòng mạch</Link>
                <Link to="/clinics/quang-cao">Quảng cáo</Link>
                <Link to="/clinics/tuyen-dung">Tuyển dụng</Link>
                <Link to="/clinics/ve-carefirst">Về CareFirst</Link>
              </Dropdown>
            </NavItem>
          </Nav>
        </BottomRow>
      </Container>

      <NoticeBar>
        <div className="marquee">
          Hệ thống đặt khám trực tuyến CareFirst - Đặt lịch nhanh chóng, hỗ trợ
          24/7. Gọi Hotline 1900 1234 để được tư vấn miễn phí!
        </div>
      </NoticeBar>
    </Wrapper>
  );
};
