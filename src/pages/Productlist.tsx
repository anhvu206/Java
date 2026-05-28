import React, { useEffect, useState } from "react";
import type Product from "../../interFaces/ProductInterFace";

const ProductList = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [selected, setSelected] = useState<Product | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  // GET PRODUCTS
  useEffect(() => {
    const getProducts = async () => {
      try {
        const response = await fetch("http://localhost:3000/products");

        const data = await response.json();

        console.log(data);

        setProducts(data);
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };

    getProducts();
  }, []);

  // DELETE PRODUCT
  const deleteProduct = async (id: any) => {
    try {
      if (window.confirm("Bạn có chắc muốn xoá sản phẩm?")) {
        await fetch(`http://localhost:3000/products/${id}`, {
          method: "DELETE",
        });

        setProducts(products.filter((item) => item.id !== id));
      }
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="min-h-screen bg-[#f5f3f1] px-6 py-16">
      {/* TITLE */}
      <div className="text-center mb-14">
        <h1 className="text-5xl font-bold text-black mb-4">Quản Lý</h1>

        <p className="text-gray-500">Quản lý sản phẩm React CRUD</p>
      </div>

      {/* LOADING */}
      {loading && (
        <div className="text-center text-black text-2xl">Loading...</div>
      )}

      {/* EMPTY */}
      {!loading && products.length === 0 && (
        <div className="text-center text-gray-500 text-2xl">
          Không có sản phẩm
        </div>
      )}

      {/* PRODUCT LIST */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {products.map((item: Product) => (
          <div
            key={item.id}
            className="bg-white border border-gray-200 rounded-sm overflow-hidden hover:-translate-y-2 duration-300 flex flex-col justify-between"
          >
            {/* IMAGE */}
            <div className="h-[250px] overflow-hidden">
              <img
                src={item.image}
                alt={item.name}
                className="w-full h-full object-cover hover:scale-110 duration-500"
              />
            </div>

            {/* CONTENT */}
            <div className="p-6 flex flex-col flex-1">
              <div className="flex-1">
                <h2 className="text-black text-2xl font-bold mb-3">
                  {item.name}
                </h2>

                <p className="text-gray-500 mb-4">{item.description}</p>

                <div className="flex items-center justify-between mb-5">
                  <span className="text-black text-xl font-semibold">
                    {item.price} VNĐ
                  </span>

                  <span className="text-gray-500 text-sm">{item.company}</span>
                </div>

                <div className="mb-4">
                  <span className="bg-gray-100 text-gray-700 px-3 py-1 rounded-xl text-sm">
                    {item.category}
                  </span>
                </div>
              </div>

              {/* BUTTONS */}
              <div className="flex gap-3 mt-4">
                {/* DETAIL */}
                <button
                  onClick={() => setSelected(item)}
                  className="flex-1 bg-black hover:bg-gray-800 text-white py-2 rounded-xl"
                >
                  Chi tiết
                </button>

                {/* EDIT */}
                <button className="flex-1 bg-gray-300 hover:bg-gray-400 text-black py-2 rounded-xl">
                  Sửa
                </button>

                {/* DELETE */}
                <button
                  onClick={() => deleteProduct(item.id!)}
                  className="flex-1 bg-red-500 hover:bg-red-600 text-white py-2 rounded-xl"
                >
                  Xóa
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* MODAL DETAIL */}
      {selected && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
          <div className="bg-white w-[400px] rounded-3xl overflow-hidden border border-gray-200">
            {/* IMAGE */}
            <img
              src={selected.image}
              alt={selected.name}
              className="w-full h-[250px] object-cover"
            />

            {/* CONTENT */}
            <div className="p-6">
              <h2 className="text-3xl text-black font-bold mb-4">
                {selected.name}
              </h2>

              <p className="text-gray-500 mb-4">{selected.description}</p>

              <div className="flex justify-between items-center mb-4">
                <span className="text-black text-2xl font-bold">
                  {selected.price} VNĐ
                </span>

                <span className="text-gray-500">{selected.company}</span>
              </div>

              <div className="mb-6">
                <span className="bg-gray-100 text-gray-700 px-3 py-1 rounded-xl text-sm">
                  {selected.category}
                </span>
              </div>

              {/* CLOSE */}
              <button
                onClick={() => setSelected(null)}
                className="w-full bg-black hover:bg-gray-800 text-white py-3 rounded-2xl"
              >
                Đóng
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductList;
