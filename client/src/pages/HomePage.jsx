import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "../api/axios";

function HomePage() {
  const [products, setProducts] = useState([]);
  const [isError, setIsError] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const getProducts = async () => {
    try {
      setIsError(false);
      setIsLoading(true);
      const results = await axios.get("/products");
      setProducts(results.data.data);
      setIsLoading(false);
    } catch (error) {
      console.error(error);
      setIsError(true);
      setIsLoading(false);
    }
  };

  const handleDelete = async (id) => {
    console.log("handleDelete called for ID:", id);
    if (!window.confirm("คุณต้องการลบสินค้านี้ใช่หรือไม่?")) {
      return;
    }
    try {
      const response = await axios.delete(`/products/${id}`);
      console.log("Delete response:", response.data);
      getProducts();
    } catch (error) {
      console.error("Failed to delete product:", error);
      alert("เกิดข้อผิดพลาดในการลบสินค้า: " + (error.response?.data?.message || error.message));
    }
  };

  useEffect(() => {
    getProducts();
  }, []);

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-4xl md:text-5xl font-black text-mahoganyBorder tracking-tight">Products</h1>
        <button
          onClick={() => navigate("/product/create")}
          className="bg-primaryRed text-white font-bold py-3 px-6 rounded-2xl border-2 border-mahoganyBorder shadow-[4px_4px_0px_0px_rgba(61,28,26,1)] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_0px_rgba(61,28,26,1)] transition-all duration-150 cursor-pointer"
        >
          Create Product
        </button>
      </div>

      {isLoading && (
        <div className="bg-creamPeach border-2 border-mahoganyBorder p-8 rounded-2xl text-center shadow-md">
          <p className="text-xl font-bold text-mahoganyBorder animate-pulse">กำลังโหลดสินค้า...</p>
        </div>
      )}

      {isError && (
        <div className="bg-red-50 border-2 border-red-500 p-6 rounded-2xl text-center shadow-md">
          <p className="text-xl font-bold text-red-700">เกิดข้อผิดพลาดในการโหลดข้อมูลสินค้า</p>
          <button
            onClick={getProducts}
            className="mt-4 bg-primaryRed text-white py-2 px-6 rounded-xl border border-mahoganyBorder font-semibold hover:bg-opacity-95"
          >
            ลองอีกครั้ง
          </button>
        </div>
      )}

      {!isLoading && !isError && products.length === 0 && (
        <div className="bg-creamPeach border-2 border-mahoganyBorder p-8 rounded-2xl text-center shadow-md">
          <p className="text-lg font-medium text-mahoganyBorder">ยังไม่มีสินค้าในระบบ</p>
        </div>
      )}

      <div className="flex flex-col gap-6">
        {products.map((product) => {
          return (
            <div
              key={product.id}
              className="bg-creamPeach border-2 border-mahoganyBorder rounded-3xl p-6 flex flex-col sm:flex-row gap-6 relative shadow-[6px_6px_0px_0px_rgba(61,28,26,1)] transition-transform hover:-translate-y-1 duration-200"
            >
              <div className="w-full sm:w-48 h-48 rounded-2xl overflow-hidden border-2 border-mahoganyBorder bg-white flex items-center justify-center shrink-0">
                <img
                  src={product.image || product.imageUrl || "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500"}
                  alt={product.name}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.target.src = "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500";
                  }}
                />
              </div>
              <div className="flex flex-col justify-between py-1 flex-grow">
                <div>
                  <h2 className="text-2xl font-bold text-mahoganyBorder">{product.name}</h2>
                  <p className="text-xl font-extrabold text-primaryRed mt-1">
                    ฿{product.price.toLocaleString()}
                  </p>
                  <p className="text-gray-700 mt-2 text-sm leading-relaxed line-clamp-3">
                    {product.description}
                  </p>
                </div>
                <div className="flex gap-3 mt-4">
                  <button
                    onClick={() => navigate(`/product/view/${product.id}`)}
                    className="bg-white border-2 border-mahoganyBorder text-mahoganyBorder py-2 px-5 rounded-xl font-bold hover:bg-slate-100 transition-colors text-sm cursor-pointer"
                  >
                    View
                  </button>
                  <button
                    onClick={() => navigate(`/product/edit/${product.id}`)}
                    className="bg-mahoganyBorder border-2 border-mahoganyBorder text-white py-2 px-5 rounded-xl font-bold hover:bg-opacity-90 transition-colors text-sm cursor-pointer"
                  >
                    Edit
                  </button>
                </div>
              </div>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handleDelete(product.id);
                }}
                className="absolute -top-3 -right-3 w-8 h-8 rounded-full border-2 border-mahoganyBorder bg-primaryRed text-white flex items-center justify-center font-bold shadow-md hover:bg-red-700 hover:scale-105 active:scale-95 transition-all cursor-pointer z-20"
                title="Delete Product"
              >
                ×
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default HomePage;
