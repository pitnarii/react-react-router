import CreateProductForm from "../components/CreateProductForm";
import {BrowserRouter, Routes, Route, Link, useNavigate} from "react-router-dom";

function CreateProductPage() {
  const navigate = useNavigate();
  const handleSubmit = (e) => {
    e.preventDefault();
    navigate("/")
  };
  return (
    <div>
      <h1>Create Product Page</h1>
      <CreateProductForm onSubmit={handleSubmit}/>
      <button onClick={() => navigate("/")}>Back to Home</button>
    </div>
  );
}

export default CreateProductPage;
