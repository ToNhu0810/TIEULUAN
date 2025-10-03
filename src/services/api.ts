import axios from "axios";

// Tạo instance axios với baseURL trỏ tới backend 
const api = axios.create({
  baseURL: "http://localhost:5000/api", 
  headers: {
    "Content-Type": "application/json",
  },
});

// Các hàm gọi API
export const authApi = {
  login: (email: string, password: string) =>
    api.post("/auth/login", { email, password }),

  register: (data: {
    name: string;
    email: string;
    phone: string;
    password: string;
    birthday: string;
    address: string;
  }) => api.post("/auth/register", data),

  //update thông tin cá nhân
  updateProfile: (data: any, token: string | null) =>
    api.put("/auth/profile", data, {
      headers: { Authorization: `Bearer ${token}` },
    }),

};
