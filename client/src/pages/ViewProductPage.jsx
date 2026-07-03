import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "../api/axios";

function ViewProductPage() {
  const { productId } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        const response = await axios.get(`/products/${productId}`);
        setProduct(response.data.data);
      } catch (err) {
        console.error(err);
        if (err.response && err.response.status === 404) {
          setError("ไม่พบสินค้า");
        } else {
          setError("ไม่สามารถโหลดรายละเอียดสินค้าได้");
        }
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [productId]);

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-black text-mahoganyBorder tracking-tight">Product Detail</h1>
        <button
          onClick={() => navigate("/")}
          className="bg-white text-mahoganyBorder border-2 border-mahoganyBorder font-bold py-2 px-5 rounded-xl hover:bg-slate-100 transition-colors cursor-pointer text-sm"
        >
          Back to Home
        </button>
      </div>

      {loading && (
        <div className="bg-creamPeach border-2 border-mahoganyBorder p-8 rounded-2xl text-center shadow-md">
          <p className="text-xl font-bold text-mahoganyBorder animate-pulse">กำลังโหลดรายละเอียดสินค้า...</p>
        </div>
      )}

      {error && !loading && (
        <div className="bg-red-50 border-2 border-red-500 p-6 rounded-2xl text-center shadow-md">
          <p className="text-xl font-bold text-red-700">{error}</p>
          <button
            onClick={() => navigate("/")}
            className="mt-4 bg-primaryRed text-white py-2 px-6 rounded-xl border border-mahoganyBorder font-semibold hover:bg-opacity-95"
          >
            กลับสู่หน้าหลัก
          </button>
        </div>
      )}

      {!loading && !error && product && (
        <div className="bg-creamPeach border-2 border-mahoganyBorder rounded-3xl p-8 md:p-10 flex flex-col md:flex-row gap-8 shadow-[8px_8px_0px_0px_rgba(61,28,26,1)]">
          <div className="w-full md:w-80 h-80 rounded-2xl overflow-hidden border-2 border-mahoganyBorder bg-white flex items-center justify-center shrink-0">
            <img
              src={product.image || product.imageUrl || "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500"}
              alt={product.name}
              className="w-full h-full object-cover"
              onError={(e) => {
                e.target.src = "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500";
              }}
            />
          </div>
          <div className="flex flex-col justify-between py-2 flex-grow">
            <div>
              <h2 className="text-3xl md:text-4xl font-extrabold text-mahoganyBorder mb-2">{product.name}</h2>
              <p className="text-2xl md:text-3xl font-black text-primaryRed mb-6">
                ฿{product.price.toLocaleString()}
              </p>
              
              <div className="border-t-2 border-dashed border-mahoganyBorder/20 pt-6">
                <h3 className="text-lg font-bold text-mahoganyBorder mb-2">Description</h3>
                <p className="text-gray-700 leading-relaxed whitespace-pre-line">
                  {product.description || "ไม่มีรายละเอียดเพิ่มเติมสำหรับสินค้านี้"}
                </p>
              </div>
            </div>
            
            <div className="mt-8 flex gap-4">
              <button
                onClick={() => navigate(`/product/edit/${product.id}`)}
                className="bg-mahoganyBorder border-2 border-mahoganyBorder text-white py-3 px-8 rounded-xl font-bold hover:bg-opacity-90 transition-colors cursor-pointer text-base"
              >
                Edit Product
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default ViewProductPage;
