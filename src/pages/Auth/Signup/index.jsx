import React, { useState } from "react";
import { Link } from "react-router";
import { ROUTES_LINK } from "../../../consts";
import "./index.css";

const Signup = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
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
    if (formData.password !== formData.confirmPassword) {
      alert("Şifrələr uyğun gəlmir!");
      return;
    }
    console.log("Signup submitted:", formData);
    alert("Qeydiyyat uğurla tamamlandı!");
  };

  return (
    <>
      <h1>Qeydiyyat</h1>
      <form className="auth-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="name">Ad Soyad</label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Adınız Soyadınız"
            required
          />
        </div>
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
        <div className="form-group">
          <label htmlFor="confirmPassword">Şifrəni Təsdiqlə</label>
          <input
            type="password"
            id="confirmPassword"
            name="confirmPassword"
            value={formData.confirmPassword}
            onChange={handleChange}
            placeholder="••••••••"
            required
          />
        </div>
        <button type="submit">Qeydiyyatdan keç</button>
      </form>
      <p className="auth-switch">
        Artıq hesabınız var? <Link to={ROUTES_LINK.LOGIN}>Daxil ol</Link>
      </p>
    </>
  );
};

export default Signup;
