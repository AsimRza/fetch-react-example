import React from "react";
import "./index.css";
import { Outlet } from "react-router-dom";

const About = () => {
  return (
    <div className="about-page">
      <h1>About Us</h1>
      <section className="about-content">
        <p>
          Welcome to our website! We are passionate about creating amazing
          experiences and delivering high-quality content to our users.
        </p>
        <p>
          Our mission is to provide valuable information and connect with people
          who share our interests and values.
        </p>
      </section>
      <Outlet />

      <section className="about-team">
        <h2>Our Team</h2>
        <p>
          We are a dedicated team of developers and designers working together
          to build something great.
        </p>
      </section>
    </div>
  );
};

export default About;
