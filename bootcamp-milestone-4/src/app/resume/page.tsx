import Image from "next/image";
import Link from "next/link";
import styles from "./resume.module.css";

export default function Resume() {
  return (
    <div className={styles.resumeBody}>
      <h1 className={styles.pageTitle}>Resume</h1>

      {/* Download */}
      <div className={styles.downloadSection}>
        <a
          href="/thomas_resume.pdf"
          className={styles.downloadButton}
          download="thomas_resume.pdf"
          type="application/pdf"
          aria-label="Download PDF resume"
        >
          <Image
            src="/download-icon.png"
            alt=""
            width={32}
            height={32}
            className="icon"
          />
          <span>Download My Full Resume Here (PDF)</span>
        </a>
      </div>

      <div className={styles.resume}>
        {/* Header */}
        <section className={styles.header}>
          <h2>Thomas Dinh Le</h2>
          <p>
            (626)-412-7631 &nbsp;|&nbsp;
            <a href="mailto:lethomas998@gmail.com">lethomas998@gmail.com</a>
            &nbsp;|&nbsp;
            <Link
              href="https://www.linkedin.com/in/thomasle998"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
            </Link>
            &nbsp;|&nbsp;
            <Link
              href="https://github.com/tomaseuu"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </Link>
            &nbsp;|&nbsp;
            <Link
              href="https://builtbythomasle.vercel.app"
              target="_blank"
              rel="noopener noreferrer"
            >
              Portfolio
            </Link>
          </p>
        </section>

        {/* Education */}
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Education</h2>
          <div className={styles.entry}>
            <h3>California Polytechnic State University, San Luis Obispo</h3>
            <p>
              <em>B.S. in Computer Science, Minor in Bioinformatics</em>
              &nbsp;|&nbsp; Sept. 2022 – June 2026
            </p>
            <p>
              <b>Relevant Coursework:</b> Software Engineering, Data Structures, Design &amp;
              Analysis of Algorithms, Databases, Artificial Intelligence, Bioinformatics
            </p>
          </div>
        </section>

        {/* Experience */}
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Experience</h2>

          <div className={styles.entry}>
            <h3>Hack4Impact — Full Stack Developer</h3>
            <p>
              <em>Cal Poly SLO &nbsp;|&nbsp; Oct. 2024 – Present</em>
            </p>
            <ul>
              <li>Developed a responsive website for the Central Coast Heritage Tree Foundation using React and Chakra UI.</li>
              <li>Connected a Next.js frontend with a MongoDB backend to manage tree inventory data.</li>
              <li>Built a dynamic data table with React Hooks for smooth browsing and editing of hundreds of tree records.</li>
              <li>Collaborated with designers and developers to meet deadlines with clear communication and attention to detail.</li>
            </ul>
          </div>

          <div className={styles.entry}>
            <h3>Bioinformatics Research Assistant — UTI Metadata Prediction</h3>
            <p>
              <em>Cal Poly SLO &nbsp;|&nbsp; Jan. 2025 – Present</em>
            </p>
            <ul>
              <li>Engineered decision-tree models to predict UTI pathogens from 80k+ patient medical records.</li>
              <li>Led data cleaning and feature preparation to improve model performance and reproducibility.</li>
              <li>Integrated multi-label learning pipelines and automated runs through scripted APIs.</li>
              <li>Researched genome analysis tools (e.g., Galaxy Project) to enhance prediction accuracy and documentation.</li>
            </ul>
          </div>

          <div className={styles.entry}>
            <h3>CSU AI Summer Camp — Full Stack Developer</h3>
            <p>
              <em>San Luis Obispo, CA &nbsp;|&nbsp; June 2025 – July 2025</em>
            </p>
            <ul>
              <li>Designed and deployed an ETL pipeline (Claude Sonnet) to convert transcripts into structured JSON for APIs.</li>
              <li>Developed backend infrastructure for a course-planning tool serving students and academic advisors.</li>
              <li>Created databases and APIs using AWS DynamoDB for scalable, low-latency storage.</li>
              <li>Improved platform accessibility for first-generation CSU students by reducing information friction.</li>
            </ul>
          </div>
        </section>

        {/* Projects */}
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Technical Projects</h2>

          <div className={styles.entry}>
            <h3>Online Photobooth</h3>
            <p><em>React, TypeScript, Next.js, Tailwind</em></p>
            <ul>
              <li>Built front-end architecture for photo capture, countdowns, and real-time rendering.</li>
              <li>Implemented session-based storage and dynamic photostrip generation.</li>
              <li>Added temporary QR share links for secure short-term access and better sharing UX.</li>
            </ul>
          </div>

          <div className={styles.entry}>
            <h3>Boomerang Refund Tracker App</h3>
            <p><em>React Native, Expo, TypeScript</em></p>
            <ul>
              <li>Collaborated on a mobile refund-tracking app using Google’s official Gmail API.</li>
              <li>Built “Refunds” and “More Item Info” pages aligned to Figma, refining cross-platform styles.</li>
              <li>Contributed to dashboard integration and Git branching workflows.</li>
            </ul>
          </div>

          <div className={styles.entry}>
            <h3>Cancer and Graph Theory</h3>
            <p><em>Python, NetworkX, NumPy, SciPy</em></p>
            <ul>
              <li>Modeled protein–protein interaction networks to study oncogene connectivity in kidney cancer datasets.</li>
              <li>Applied graph diffusion / RWR to surface potential hidden cancer driver genes with significance testing.</li>
              <li>Predicted candidate tumor-related genes via network proximity and graph randomization.</li>
            </ul>
          </div>

          <div className={styles.entry}>
            <h3>Pomodoro Productivity Web Development</h3>
            <p><em>React, JavaScript, Azure, GitHub Actions</em></p>
            <ul>
              <li>Built a Pomodoro app with task tracking, timers, and persistent user sessions via APIs.</li>
              <li>Set up CI/CD on Azure with automated builds/tests using GitHub Actions.</li>
              <li>Improved responsiveness and API reliability through debugging and refactoring.</li>
            </ul>
          </div>

          <div className={styles.entry}>
            <h3>2D Open-World Game Development</h3>
            <p><em>Java</em></p>
            <ul>
              <li>Implemented tile-based movement, A* pathfinding, and robust collision handling.</li>
              <li>Refactored into modular OOP classes for scalability and maintainability.</li>
            </ul>
          </div>
        </section>

        {/* Skills */}
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Skills</h2>
          <ul className="skill-list">
            <li><b>Languages:</b> Python, Java, TypeScript, JavaScript, C, SQL</li>
            <li>
              <b>Tools:</b> React, Next.js, HTML/CSS, Tailwind CSS, Chakra UI, REST APIs, MongoDB, MySQL, Git, AWS, Claude Sonnet
            </li>
          </ul>
        </section>
      </div>
    </div>
  );
}
