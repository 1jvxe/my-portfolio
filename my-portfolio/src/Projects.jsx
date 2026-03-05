import React from "react";
import "./Projects.css";

const projects = [
  {
    title: "Dental Clinic Website",
    description: "A responsive website for a dental clinic using React & CSS.",
    link: "#",
  },
  {
    title: "Portfolio Website",
    description: "My personal portfolio built with React and Vite.",
    link: "#",
  },
  {
    title: "Front-End Practice App",
    description: "A small project to practice React, JavaScript, and CSS.",
    link: "#",
  },
];

export default function Projects() {
  return (
    <div className="projects-container" id="projects">
      <h2>Projects</h2>
      <div className="projects-grid">
        {projects.map((project, index) => (
          <div className="project-card" key={index}>
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <a href={project.link} target="_blank" rel="noopener noreferrer">
              View Project
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}
