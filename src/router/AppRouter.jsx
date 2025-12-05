import React from "react";
import { Routes, Route } from "react-router-dom";
import Home from "../pages/Home";
import SlotPage from "../pages/SlotPage";
import NotFound from "../pages/NotFound";
import Header from "../components/Header/Header";
import Footer from "../components/Footer/Footer";

export default function AppRouter() {
  return (
    <>
      <Header />
      <main style={{ minHeight: "calc(100vh - 140px)" }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/slot/:timeId" element={<SlotPage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}
