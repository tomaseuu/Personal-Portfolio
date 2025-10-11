"use client";

import Image from "next/image";
import { useEffect } from "react";
import styles from "./home.module.css";

export default function Home() {
  useEffect(() => {
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const Typed = require("typed.js");
    new Typed("#typed", {
      strings: [
        "Hi, I'm Thomas!",
        "A Creative Developer.",
        "Welcome to My Site!",
        "I love Learning",
        "I love Coding",
        "An aspiring Software Engineer",
      ],
      typeSpeed: 60,
      backSpeed: 30,
      loop: true,
    });
  }, []);

  return (
    <div className={styles.page}>
      <div className={styles.about}>
        <div className={styles.pictureBio}>
          <div className={styles.aboutImage}>
            <Image
              src="/thomas-headshot.JPEG"
              alt="Thomas Le Image"
              width={300}
              height={300}
              className={styles.thomasImage}
            />
          </div>
          <div className={styles.aboutText}>
            <h1>
              <span id="typed"></span>
            </h1>
            <p>
              Rising senior in Computer Science at Cal Poly San Luis Obispo who loves learning, creating, and bringing ideas to life through code.
              I am driven by curiosity and a desire to build things that feel thoughtful, personal, and fun!
            </p>
          </div>
        </div>
      </div>

      <div className={styles.sectionBox}>
        <div className={styles.infoCard}>
          <h3>About Me</h3>
          <p>
            Hello, <strong>I am Thomas Le</strong>, fascinated by how small ideas evolve from a sketch on paper to something people can interact with and enjoy. 
            What excites me most is the journey, such as <strong>exploring new tools</strong>, <strong>iterating on design</strong>, and <strong>collaborating with people</strong> who care 
            about making technology feel thoughtful and human. Every project teaches me a little more about how <strong>creativity</strong> and code 
            come together to make something meaningful. I see every idea as a story waiting to be told, built through<strong>trial, error, 
            and curiosity</strong>. Whether it is a personal experiment or a collaborative project, I aim to create things that feel genuine, 
            purposeful, and a little bit unexpected.
          </p>
        </div>

        <div className={styles.infoCard}>
          <h3>Hobbies</h3>
          <p>
            In my free time, I love diving into things that fuel my creativity and keep me grounded. 
            Whether it is <strong>reading a good book, hitting the gym, playing pickleball, or editing videos for my YouTube channel</strong>, 
            I am always finding new ways to express myself and grow.  
            <strong>Video editing</strong> is where a lot of my creativity shines. I love turning everyday moments into stories worth sharing. 
            Lately, I have also been getting into <strong>self-help books</strong> with the goal of always <strong>becoming a better version of myself everyday</strong>. 
            And when I need to unwind, you will probably find me watching a good Korean drama or catching up on One Piece, 
            with a Pinterest board full of inspiration open somewhere in the background.

          </p>
        </div>

        <div className={styles.infoCard}>
          <h3>Skills</h3>
        <ul className={styles.skillsGrid}>
            {[
              { name: "AWS", src: "/logos/aws.svg" },
              { name: "Chakra UI", src: "/logos/chakraui.svg" },
              { name: "CSS", src: "/logos/css.svg" },
              { name: "Git", src: "/logos/git.svg" },
              { name: "HTML", src: "/logos/html.svg" },
              { name: "Java", src: "/logos/java.svg" },
              { name: "JavaScript", src: "/logos/javascript.svg" },
              { name: "Microsoft Tools", src: "/logos/microsoft.svg" },
              { name: "MongoDB", src: "/logos/mongodb.svg" },
              { name: "MySQL", src: "/logos/mysql.svg" },
              { name: "Next.js", src: "/logos/nextdotjs.svg" },
              { name: "Python", src: "/logos/python.svg" },
              { name: "React", src: "/logos/react.svg" },
              { name: "SQL", src: "/logos/sql.svg" },
              { name: "Tailwind CSS", src: "/logos/tailwindcss.svg" },
              { name: "TypeScript", src: "/logos/typescript.svg" },
            ].map((skill) => (
              <li key={skill.name} className={styles.skillItem}>
                <Image
                  src={skill.src}
                  alt={skill.name}
                  width={30}
                  height={30}
                  className={styles.icon}
                />
                <span>{skill.name}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
