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
          <span>Download My Resume (PDF)</span>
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
              <em>B.S. in Computer Science, Minor in Bioinformatics</em> &nbsp;|&nbsp; Sept. 2022 – June 2026
            </p>
            <p>
              <b>Relevant Coursework:</b> Software Engineering, Data Structures, Design &amp; Analysis of Algorithms,
              Databases, Artificial Intelligence, Bioinformatics Algorithms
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
              <li>Built responsive UI with React and Chakra UI for nonprofit tree-care workflows.</li>
              <li>Connected a Next.js frontend to a MongoDB backend for data entry and retrieval.</li>
              <li>Implemented a paginated/scrollable records table with React Hooks and Chakra Table.</li>
              <li>Collaborated across design/dev to ship milestones with clear communication.</li>
            </ul>
          </div>

          <div className={styles.entry}>
            <h3>Bioinformatics Research Assistant — UTI Metadata Prediction</h3>
            <p>
              <em>Cal Poly SLO &nbsp;|&nbsp; Jan. 2025 – Present</em>
            </p>
            <ul>
              <li>Engineered decision-tree models to predict UTI pathogens from 80k+ EHR records.</li>
              <li>Led data cleaning/feature prep in Python (Pandas) to boost model accuracy.</li>
              <li>Explored reproducible pipelines and multi-label evaluation; documented findings.</li>
              <li>Researched genome tooling (e.g., Galaxy Project) to validate predictions.</li>
            </ul>
          </div>

          <div className={styles.entry}>
            <h3>CSU AI Summer Camp — Full Stack Developer</h3>
            <p>
              <em>San Luis Obispo, CA &nbsp;|&nbsp; June 2025 – July 2025</em>
            </p>
            <ul>
              <li>Designed an ETL pipeline (Claude Sonnet) converting transcripts into structured JSON for APIs.</li>
              <li>Developed backend/data infra for a course-planning platform used by students/advisors.</li>
              <li>Built low-latency storage with AWS DynamoDB and documented API contracts.</li>
            </ul>
          </div>
        </section>

        {/* Projects */}
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Projects</h2>

          <div className={styles.entry}>
            <h3>Online Photobooth</h3>
            <p>
              <em>React, TypeScript, Next.js, MongoDB, Tailwind</em>
            </p>
            <ul>
              <li>Implemented live multi-photo sessions with filters, countdowns, and photostrip previews.</li>
              <li>Added 10-minute QR share links via custom Next.js API routes.</li>
              <li>Deployed on Vercel with CI/CD.</li>
            </ul>
          </div>

          <div className={styles.entry}>
            <h3>Pomodoro Productivity App</h3>
            <p>
              <em>React, JavaScript, Azure, GitHub Actions</em>
            </p>
            <ul>
              <li>Timer, to-do list, and calendar with persistent user state via backend API.</li>
              <li>Backend deployed on Microsoft Azure; automated builds/tests with GitHub Actions.</li>
            </ul>
          </div>

          <div className={styles.entry}>
            <h3>2D Open-World Game (Java)</h3>
            <ul>
              <li>Modular OOP architecture with A* pathfinding and robust collision logic.</li>
              <li>Refactored into reusable classes for maintainable AI movement and mechanics.</li>
            </ul>
          </div>

          <div className={styles.entry}>
            <h3>Table Check-In Sensor System</h3>
            <ul>
              <li>Adafruit light/motion sensors for real-time seat occupancy detection.</li>
              <li>Noise-filtering and timer-based logic to reduce false positives.</li>
            </ul>
          </div>
        </section>

                {/* Technical Skills - moved below Experience */}
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Technical Skills</h2>
          <ul className="skill-list">
            <li>
              <b>Languages:</b> Python, Java, TypeScript/JavaScript, C, C++, SQL, HTML/CSS
            </li>
            <li>
              <b>Frameworks &amp; Libraries:</b> React, Next.js, Tailwind CSS, Chakra UI
            </li>
            <li>
              <b>Databases:</b> MongoDB, MySQL, AWS DynamoDB
            </li>
            <li>
              <b>Tools:</b> Git, REST APIs, VS Code, IntelliJ, PyCharm, GitHub Actions, AWS
            </li>
          </ul>
        </section>
      </div>
    </div>
  );
}
