import React, { useState } from "react";
import { Link } from "react-router";
import { ROUTES_LINK } from "../../../consts";
import "./index.css";

const Login = () => {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Login submitted:", formData);
    alert("Daxil oldunuz!");
  };

  return (
    <>
      <h1>Daxil ol</h1>
      <form className="auth-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="email">Email</label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="email@example.com"
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="password">Şifrə</label>
          <input
            type="password"
            id="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            placeholder="••••••••"
            required
          />
        </div>
        <button type="submit">Daxil ol</button>
      </form>
      <p className="auth-switch">
        Hesabınız yoxdur? <Link to={ROUTES_LINK.SIGNUP}>Qeydiyyatdan keç</Link>
      </p>
    </>
  );
};

export default Login;
