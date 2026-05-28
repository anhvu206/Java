import React from "react";

const Register = () => {
  const [state, setState] = React.useState("login");

  const [formData, setFormData] = React.useState({
    name: "",
    email: "",
    password: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  return (
    /* Khung nền bọc ngoài đổi sang màu trắng kem nhạt đặc trưng của Atelier */
    <div className="flex justify-center items-center w-full min-h-[75vh] bg-[#FDFDFB] py-12 px-4">
      {/* Nhúng font chữ đồng bộ với trang chủ */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400..700;1,400..700&family=Plus+Jakarta+Sans:wght@200;300;400;500;600&display=swap');
        .font-serif { font-family: 'Playfair Display', serif; }
        .font-sans { font-family: 'Plus Jakarta Sans', sans-serif; }
      `}</style>

      {/* Form đổi từ bo tròn tối màu sang thiết kế phẳng, vuông vắn, thanh lịch */}
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md text-center bg-[#FDFDFB] border border-neutral-200/80 px-8 py-12 font-sans"
      >
        {/* Tiêu đề dùng font serif đẳng cấp */}
        <h1 className="text-[#1A1A1A] text-3xl font-serif tracking-wide mb-2">
          {state === "login" ? "Login" : "Sign Up"}
        </h1>

        <p className="text-neutral-400 text-xs tracking-wider uppercase mb-8 font-light">
          {state === "login"
            ? "Please sign in to continue"
            : "Create your account below"}
        </p>

        {/* Ô nhập Name (Chỉ hiện khi Đăng ký) */}
        {state !== "login" && (
          <div className="flex items-center w-full bg-transparent border-b border-neutral-300 h-12 mb-5 px-1 focus-within:border-neutral-900 transition-colors">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              className="text-neutral-400 shrink-0"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="12" cy="8" r="5" />
              <path d="M20 21a8 8 0 0 0-16 0" />
            </svg>
            <input
              type="text"
              name="name"
              placeholder="YOUR NAME"
              className="w-full bg-transparent text-neutral-800 text-[11px] tracking-widest placeholder-neutral-400 border-none outline-none pl-3 uppercase"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>
        )}

        {/* Ô nhập Email */}
        <div className="flex items-center w-full bg-transparent border-b border-neutral-300 h-12 mb-5 px-1 focus-within:border-neutral-900 transition-colors">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            className="text-neutral-400 shrink-0"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7" />
            <rect x="2" y="4" width="20" height="16" rx="1" />
          </svg>
          <input
            type="email"
            name="email"
            placeholder="EMAIL ADDRESS"
            className="w-full bg-transparent text-neutral-800 text-[11px] tracking-widest placeholder-neutral-400 border-none outline-none pl-3 uppercase"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </div>

        {/* Ô nhập Password */}
        <div className="flex items-center w-full bg-transparent border-b border-neutral-300 h-12 mb-4 px-1 focus-within:border-neutral-900 transition-colors">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            className="text-neutral-400 shrink-0"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <rect width="18" height="11" x="3" y="11" rx="1" />
            <path d="M7 11V7a5 5 0 0 1 10 0v4" />
          </svg>
          <input
            type="password"
            name="password"
            placeholder="PASSWORD"
            className="w-full bg-transparent text-neutral-800 text-[11px] tracking-widest placeholder-neutral-400 border-none outline-none pl-3 uppercase"
            value={formData.password}
            onChange={handleChange}
            required
          />
        </div>

        {/* Nút Quên mật khẩu tối giản */}
        <div className="text-right mb-8">
          <button
            type="button"
            className="text-[10px] text-neutral-400 hover:text-neutral-900 tracking-widest uppercase transition-colors"
          >
            Forgot password?
          </button>
        </div>

        {/* Nút Submit vuông, đen tuyền chuẩn phong cách Atelier */}
        <button
          type="submit"
          className="w-full h-12 text-white bg-[#111111] hover:bg-neutral-800 text-[11px] tracking-[0.2em] uppercase transition duration-300 mb-6"
        >
          {state === "login" ? "Sign In" : "Create Account"}
        </button>

        {/* Chuyển đổi giữa Đăng nhập và Đăng ký */}
        <p
          onClick={() =>
            setState((prev) => (prev === "login" ? "register" : "login"))
          }
          className="text-neutral-500 text-xs tracking-wide cursor-pointer hover:text-neutral-900 transition-colors"
        >
          {state === "login"
            ? "Don't have an account? "
            : "Already have an account? "}
          <span className="border-b border-neutral-900 pb-0.5 ml-1 font-medium text-neutral-950">
            click here
          </span>
        </p>
      </form>
    </div>
  );
};

export default Register;
