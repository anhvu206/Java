import {
  Disclosure,
  DisclosureButton,
  DisclosurePanel,
} from "@headlessui/react";
import {
  Bars3Icon,
  XMarkIcon,
  ShoppingBagIcon,
} from "@heroicons/react/24/outline";
import React from "react";
import { Link } from "react-router-dom";

// Danh sách các mục menu theo phong cách tối giản của Atelier
const navigation = [
  { name: "HOME", href: "/" },
  { name: "PRODUCT LIST", href: "/products" },
  { name: "SHOP", href: "#" },
  { name: "GALLERY", href: "#" },
];

export default function Header() {
  return (
    <Disclosure
      as="nav"
      className="bg-[#F9F8F6] border-b border-neutral-200/60 sticky top-0 z-50"
    >
      {/* Nhúng font chữ đồng bộ với trang chủ */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400..700;1,400..700&family=Plus+Jakarta+Sans:wght@200;300;400;500;600&display=swap');
        .font-serif { font-family: 'Playfair Display', serif; }
        .font-sans { font-family: 'Plus Jakarta Sans', sans-serif; }
      `}</style>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative flex h-20 items-center justify-between">
          {/* Nút Mobile Menu (Chỉ hiển thị trên màn hình nhỏ) */}
          <div className="absolute inset-y-0 left-0 flex items-center sm:hidden">
            <DisclosureButton className="group relative inline-flex items-center justify-center rounded-md p-2 text-neutral-500 hover:text-neutral-900 focus:outline-none">
              <span className="sr-only">Open main menu</span>
              <Bars3Icon
                className="block size-6 group-data-open:hidden"
                aria-hidden="true"
              />
              <XMarkIcon
                className="hidden size-6 group-data-open:block"
                aria-hidden="true"
              />
            </DisclosureButton>
          </div>

          {/* KHỐI TRÁI: Menu điều hướng (Ẩn trên mobile, hiện trên desktop) */}
          <div className="hidden sm:flex space-x-8 font-sans">
            {navigation.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="text-[11px] font-medium tracking-[0.2em] text-neutral-600 hover:text-neutral-900 transition-colors duration-300"
              >
                {item.name}
              </a>
            ))}
          </div>

          {/* KHỐI GIỮA: Logo thương hiệu căn giữa tuyệt đối */}
          <div className="flex flex-1 items-center justify-center sm:absolute sm:inset-0 sm:pointer-events-none">
            <Link to="/" className="sm:pointer-events-auto">
              <span className="font-serif text-2xl md:text-3xl tracking-[0.2em] font-medium text-neutral-900">
                ATELIER
              </span>
            </Link>
          </div>

          {/* KHỐI PHẢI: Nút chức năng (Search, Đăng nhập/Đăng ký, Giỏ hàng) */}
          <div className="absolute inset-y-0 right-0 flex items-center space-x-6 font-sans text-neutral-600">
            {/* Nút Tìm kiếm (Ẩn trên mobile) */}
            <button className="hidden sm:block text-[11px] font-medium tracking-[0.2em] hover:text-neutral-900 transition">
              SEARCH
            </button>

            {/* Nút đi tới trang Register/Login */}
            <Link
              to="/register"
              className="text-[11px] font-medium tracking-[0.2em] hover:text-neutral-900 transition"
            >
              login
            </Link>

            {/* Icon Giỏ hàng mang phong cách tối giản */}
            <button className="relative p-1 text-neutral-700 hover:text-neutral-900 transition">
              <span className="sr-only">View cart</span>
              <ShoppingBagIcon
                className="size-5 stroke-[1.5]"
                aria-hidden="true"
              />
            </button>
          </div>
        </div>
      </div>

      {/* Menu xổ xuống trên thiết bị di động */}
      <DisclosurePanel className="sm:hidden bg-[#F9F8F6] border-t border-neutral-100 font-sans">
        <div className="space-y-2 px-4 pt-4 pb-6 shadow-sm">
          {navigation.map((item) => (
            <a
              key={item.name}
              href={item.href}
              className="block py-2 text-xs font-medium tracking-[0.2em] text-neutral-600 hover:text-neutral-900"
            >
              {item.name}
            </a>
          ))}
          <button className="block w-full text-left py-2 text-xs font-medium tracking-[0.2em] text-neutral-600 hover:text-neutral-900">
            SEARCH
          </button>
        </div>
      </DisclosurePanel>
    </Disclosure>
  );
}
