// src/components/Account.tsx
import React, { useState, useEffect, useRef } from "react";
import styled from "styled-components";
import { authApi } from "../services/api";

const Wrapper = styled.div`
  position: relative;
`;

const Button = styled.button`
  border: 1px solid #1e88e5;
  color: #1e88e5;
  padding: 10px 12px;
  border-radius: 20px;
  background: white;
  font-weight: 600;
  font-size: 13px;
  display: flex;
  align-items: center;
  gap: 6px;
  cursor: pointer;
`;

const Dropdown = styled.div`
  position: absolute;
  top: calc(100% + 10px);
  right: -150px;
  background: #fff;
  border: 1px solid #eee;
  border-radius: 8px;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.1);
  width: 300px;
  padding: 16px;
  z-index: 999;

  h3 {
    margin-top: 10px;
    padding-bottom: 5px;
    font-size: 19px;
    font-weight: 600;
    text-align: center;
  }

  input {
    width: 100%;
    padding: 10px;
    margin-bottom: 10px;
    border-radius: 4px;
    border: 1px solid #ddd;
    font-size: 14px;
    box-sizing: border-box;
  }

  button.submit {
    width: 100%;
    background: #1e88e5;
    color: white;
    border: none;
    padding: 8px;
    border-radius: 4px;
    font-weight: bold;
    margin-top: 10px;
    margin-bottom: 8px;
    cursor: pointer;

    &:hover {
      background: #1565c0;
    }
  }
`;

const LogoutLink = styled.p`
  margin-top: 12px;
  text-align: center;
  color: #1e88e5;
  cursor: pointer;
  font-size: 14px;
  text-decoration: underline;

  &:hover {
    color: #1565c0;
  }
`;

export const Account: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [birthday, setBirthday] = useState("");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const userStr = localStorage.getItem("user");
    if (userStr) {
      const user = JSON.parse(userStr);
      setName(user.name || "");
      setEmail(user.email || "");
      setPhone(user.phone || "");
      setAddress(user.address || "");

      if (user.birthday) {
        setBirthday(user.birthday.split("T")[0] || "");
      }
      setEmail(user.email || "");
    }

    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  //close form thì tắt thông báo
  useEffect(() => {
    if (open) {
      setError(null);
      setSuccess(null);
    }
  }, [open]);

  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const handleUpdate = async () => {
    try {
      setLoading(true);
      setError(null);
      const token = localStorage.getItem("auth_token");
      await authApi.updateProfile(
        { name, email, phone, birthday, address },
        token
      );

      // update localStorage
      const userStr = localStorage.getItem("user");
      if (userStr) {
        const user = JSON.parse(userStr);
        const updated = { ...user, name, email, phone, birthday, address };
        localStorage.setItem("user", JSON.stringify(updated));
      }

      setSuccess("Cập nhật thành công!");
    } catch (err: any) {
      console.error(err);
      setError(err.response?.data?.message || "Có lỗi xảy ra");
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    if (window.confirm("Bạn có chắc chắn muốn đăng xuất?")) {
      localStorage.removeItem("user");
      window.location.href = "/login";
    }
  };

  return (
    <Wrapper ref={dropdownRef}>
      <Button onClick={() => setOpen((prev) => !prev)}>Tài khoản</Button>

      {open && (
        <Dropdown>
          <h3>Thông Tin Cá Nhân</h3>
          {error && (
            <p style={{ color: "red", marginBottom: "8px" }}>{error}</p>
          )}
          {success && (
            <p style={{ color: "green", marginBottom: "8px" }}>{success}</p>
          )}

          <input
            type="text"
            placeholder="Họ và tên"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <input
            type="tel"
            placeholder="Số điện thoại"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />
          <input
            type="text"
            placeholder="Địa chỉ"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
          />
          <input
            type="date"
            placeholder="Ngày sinh"
            value={birthday}
            onChange={(e) => setBirthday(e.target.value)}
          />
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <button className="submit" onClick={handleUpdate} disabled={loading}>
            {loading ? "Đang cập nhật..." : "Lưu thay đổi"}
          </button>
          <LogoutLink onClick={handleLogout}>Đăng xuất</LogoutLink>
        </Dropdown>
      )}
    </Wrapper>
  );
};
