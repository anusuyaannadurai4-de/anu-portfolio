import "./App.css";

function App() {
  const skills = [
    "Java",
    "C",
    "Python",
    "JavaScript",
    "HTML",
    "CSS",
    "ReactJS",
    "NodeJS",
    "MongoDB",
    "SQL",
    "Git",
    "GitHub",
  ];

  const projects = [
    {
      number: "01",
      title: "AI PCOD / PCOS Health Guide",
      description:
        "An AI-based women's health guide application with symptom checking, period tracking, lifestyle guidance, diet suggestions and health awareness features.",
      tags: ["AI", "React", "Health"],
    },
    {
      number: "02",
      title: "HireBridge AI",
      description:
        "An AI-powered career platform designed to help students with interview preparation, ATS analysis, skill tracking and career opportunities.",
      tags: ["AI", "Web", "Career"],
    },
    {
      number: "03",
      title: "Farmer-Friendly AI",
      description:
        "An AI-based agriculture assistant concept that helps farmers with crop information, weather, water management and plant disease guidance.",
      tags: ["AI", "Agriculture", "Web"],
    },
  ];

  const certifications = [
    {
      title: "Basics of Artificial Intelligence",
      organization: "Uniathena",
      year: "2026",
    },
    {
      title: "Web Development",
      organization: "Alison Empower Yourself",
      year: "2026",
    },
    {
      title: "AI for Business Professionals",
      organization: "HP Life",
      year: "2026",
    },
  ];

  return (
    <div className="portfolio">

      {/* BACKGROUND */}
      <div className="background-grid"></div>
      <div className="particles">
        <span></span>
        <span></span>
        <span></span>
        <span></span>
        <span></span>
        <span></span>
        <span></span>
        <span></span>
      </div>

      <div className="glow glow-one"></div>
      <div className="glow glow-two"></div>

      {/* NAVBAR */}
      <header className="navbar">

        <a href="#home" className="logo">
          Anusuya<span>.</span>
        </a>

        <nav>
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#certifications">Certificates</a>
          <a href="#contact">Contact</a>
        </nav>

        <a href="#contact" className="nav-button">
          Let's Talk
        </a>

      </header>

      {/* HERO */}
      <section className="hero section" id="home">

        <div className="hero-content">

          <div className="small-title">
            <span></span>
            HELLO, I'M
          </div>

          <h1>
            Anusuya <span>A.</span>
          </h1>

          <h2>
            Computer Science
            <strong> Engineering Student</strong>
          </h2>

          <p>
            I am a passionate Computer Science Engineering student interested
            in software development, full-stack development and AI-powered
            solutions. I love learning new technologies and building useful
            digital experiences.
          </p>

          <div className="hero-buttons">

            <a href="#projects" className="primary-button">
              View Projects
              <span>↗</span>
            </a>

            <a
              href="/Anusuya_A_Resume.pdf"
              download
              className="secondary-button"
            >
              Download Resume
            </a>

          </div>

          <div className="socials">

            <a
              href="https://github.com/anusuyaannadurai4-de"
              target="_blank"
              rel="noreferrer"
            >
              GH
            </a>

            <a
              href="https://www.linkedin.com/in/anusuya-a-87a63b370/"
              target="_blank"
              rel="noreferrer"
            >
              in
            </a>

            <a href="#contact">
              ✉
            </a>

          </div>

        </div>

        {/* PROFILE AREA */}
        <div className="hero-image-area">

          <div className="orbit orbit-one"></div>
          <div className="orbit orbit-two"></div>
          <div className="orbit orbit-three"></div>

          <div className="profile-card">

            <div className="profile-glow"></div>

            {/* YOUR PHOTO */}
            <img
              src="/profile.jpg"
              alt="Anusuya A."
              className="profile-image"
            />

          </div>

          {/* CGPA CARD */}
          <div className="floating-card card-one">
            <span>CGPA</span>
            <strong>8.7</strong>
            <small>/ 10</small>
          </div>

          {/* FOCUS CARD */}
          <div className="floating-card card-two">
            <span>FOCUS</span>
            <strong>AI + Web</strong>
          </div>

          {/* STATUS CARD */}
          <div className="floating-card card-three">
            <span>STATUS</span>
            <strong>Learning</strong>
          </div>

        </div>

      </section>

      {/* ABOUT */}
      <section className="about section" id="about">

        <div className="section-heading">
          <span>01</span>
          <h2>
            About <b>Me</b>
          </h2>
        </div>

        <div className="about-layout">

          <div className="about-number">

            <div className="number-box">
              01
            </div>

            <div className="vertical-line"></div>

            <p>
              Curious mind.
              <br />
              Creative ideas.
              <br />
              Constant learning.
            </p>

          </div>

          <div className="about-content">

            <h3>
              Building my skills,
              <span> one project at a time.</span>
            </h3>

            <p>
              I am a Computer Science Engineering student passionate about
              technology, software development and artificial intelligence.
              I enjoy transforming ideas into useful and user-friendly
              applications.
            </p>

            <p>
              My interests include full-stack development, AI applications,
              problem solving and learning modern technologies. I believe
              consistent learning and practical projects are the best way
              to grow as a developer.
            </p>

            <div className="about-stats">

              <div>
                <strong>8.7</strong>
                <span>CGPA</span>
              </div>

              <div>
                <strong>12+</strong>
                <span>Skills</span>
              </div>

              <div>
                <strong>03</strong>
                <span>Projects</span>
              </div>

            </div>

          </div>

        </div>

      </section>

      {/* SKILLS */}
      <section className="skills section" id="skills">

        <div className="section-heading">
          <span>02</span>

          <h2>
            My <b>Skills</b>
          </h2>
        </div>

        <p className="section-description">
          Technologies and tools I use to turn ideas into digital products.
        </p>

        <div className="skills-container">

          {skills.map((skill, index) => (

            <div className="skill-card" key={skill}>

              <span className="skill-number">
                {(index + 1).toString().padStart(2, "0")}
              </span>

              <h3>{skill}</h3>

              <div className="skill-line">
                <span></span>
              </div>

            </div>

          ))}

        </div>

      </section>

      {/* PROJECTS */}
      <section className="projects section" id="projects">

        <div className="section-heading">

          <span>03</span>

          <h2>
            Featured <b>Projects</b>
          </h2>

        </div>

        <p className="section-description">
          Some of the ideas and applications I have worked on.
        </p>

        <div className="projects-container">

          {projects.map((project) => (

            <article
              className="project-card"
              key={project.number}
            >

              <div className="project-top">

                <span>
                  {project.number}
                </span>

                <div className="project-arrow">
                  ↗
                </div>

              </div>

              <h3>
                {project.title}
              </h3>

              <p>
                {project.description}
              </p>

              <div className="project-tags">

                {project.tags.map((tag) => (
                  <span key={tag}>
                    {tag}
                  </span>
                ))}

              </div>

              <div className="project-bottom">

                <span>
                  PROJECT
                </span>

                <div></div>

              </div>

            </article>

          ))}

        </div>

      </section>

      {/* CERTIFICATIONS */}
      <section
        className="certifications section"
        id="certifications"
      >

        <div className="section-heading">

          <span>04</span>

          <h2>
            My <b>Certifications</b>
          </h2>

        </div>

        <div className="certificates-container">

          {certifications.map(
            (certificate, index) => (

              <div
                className="certificate-card"
                key={certificate.title}
              >

                <div className="certificate-icon">
                  0{index + 1}
                </div>

                <div>

                  <h3>
                    {certificate.title}
                  </h3>

                  <p>
                    {certificate.organization}
                  </p>

                </div>

                <span className="certificate-year">
                  {certificate.year}
                </span>

              </div>

            )
          )}

        </div>

      </section>

      {/* EDUCATION */}
      <section className="education section">

        <div className="section-heading">

          <span>05</span>

          <h2>
            My <b>Education</b>
          </h2>

        </div>

        <div className="education-card">

          <div className="education-year">
            B.E
          </div>

          <div className="education-info">

            <span>
              COMPUTER SCIENCE & ENGINEERING
            </span>

            <h3>
              Dhaanish Ahmed Institute of Technology
            </h3>

            <p>
              Coimbatore, Tamil Nadu
            </p>

          </div>

          <div className="education-cgpa">

            <small>
              CGPA
            </small>

            <strong>
              8.7
            </strong>

            <span>
              /10
            </span>

          </div>

        </div>

      </section>

      {/* CONTACT */}
      <section
        className="contact section"
        id="contact"
      >

        <div className="contact-left">

          <div className="section-heading">

            <span>06</span>

            <h2>
              Let's <b>Connect</b>
            </h2>

          </div>

          <h3>
            Have an idea?
            <br />
            Let's build something
            <span> great.</span>
          </h3>

          <p>
            I'm always interested in learning, collaborating and exploring
            new opportunities.
          </p>

          <a
            href="anusuyaannadurai4@gmail.com"
            className="email-link"
          >
            anusuyaannadurai4@gmail.com ↗
          </a>

        </div>

        <form className="contact-form">

          <div className="input-group">

            <label>
              Your Name
            </label>

            <input
              type="text"
              placeholder="Enter your name"
            />

          </div>

          <div className="input-group">

            <label>
              Your Email
            </label>

            <input
              type="email"
              placeholder="Enter your email"
            />

          </div>

          <div className="input-group">

            <label>
              Message
            </label>

            <textarea
              rows="5"
              placeholder="Write your message..."
            ></textarea>

          </div>

          <button
            type="button"
            className="primary-button"
          >
            Send Message ↗
          </button>

        </form>

      </section>

      {/* FOOTER */}
      <footer>

        <div className="footer-logo">
          Anusuya<span></span>
        </div>

        <p>
          Designed & Built by Anusuya A
        </p>

        <div className="footer-links">

          <a href="#home">
            Home
          </a>

          <a href="#projects">
            Projects
          </a>

          <a href="#contact">
            Contact
          </a>

        </div>

      </footer>

    </div>
  );
}

export default App;