"use client";
import React, { useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";

interface HeaderProps {
  title?: string;
}

export default function Header({ title }: HeaderProps) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();

  const handleLogin = async () => {
    if (!username || !password) {
      alert("Vui lòng nhập đầy đủ tài khoản và mật khẩu");
      return;
    }

    try {
      const res = await fetch("https://localhost:5191/api/login", {
        method: "POST",
        credentials: "include", // quan trọng để nhận cookie
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          username,
          password,
        }),
      });

      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        alert(errData.message || "Đăng nhập thất bại");
        return;
      }

      const data = await res.json();
localStorage.setItem("token", data.token);
localStorage.setItem("userID", String(data.userId || data.UserId));
localStorage.setItem("username", username);

      router.push("/dashboard/module_CategoriesManagement/Department");
  
    } catch (error) {
      console.error("Lỗi kết nối:", error);
      alert("Không thể kết nối tới server");
    }
  };

  return (
    <div className="w-full p-3 bg-gradient-to-r from-[#878E96] to-PriPNS shadow-md">
      <div className="grid grid-cols-3 gap-4 text-white content-center items-center">
        <Image
          src={"/image/logo/logo.png"}
          alt="Logo"
          width={160}
          height={84}
        />
        <p className="text-[25px] font-semibold text-center">
          PHẦN MỀM HỖ TRỢ QUẢN LÝ
        </p>
      </div>

      <div className="flex justify-center items-center min-h-[calc(100vh-84px)] bg-[#f8f8fc]">
        <div className="bg-white p-8 rounded-lg shadow-lg w-[400px] text-center">
          <Image
            src="/image/logo/logo.png"
            alt="Logo"
            width={120}
            height={120}
            className="mx-auto mb-3"
          />

          <h2 className="text-xl font-semibold mb-6 text-gray-900" >Đăng nhập</h2>

          <div className="text-left mb-4 text-gray-900">
            <label className="block font-medium mb-1 ">
              Mã nhân viên <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              placeholder="Nhập mã nhân viên"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring focus:border-blue-400"
            />
          </div>

          <div className="text-left mb-6 text-gray-900">
            <label className="block font-medium mb-1">
              Mật khẩu <span className="text-red-500">*</span>
            </label>
            <input
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              type="password"
              placeholder="Nhập mật khẩu"
              className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring focus:border-blue-400"
            />
          </div>

          <div>
            <button
              onClick={handleLogin}
              className="w-full bg-blue-500 text-white py-2 rounded-md hover:bg-blue-600 transition"
            >
              Đăng nhập
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
// comment