import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./App.css";
import Navbar from "./component/Navbar";
import Footer from "./component/Footer";
import Home from "./pages/Home";
import Shop from "./pages/Shop";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import { useState } from "react";
import Order from "./pages/Order"
import FilterData from "./pages/FilterData";
import ProductDetails from "./pages/ProductDetails";
function App() {
  const [order , setOrder] = useState(null)
  return (
    <>
    <BrowserRouter>
       <Navbar />
       <Routes>

            <Route path="/" element={<Home />} />
            <Route path="/shop" element={<Shop />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/checkout" element={<Checkout setOrder={setOrder}/>} />
            <Route path="/order-comfirmation" element={<Order order={order}/>} />
            <Route path="/filter-data" element={<FilterData/>} />
            <Route path="/product/:id" element={<ProductDetails/>} />



            

         
        </Routes>
       <Footer />
     </BrowserRouter>
    </>
  );
}

export default App;
