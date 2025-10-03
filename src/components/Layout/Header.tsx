import React, { useState } from "react";
import styled from "styled-components";
import { Link } from "react-router-dom";
import { FaTiktok, FaFacebook, FaYoutube } from "react-icons/fa";
import { SiZalo } from "react-icons/si";
import { MdHeadsetMic, MdOutlinePhoneAndroid, MdPerson } from "react-icons/md";
import { LanguageSelect } from "../../components/Layout/LanguageSelect";
import logoImg from "../../assets/logo.png";
import { FiMenu } from "react-icons/fi";
import { FaClockRotateLeft, FaRegHandshake } from "react-icons/fa6";
import { Account } from "../../components/Account";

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

const LogoImage = styled.img`
  width: 45px;
  height: 45px;
  margin-right: 8px;
`;

const Logo = styled(Link)`
  grid-row: 1 / span 2;
  font-size: 27px;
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
  margin-left: 24px;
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
  gap: 35px;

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
  margin-left: 24px;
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
  padding-top: 12px;
  a {
    text-decoration: none;
    color: #0d1b2a;
    font-weight: 600;
    font-size: 15px;
    position: relative;
    display: flex;
    align-items: center;
    gap: 6px;

    &:hover {
      color: #00a6e9;
    }
    svg {
      font-size: 18px;
      color: #00a6e9;
      transition: color 0.3s ease;
    }

    &:hover svg {
      color: #007bbd;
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
  min-width: 200px;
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

const MenuButton = styled.div`
  cursor: pointer;
  font-size: 20px;
  color: #0d1b2a;
  padding: 4px;
  display: flex;
  align-items: center;
  position: relative;
  margin-top: -4px;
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
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <Wrapper>
      <Container>
        <Logo to="/">
          <LogoImage src={logoImg} alt="Logo" />
          CareFirst
        </Logo>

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
            <Account />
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
              <Link to="/clinics">Tất Cả</Link>
            </NavItem>
            <NavItem>
              <Link to="/clinics">Tại Nhà</Link>
            </NavItem>
            <NavItem>
              <Link to="/clinics">Tại Viện</Link>
            </NavItem>
            <NavItem>
              <Link to="/clinics">Sống Khỏe</Link>
            </NavItem>
            <NavItem style={{ paddingLeft: "200px" }}>
              <Link to="/clinics">
                <FaRegHandshake style={{ fontSize: "22px" }} />
                Hợp Tác
              </Link>
            </NavItem>
            <NavItem>
              <Link to="/clinics">
                <FaClockRotateLeft />
                Lịch Hẹn
              </Link>
            </NavItem>
            <NavItem>
              <MenuButton onClick={() => setMenuOpen(!menuOpen)}>
                <FiMenu />
                {menuOpen && (
                  <Dropdown style={{ right: 0, left: "auto" }}>
                    <Link to="/">Trang chủ</Link>
                    <Link to="/cam-nang">Cẩm nang</Link>
                    <Link to="/hop-tac">Liên hệ hợp tác</Link>
                    <Link to="/doanh-nghiep">Sức khỏe doanh nghiệp</Link>
                    <Link to="/tuyen-dung">Tuyển dụng</Link>
                    <Link to="/ve-chung-toi">Về CareFirst</Link>
                    <Link to="/faq">Câu hỏi thường gặp</Link>
                    <Link to="/dieu-khoan">Điều khoản sử dụng</Link>
                    <Link to="/lien-he">Liên hệ</Link>
                  </Dropdown>
                )}
              </MenuButton>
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
