import React from "react";
import { Link } from "react-router";
import "./NotFound.css";

const NotFound = () => {
  return (
    <div className="not-found">
      <h1>404</h1>
      <h2>Səhifə Tapılmadı</h2>
      <p>Axtardığınız səhifə mövcud deyil və ya silinib.</p>
      <Link to="/" className="home-button">
        Ana Səhifəyə Qayıt
      </Link>
    </div>
  );
};

export default NotFound;
