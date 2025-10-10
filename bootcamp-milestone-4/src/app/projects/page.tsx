"use client";

import Image from "next/image";
import styles from "./projects.module.css";

export default function Projects() {
  const projects = [
    {
      title: "Luma Leaf",
      description:
        "An online photobooth that lets users take pictures, drag and drop them into a photostrip, and generate shareable QR links.",
      image: "/projects/luma-leaf.png",
      link: "https://luma-leaf-sepia.vercel.app",
    },
    {
      title: "Boomerang",
      description:
        "A return tracking web app built with Express and React Native to manage refunds and orders efficiently.",
      image: "/projects/boomerang.png",
      link: "https://github.com/tomaseuu/boomerang-app",
    },
    {
      title: "Pomodoro Timer",
      description:
        "A clean productivity timer that helps users focus with adjustable work and break sessions.",
      image: "/projects/pomodoro.png",
      link: "https://github.com/tomaseuu/pomodoro",
    },
    {
      title: "Hack4Impact Project",
      description:
        "Collaborated with a team to build a responsive web platform for the Central Coast Heritage Tree Foundation using React and MongoDB.",
      image: "/projects/hack4impact.png",
      link: "https://hack4impact.org/",
    },
  ];

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Projects</h1>
      <p className={styles.subtitle}>
        A collection of projects that combine creativity, functionality, and impact.
      </p>

      <div className={styles.grid}>
        {projects.map((project, index) => (
          <a
            key={index}
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.card}
          >
            <div className={styles.imageWrapper}>
              <Image
                src={project.image}
                alt={project.title}
                width={500}
                height={300}
                className={styles.projectImage}
              />
            </div>
            <h3 className={styles.projectTitle}>{project.title}</h3>
            <p className={styles.projectDescription}>{project.description}</p>
          </a>
        ))}
      </div>
    </div>
  );
}
