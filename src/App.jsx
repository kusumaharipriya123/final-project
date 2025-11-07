import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./Login";
import Home from "./Home";
import About from "./About";
import Articles from "./Articles";
import Test from "./Test";
import Navbar from "./Navbar";

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route
          path="/home"
          element={
            <>
              <Navbar />
              <Home />
            </>
          }
        />
        <Route
          path="/about"
          element={
            <>
              <Navbar />
              <About />
            </>
          }
        />
        <Route
          path="/articles"
          element={
            <>
              <Navbar />
              <Articles />
            </>
          }
        />
        <Route
          path="/test"
          element={
            <>
              <Navbar />
              <Test />
            </>
          }
        />
      </Routes>
    </Router>
  );
}
