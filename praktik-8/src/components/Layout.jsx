import React from "react";
import { Outlet } from "react-router-dom";
import Navigation from "./Navigation";

const Layout = () => {
  return (
    <>
      <Navigation />
      <main className="main-content">
        <Outlet />
      </main>
      <footer className="footer">
        &copy; 2024 My React App. Pertemuan 8 - React Router
      </footer>
    </>
  );
};

export default Layout;
