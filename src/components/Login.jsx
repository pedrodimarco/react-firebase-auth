import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { auth } from "../firebaseconfig";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
} from "firebase/auth";

const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const [msgError, setMsgError] = useState(null);

  const RegistrarUsuario = async (e) => {
    e.preventDefault();
    try {
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        email,
        pass
      );
      const user = userCredential.user;
      alert("Usuario creado:", user);
      navigate("/");
    } catch (error) {
      console.log(error);
      if (error.code == "auth/invalid-email") {
        setMsgError("Formato de email incorrecto");
      }
      if (error.code == "auth/weak-password") {
        setMsgError("Contraseña debe tener al menos 6 caracteres");
      }
    }
  };

  const IniciarSesion = async () => {
    try {
      const userCredential = await signInWithEmailAndPassword(
        auth,
        email,
        pass
      );
      const user = userCredential.user;
      console.log("Usuario logueado:", user);
      navigate("/");
      return user;
    } catch (error) {
      if (error.code == "auth/wrong-password")
        setMsgError("Password incorrecta");
    }
  };

  return (
    <div className="row mt-5">
      <div className="col"></div>
      <div className="col">
        <form onSubmit={RegistrarUsuario} className="form-group">
          <input
            className="form-control"
            type="email"
            placeholder="Email"
            onChange={(e) => {
              setEmail(e.target.value);
            }}
          />
          <input
            className="form-control mt-4"
            type="password"
            placeholder="Password"
            onChange={(e) => {
              setPass(e.target.value);
            }}
          />
          <input
            className="btn btn-dark btn-block mt-4 w-100"
            type="submit"
            value="Registrar"
          ></input>
        </form>
        <button
          onClick={IniciarSesion}
          className="btn btn-success btn-block mt-4 w-100"
        >
          Iniciar Sesión
        </button>
        {msgError ? (
          <div className="alert alert-danger">{msgError}</div>
        ) : (
          <span></span>
        )}
      </div>
      <div className="col"></div>
    </div>
  );
};

export default Login;
