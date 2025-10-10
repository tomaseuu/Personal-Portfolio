"use client";

import Image from "next/image";
import styles from "./projects.module.css";

export default function Projects() {
  const projects = [
    {
      title: "Luma Leaf",
      description:
        "(STILL ONGOING) An online photobooth that lets users take pictures, drag and drop them into a photostrip, and generate shareable QR links.",
      image: "/luma-leaf.png",
      link: "https://luma-leaf-sepia.vercel.app",
    },
    {
      title: "Boomerang",
      description:
        " (STILL ONGOING) A return tracking web app built with Express and React Native to manage refunds and orders efficiently.",
      image: "/boomerang.png",
      link: "https://github.com/tomaseuu/boomerang-app",
    },
    {
      title: "Pomodoro Timer",
      description:
        "A clean productivity timer that helps users focus with adjustable work and break sessions.",
      image: "/pomodoro.png",
      link: "https://github.com/tomaseuu/focus-fruit",
    },
    {
      title: "Hack4Impact Project",
      description:
        "Collaborated with a team to build a responsive web platform for the Central Coast Heritage Tree Foundation using React and MongoDB. Check out their website and click on (Heritage Tree Inventory)! Once you sign up, you will be able to see our updates!",
      image: "/hack4impact.png",
      link: "https://centralcoastheritagetreefoundation.org/",
    },
    {
      title: "Into the Mind - 2D Game",
      description:
        "A personal 2D Java pixel world game built with Processing, where characters like wizards, dragons, and a K-pop hero interact to reflect emotions and healing through gameplay.",
      image: "/into-the-mind.png",
      link: "https://github.com/tomaseuu/into-the-mind-pixelworld",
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
