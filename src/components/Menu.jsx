import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { auth } from "../firebaseconfig";
import { onAuthStateChanged } from "firebase/auth";

const Menu = () => {
  const navigate = useNavigate();
  const [usuario, setUsuario] = useState(null);

  useEffect(() => {
    onAuthStateChanged(auth, (user) => {
      if (user) {
        setUsuario(user.email);
        console.log(user);
      } else {
        setUsuario(null);
        console.log("No hay usuario logueado");
      }
    });
  }, []);

  const CerrarSesion = async () => {
    auth.signOut();
    setUsuario(null);
    navigate("/login");
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <ul className="navbar-nav mr-auto">
        <li className="nav-item">
          <Link className="nav-link" to="/">
            Inicio
          </Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link" to="/admin">
            Admin
          </Link>
        </li>
        <li className="nav-item">
          {!usuario ? (
            <Link className="nav-link" to="/login">
              Login
            </Link>
          ) : (
            <span></span>
          )}
        </li>
      </ul>
      {usuario ? (
        <button onClick={CerrarSesion} className="btn btn-danger ms-auto mr-2">
          Cerrar sesión
        </button>
      ) : (
        <span></span>
      )}
    </nav>
  );
};

export default Menu;
