import React from "react";
import { Routes, Route } from "react-router-dom";
import Inicio from "./components/Inicio";
import Admin from "./components/Admin";
import Login from "./components/Login";
import Menu from "./components/Menu";

function App() {
  return (
    <div className="container">
      <Menu></Menu>
      <Routes>
        <Route exact path="/" element={<Inicio />}></Route>
        <Route path="/admin" element={<Admin />}></Route>
        <Route path="/login" element={<Login />}></Route>
      </Routes>
    </div>
  );
}

export default App;
