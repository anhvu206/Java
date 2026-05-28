import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import heroImg from "./assets/hero.png";
import "./App.css";
import Header from "./components/Header";
import Homepage from "./pages/Homepage";
import Footer from "./components/Footer";
import Register from "./pages/Register";
import { Route, Routes } from "react-router-dom";
import TestStale from "./pages/TestStale";
import Productlist from "./pages/ProductList";

function App() {
  return (
    <div>
      <Header></Header>
      {/* <TestStale></TestStale> */}
      <Routes>
        <Route path="/" element={<Homepage></Homepage>}></Route>
        <Route path="/register" element={<Register></Register>}></Route>
        <Route path="/products" element={<Productlist />} />
      </Routes>
      <Footer></Footer>
    </div>
  );
}
export default App;
