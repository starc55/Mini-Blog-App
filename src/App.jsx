import React from "react";
import "./App.css";
import { ThemeProvider, useTheme } from "./context/ThemeContext";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import PostDetail from "./pages/PostDetail";

function Layout() {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className={theme === "dark" ? "app dark" : "app"}>
      <nav className="navbar">
        <Link to="/">Home</Link>
        <button onClick={toggleTheme}>
          Toggle {theme === "dark" ? "Light" : "Dark"}
        </button>
      </nav>

      <div className="content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/post/:id" element={<PostDetail />} />
        </Routes>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <Router>
        <Layout />
      </Router>
    </ThemeProvider>
  );
}
