
import "./App.css";

function App() {
  return (
    <div className="portfolio">

      {/* =========================
          Navigation
      ========================= */}
      <nav className="navbar">
        <h2 className="logo">Avinash</h2>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#education">Education</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      {/* =========================
          Hero Section
      ========================= */}
      <section id="home" className="hero">

        <div className="hero-content">

          <p className="hello">Hello, I'm</p>

          <h1>Avinash Magar</h1>

          <h2>Information Science Engineering Student</h2>

          <p className="description">
  I am an Information Science Engineering student passionate about
  Artificial Intelligence, Machine Learning, and software development.
  I enjoy building practical applications, exploring modern technologies,
  and solving real-world problems through code.
</p>

          <div className="hero-buttons">

            <a href="#projects" className="btn primary-btn">
              View My Projects
            </a>

            <a href="#contact" className="btn secondary-btn">
              Contact Me
            </a>

          </div>

        </div>

      </section>

      {/* =========================
          About Section
      ========================= */}
      <section id="about" className="about-section">

        <div className="about-container">

          <div className="about-text">

            <p className="section-label">ABOUT ME</p>

            <h2>Who I Am</h2>

            <p>
              I am an Information Science Engineering student with a strong
              interest in software development and modern technologies.
            </p>

            <p>
              I enjoy learning new technologies, developing projects and
              solving real-world problems through technology.
            </p>

            <p>
              My goal is to continuously improve my technical skills and
              build practical applications that are useful and meaningful.
            </p>

          </div>

          <div className="about-card">

            <h3>🎓 Education</h3>

            <p>Information Science & Engineering</p>

            <p>Engineering Student</p>

          </div>

        </div>

      </section>

      

{/* =========================
    Skills Section
========================= */}
<section id="skills" className="skills-section">

  <div className="skills-container">

    <p className="section-label">MY SKILLS</p>

    <h2>Technologies & Skills</h2>

    <p className="projects-intro">
      My technical skills and tools that I use to build
      applications, develop AI solutions and solve problems.
    </p>

    <div className="skills-grid">

      {/* Box 1: Programming & Core CS */}
      <div className="skill-card">
        <h3>Programming & Core CS</h3>

        <div className="project-tech">
          <span>Java</span>
          <span>Python</span>
          <span>JavaScript</span>
          <span>Data Structures</span>
          <span>Object-Oriented Programming</span>
          <span>Software Design</span>
        </div>
      </div>

      {/* Box 2: Web Development & Backend */}
      <div className="skill-card">
        <h3>Web Development & Backend</h3>

        <div className="project-tech">
          <span>React.js</span>
          <span>Node.js</span>
          <span>Express.js</span>
          <span>FastAPI</span>
          <span>REST APIs</span>
          <span>Back-End Development</span>
          <span>Postman API</span>
        </div>
      </div>

      {/* Box 3: AI & Machine Learning */}
      <div className="skill-card">
        <h3>AI, Machine Learning & Data Science</h3>

        <div className="project-tech">
          <span>Machine Learning</span>
          <span>ML Algorithms</span>
          <span>Natural Language Processing</span>
          <span>RAG</span>
          <span>NumPy</span>
          <span>Pandas</span>
        </div>
      </div>

      {/* Box 4: Tools & Systems */}
      <div className="skill-card">
        <h3>Tools & Systems</h3>

        <div className="project-tech">
          <span>SQL</span>
          <span>Git</span>
          <span>GitHub</span>
          <span>Systems Design</span>
          <span>Software Infrastructure</span>
          <span>Software Engineering</span>
        </div>
      </div>

    </div>

  </div>

</section>

      {/* =========================
          Projects Section
      ========================= */}
      <section id="projects" className="projects-section">

        <div className="projects-container">

          <p className="section-label">MY PROJECTS</p>

          <h2>Projects I've Built</h2>

          <p className="projects-intro">
            I build practical applications to solve real-world problems
            and continuously improve my software development skills.
          </p>

          <div className="projects-grid">

            {/* AgentWatch Project */}
            <div className="project-card">

              <h3>AgentWatch – AI Agent Observability Platform</h3>

              <p>
                A full-stack AI observability platform designed to monitor,
                track and evaluate AI agent executions and
                Retrieval-Augmented Generation (RAG) pipelines.
              </p>

              <h4>Key Features</h4>

              <ul>
                <li>AI Agent Execution Monitoring</li>
                <li>Trace Tracking and Performance Analytics</li>
                <li>LLM Evaluation</li>
                <li>RAG Document Upload and Retrieval</li>
                <li>Automated Evaluation Metrics</li>
              </ul>

              <div className="project-tech">
                <span>Python</span>
                <span>FastAPI</span>
                <span>React.js</span>
                <span>PostgreSQL</span>
                <span>SQLAlchemy</span>
                <span>ChromaDB</span>
                <span>Groq API</span>
                <span>RAG</span>
              </div>

              <p className="project-status">
                ✅ Completed & Deployed
              </p>

              <div className="hero-buttons">

                <a
                  href="https://github.com/avimagar9611-rgb/ai-agent-observability-platform"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn primary-btn"
                >
                  GitHub Repository
                </a>

              </div>

            </div>

          </div>

        </div>

      </section>

      {/* =========================
          Education Section
      ========================= */}
      <section id="education" className="education-section">

        <div className="education-container">

          <p className="section-label">MY EDUCATION</p>

          <h2>Education</h2>

          <div className="education-card">

            <div className="education-icon">
              🎓
            </div>

            <div className="education-content">

              <h3>B.E. Information Science & Engineering</h3>

              <p className="college-name">
                AMC Engineering College
              </p>

              <p>University: VTU</p>

              <p>Currently studying: 7th Semester</p>

              <p>Expected Graduation: 2027</p>

            </div>

          </div>

        </div>

      </section>

      {/* =========================
          Contact Section
      ========================= */}
      <section id="contact" className="contact-section">

        <div className="contact-container">

          <p className="section-label">CONTACT ME</p>

          <h2>Let's Connect</h2>

          <p>
            I'm always interested in learning, building projects
            and connecting with other people in technology.
          </p>

          <p className="contact-email">
            📧 avimagar9611@gmail.com
          </p>

          <a
            href="mailto:avimagar9611@gmail.com"
            className="btn primary-btn"
          >
            Send Me an Email
          </a>

        </div>

      </section>

      {/* =========================
          Footer
      ========================= */}
      <footer className="footer">

        <p>
          © 2026 Avinash. All rights reserved.
        </p>

      </footer>

    </div>
  );
}

export default App;
