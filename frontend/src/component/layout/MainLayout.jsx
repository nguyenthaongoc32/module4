import React from "react";
import NavBar from "../layout/Navbar";
import Footer from "../layout/Footer";

const MainLayout = ({ children }) => {
  return (
    <div className="min-h-screen bg-white">
      <NavBar />
      <main>{children}</main>
      <Footer />
    </div>
  );
};

export default MainLayout;