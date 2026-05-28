export default function Example() {
  return (
    <>
      <style>{`
                @import url("https://fonts.googleapis.com/css2?family=Poppins:ital,wght@0,100;0,200;0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,100;1,200;1,300;1,400;1,500;1,600;1,700;1,800;1,900&display=swap");
            
                * {
                    font-family: "Poppins", sans-serif;
                }
            `}</style>
      <footer className="bg-[#1f1f1f] py-12 px-4 sm:px-6 lg:px-8 border-t border-[#333]">
        <div className="w-full max-w-7xl mx-auto">
          <div className="flex flex-wrap justify-between gap-y-12 lg:gap-x-8">
            {/* LEFT */}
            <div className="w-full md:w-[45%] lg:w-[35%] flex flex-col items-center md:items-start text-center md:text-left">
              <a href="#">
                <h1 className="text-4xl tracking-[8px] text-white font-light">
                  ATELIER
                </h1>
              </a>

              <div className="w-full max-w-52 h-px mt-8 bg-[#444]"></div>

              <p className="text-sm text-gray-400 mt-6 max-w-sm leading-relaxed">
                Nội thất cao cấp mang phong cách hiện đại, tối giản và sang
                trọng dành cho không gian sống đẳng cấp.
              </p>
            </div>

            {/* LINKS */}
            <div className="w-full md:w-[45%] lg:w-[15%] flex flex-col items-center md:items-start text-center md:text-left">
              <h3 className="text-sm text-white font-semibold uppercase tracking-[2px]">
                Liên Kết
              </h3>

              <div className="flex flex-col gap-3 mt-6">
                <a
                  href="#"
                  className="text-sm text-gray-400 hover:text-white transition-colors"
                >
                  Trang chủ
                </a>

                <a
                  href="#"
                  className="text-sm text-gray-400 hover:text-white transition-colors"
                >
                  Sản phẩm
                </a>

                <a
                  href="#"
                  className="text-sm text-gray-400 hover:text-white transition-colors"
                >
                  Bộ sưu tập
                </a>

                <a
                  href="#"
                  className="text-sm text-gray-400 hover:text-white transition-colors"
                >
                  Liên hệ
                </a>
              </div>
            </div>

            {/* SOCIAL */}
            <div className="w-full md:w-[45%] lg:w-[15%] flex flex-col items-center md:items-start text-center md:text-left">
              <h3 className="text-sm text-white font-semibold uppercase tracking-[2px]">
                Mạng Xã Hội
              </h3>

              <div className="flex flex-col gap-3 mt-6">
                <a
                  href="#"
                  className="text-sm text-gray-400 hover:text-white transition-colors"
                >
                  Facebook
                </a>

                <a
                  href="#"
                  className="text-sm text-gray-400 hover:text-white transition-colors"
                >
                  Instagram
                </a>

                <a
                  href="#"
                  className="text-sm text-gray-400 hover:text-white transition-colors"
                >
                  Pinterest
                </a>

                <a
                  href="#"
                  className="text-sm text-gray-400 hover:text-white transition-colors"
                >
                  Behance
                </a>
              </div>
            </div>

            {/* SUBSCRIBE */}
            <div className="w-full md:w-[45%] lg:w-[25%] flex flex-col items-center md:items-start text-center md:text-left">
              <h3 className="text-sm text-white font-semibold uppercase tracking-[2px]">
                Đăng Ký Nhận Tin
              </h3>

              <div className="flex items-center border border-[#444] h-13 max-w-80 w-full rounded-full overflow-hidden mt-4 bg-[#2a2a2a]">
                <input
                  type="email"
                  placeholder="Nhập email của bạn..."
                  className="w-full h-full pl-6 outline-none text-sm bg-transparent text-white placeholder-gray-500"
                />

                <button
                  type="submit"
                  className="bg-[#c8a97e] hover:bg-[#b89566] active:scale-95 transition w-40 h-10 rounded-full text-sm text-black font-medium cursor-pointer mr-1.5"
                >
                  Đăng ký
                </button>
              </div>
            </div>
          </div>

          {/* LINE */}
          <div className="w-full h-px mt-16 mb-4 bg-[#333]"></div>

          {/* BOTTOM */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-xs text-gray-500">© 2025 ATELIER Interior</p>

            <div className="flex items-center gap-6">
              <a
                href="#"
                className="text-xs text-gray-500 hover:text-white transition-colors"
              >
                Điều khoản
              </a>

              <div className="w-px h-4 bg-[#444]"></div>

              <a
                href="#"
                className="text-xs text-gray-500 hover:text-white transition-colors"
              >
                Chính sách
              </a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
