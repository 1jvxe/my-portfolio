import React from "react";
import "./Home.css";
import myPhoto from "../public/myPhoto.png";

export default function Home() {
  return (
    <div className="home-container">
      <div className="home-content">
        <img
          src={myPhoto}
          alt="Abdal-Rahman Profile"
          className="profile-photo"
        />

        <h1>Hello, I'm Abdal-Rahman</h1>

        <p>I'm a Dental Student & Front-End Developer.</p>

        <p className="home-para">Welcome to my personal website!</p>
      </div>
    </div>
  );
}
