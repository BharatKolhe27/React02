import { Routes, Route } from "react-router-dom";
import Accordian from "./components/accordian";
import LoadMoreData from "./load-more-data";
import Products from "./components/accordian/pages/Products";

import "./App.css";

function App() {

  console.log("kya re kya dekh rha hai ")
  return (
    
    <Routes>
      <Route path="/" element={<Accordian />} />
      
      <Route path="/products" element={<LoadMoreData />} />
      <Route path="/products22" element={<Products />} />

    </Routes>
  );
}

export default App;
