import "./App.css";
import { BrowserRouter as Browser, Routes, Route } from "react-router-dom";
import HomePage from "./pages/HomePage";
import CreateProductPage from "./pages/CreateProductPage";
import EditProductPage from "./pages/EditProductPage";
import ViewProductPage from "./pages/ViewProductPage";


function App() {
  return (
    <Browser>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/create-product" element={<CreateProductPage />} />
        <Route path="/edit-product/:id" element={<EditProductPage />} />
        <Route path="/view-product/:id" element={<ViewProductPage />} />
       
      </Routes>
    </Browser>
  );
}

export default App;
