import { useState } from "react";
import "./App.css";
import { useEffect } from "react";
import { BrowserRouter, Link, Route, Routes } from "react-router-dom";

function Home(props) {
  useEffect(() => {
    fetch("http://localhost:3000/customers")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Network response was not ok");
        }
        return response.json();
      })
      .then((data) => {
        console.log("Fetched customers:", data);
      })
      .catch((error) => {
        console.error("Error fetching users:", error);
      })
      .finally(() => {});
  }, []);

  return <h1>Home</h1>;
}

function AboutUs(props) {
  return <h1>About Us</h1>;
}

function App() {
  return (
    <>
      <BrowserRouter>
        <nav>
          <li>
            <Link to="/" title="Home">
              HOME
            </Link>
          </li>
          <li>
            <Link to="/about-us" title="About Us">
              ABOUT US
            </Link>
          </li>
        </nav>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about-us" element={<AboutUs />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
