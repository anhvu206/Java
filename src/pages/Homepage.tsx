import React from "react";

const Homepage = () => {
  // Dữ liệu sản phẩm mới
  const newArrivals = [
    {
      id: 1,
      category: "BÌNH TRANG TRÍ",
      title: "Bình Gốm Vòm Nghệ Thuật",
      price: "240.000đ",
      src: "https://images.unsplash.com/photo-1612196808214-b8e1d6145a8c?q=80&w=600&auto=format&fit=crop",
    },
    {
      id: 2,
      category: "GHẾ NGỒI",
      title: "Ghế Thư Giãn Bắc Âu",
      price: "1.850.000đ",
      src: "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?q=80&w=600&auto=format&fit=crop",
    },
    {
      id: 3,
      category: "ĐÈN TRANG TRÍ",
      title: "Đèn Thả Cầu Washi",
      price: "420.000đ",
      src: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?q=80&w=600&auto=format&fit=crop",
    },
  ];

  return (
    <div className="min-h-screen bg-[#FDFDFB] text-[#1A1A1A] font-sans antialiased selection:bg-neutral-200">
      {/* FONT */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400..700;1,400..700&family=Plus+Jakarta+Sans:wght@200;300;400;500;600&display=swap');
        
        .font-serif {
          font-family: 'Playfair Display', serif;
        }

        .font-sans {
          font-family: 'Plus Jakarta Sans', sans-serif;
        }
      `}</style>

      {/* HERO SECTION */}
      <section className="relative w-full h-[90vh] bg-neutral-100 overflow-hidden flex flex-col items-center justify-center text-center px-4">
        <img
          src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=1600&auto=format&fit=crop"
          alt="Nghệ Thuật Không Gian Sống"
          className="absolute inset-0 w-full h-full object-cover object-center z-0"
        />

        <div className="absolute inset-0 bg-black/10 z-0" />

        <div className="relative z-10 max-w-xl text-neutral-900 flex flex-col items-center">
          <span className="text-[10px] tracking-[0.4em] uppercase text-neutral-700 mb-4 font-light"></span>

          <h1 className="text-4xl md:text-6xl font-serif tracking-wide mb-8 leading-tight"></h1>

          <button className="bg-[#111111] text-white font-sans text-[11px] tracking-[0.2em] uppercase px-8 py-3.5 hover:bg-neutral-800 transition duration-300">
            Khám Phá Bộ Sưu Tập
          </button>
        </div>
      </section>

      {/* QUOTE */}
      <section className="py-24 text-center px-4 max-w-3xl mx-auto border-b border-neutral-100">
        <p className="text-xl md:text-2xl font-serif italic tracking-wide text-neutral-800 leading-relaxed">
          "Sự sang trọng không nằm ở sự dư thừa, mà nằm ở khoảng trống giữa
          những điều ta yêu thích."
        </p>

        <span className="text-[9px] tracking-[0.2em] uppercase text-neutral-400 block mt-4 font-light">
          — Triết Lý Thiết Kế Atelier
        </span>
      </section>

      {/* NEW ARRIVALS */}
      <section className="max-w-7xl mx-auto px-4 md:px-12 py-20">
        <div className="flex justify-between items-baseline mb-12">
          <div>
            <span className="text-[9px] tracking-[0.2em] uppercase text-neutral-400 block mb-1 font-medium">
              Sản Phẩm Mới
            </span>

            <h2 className="text-2xl md:text-4xl font-serif tracking-wide text-neutral-900">
              Bộ Sưu Tập Mới
            </h2>
          </div>

          <a
            href="#"
            className="text-[10px] tracking-widest uppercase text-neutral-800 border-b border-neutral-900 pb-0.5 hover:opacity-60 transition"
          >
            Xem Tất Cả
          </a>
        </div>

        {/* GRID */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-x-8 gap-y-16">
          {newArrivals.map((product) => (
            <div
              key={product.id}
              className="group cursor-pointer flex flex-col"
            >
              <div className="aspect-square w-full overflow-hidden bg-[#F4F4F2] mb-5">
                <img
                  src={product.src}
                  alt={product.title}
                  className="w-full h-full object-cover object-center group-hover:scale-103 transition-transform duration-700 ease-out"
                />
              </div>

              <span className="text-[9px] tracking-[0.2em] text-neutral-400 block mb-1 uppercase font-medium">
                {product.category}
              </span>

              <h3 className="text-base font-serif text-neutral-800 tracking-wide mb-1 group-hover:text-neutral-500 transition-colors">
                {product.title}
              </h3>

              <span className="text-xs text-neutral-500 font-light">
                {product.price}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* EDITORIAL */}
      <section className="bg-[#F4F1EB] py-16 px-4 md:px-12 my-12">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* LEFT */}
          <div className="max-w-md">
            <span className="text-[9px] tracking-[0.2em] uppercase text-neutral-400 block mb-2 font-medium">
              Bộ Sưu Tập
            </span>

            <h2 className="text-3xl md:text-4xl font-serif tracking-wide text-neutral-900 mb-6 leading-tight">
              Mono Series: Nghệ Thuật Của Chất Liệu
            </h2>

            <p className="text-xs md:text-sm text-neutral-600 font-light leading-relaxed mb-8">
              Khám phá bộ sưu tập mới tập trung vào sự kết hợp giữa ánh sáng,
              bóng tối và các chất liệu tối giản đầy tinh tế.
            </p>

            <button className="border border-neutral-400 text-neutral-900 text-[10px] tracking-[0.2em] uppercase px-6 py-3 hover:bg-neutral-900 hover:text-white transition duration-300">
              Khám Phá Ngay
            </button>
          </div>

          {/* RIGHT */}
          <div className="w-full aspect-[16/10] overflow-hidden bg-neutral-200">
            <img
              src="https://images.unsplash.com/photo-1600585154526-990dced4db0d?q=80&w=800&auto=format&fit=crop"
              alt="Nghệ Thuật Chất Liệu"
              className="w-full h-full object-cover object-center"
            />
          </div>
        </div>
      </section>

      {/* SUBSCRIBE */}
      <section className="py-24 text-center px-4 max-w-xl mx-auto">
        <h2 className="text-2xl md:text-3xl font-serif tracking-wide text-neutral-900 mb-3">
          Luôn Cập Nhật Xu Hướng
        </h2>

        <p className="text-xs text-neutral-500 font-light tracking-wide mb-8">
          Đăng ký nhận thông tin để khám phá cảm hứng thiết kế mới, bộ sưu tập
          độc quyền và những câu chuyện phía sau không gian sống hiện đại.
        </p>

        <form
          onSubmit={(e) => e.preventDefault()}
          className="flex flex-col sm:flex-row gap-2 w-full max-w-md mx-auto"
        >
          <input
            type="email"
            placeholder="NHẬP EMAIL CỦA BẠN"
            className="flex-1 bg-transparent border border-neutral-300 px-4 py-3 text-[11px] tracking-widest outline-none placeholder-neutral-400 focus:border-neutral-900 transition"
            required
          />

          <button
            type="submit"
            className="bg-[#111111] text-white text-[11px] tracking-[0.2em] uppercase px-6 py-3 hover:bg-neutral-800 transition"
          >
            Đăng Ký
          </button>
        </form>
      </section>
    </div>
  );
};

export default Homepage;
