import { useNavigate } from "react-router-dom";
import CreateProductForm from "../components/CreateProductForm";

function CreateProductPage() {
  const navigate = useNavigate();

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-black text-mahoganyBorder tracking-tight">Create Product</h1>
        <button
          onClick={() => navigate("/")}
          className="bg-white text-mahoganyBorder border-2 border-mahoganyBorder font-bold py-2 px-5 rounded-xl hover:bg-slate-100 transition-colors cursor-pointer text-sm"
        >
          Back to Home
        </button>
      </div>
      <CreateProductForm />
    </div>
  );
}

export default CreateProductPage;
