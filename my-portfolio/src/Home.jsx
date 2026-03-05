import React from "react";
import "./Home.css";

export default function Home() {
  return (
    <div className="home-container">
      <div className="home-content">
        <img
          src="/src/assets/IMG_4797.jpg"
          alt="Abdal-Rahman"
          className="profile-photo"
        />

        <h1>Hello, I'm Abdal-Rahman</h1>

        <p>I'm a Dental Student & Front-End Developer.</p>

        <p className="home-para">Welcome to my personal website!</p>
      </div>
    </div>
  );
}
