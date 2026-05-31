import "./App.css";

export default function App() {
  const skills = [
    "Java",
    "Spring Boot",
    "React",
    "TypeScript",
    "Node.js",
    "AWS",
    "Docker",
    "Kubernetes",
    "PostgreSQL",
    "Kafka",
  ];

  const projects = [
    {
      title: "PeopleCloud Data & Audience Optimization Platform",
      stack:
        "React • Node.js • PostgreSQL • Kafka • AWS • Prometheus • Grafana",
      desc:
        "Worked on customer data processing and audience segmentation services used for personalized campaign execution. Improved PostgreSQL query performance, automated data validation workflows, optimized API response logic, reduced production latency by 40%, and improved reliability across event-driven data pipelines.",
    },
    {
      title: "Banking Transaction Processing Platform",
      stack:
        "Java • Spring Boot • React • PostgreSQL • Kafka • Docker • Kubernetes",
      desc:
        "Developed and optimized transaction processing services for payments, fund transfers, and financial operations. Improved SQL performance by reducing transaction latency by 40%, implemented Kafka-based synchronization to prevent duplicate transactions, improved React performance, and automated CI/CD pipelines for faster deployments.",
    },
    {
      title: "Personal Finance Management Application",
      stack:
        "React • Node.js • JWT • Machine Learning • PostgreSQL",
      desc:
        "Designed and built a personal finance platform with goal-based budgeting, secure authentication, encrypted data handling, automated expense categorization, and financial tracking features focused on improving user engagement and financial planning.",
    },
  ];

  return (
    <main className="site">
      <nav className="nav">
        <h3>Maneesh Kumar</h3>

        <div>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      <section className="hero">
        <div className="heroText">
          <p className="eyebrow">
            Software Engineer • 3+ Years Experience
          </p>

          <h1>Designing software that scales beyond the screen.</h1>

          <p className="intro">
            I build scalable full stack applications, modern APIs,
            distributed systems, and cloud-native solutions with a
            focus on performance, reliability, and user experience.
          </p>

          <div className="actions">
            <a href="#projects">View Work</a>

            <a
              href="https://github.com/man-sh9900"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>

            <a href="mailto:maneesh.m@jobstechmails.com">
              Contact
            </a>
          </div>
        </div>

        <div className="orbitCard">
          <h2>MK</h2>
          <p>Software Engineer</p>
          <span>Java • React • Spring Boot</span>
        </div>
      </section>

      <section id="about" className="section aboutGrid">
        <div>
          <p className="eyebrow">About</p>
          <h2>Engineering reliable digital systems.</h2>
        </div>

        <p>
          Software Engineer with 3+ years of experience across frontend,
          backend, cloud infrastructure, databases, APIs, and CI/CD
          pipelines. I focus on clean architecture, performance,
          scalability, and production-ready software.
        </p>
      </section>

      <section className="metrics">
        <div>
          <h3>3+</h3>
          <p>Years Experience</p>
        </div>

        <div>
          <h3>Full Stack</h3>
          <p>Application Development</p>
        </div>

        <div>
          <h3>Cloud</h3>
          <p>AWS & DevOps Practices</p>
        </div>

        <div>
          <h3>Systems</h3>
          <p>Microservices & APIs</p>
        </div>
      </section>

      <section id="skills" className="section">
        <p className="eyebrow">Engineering Toolkit</p>
        <h2>Technology I work with</h2>

        <div className="skillCloud">
          {skills.map((skill) => (
            <span key={skill}>{skill}</span>
          ))}
        </div>
      </section>

      <section className="section split">
        <div>
          <p className="eyebrow">Focus Areas</p>
          <h2>Where I bring value</h2>
        </div>

        <div className="focusList">
          <p>Full Stack Application Development</p>
          <p>REST API Design & Integration</p>
          <p>Cloud-Native Architecture</p>
          <p>Microservices & Distributed Systems</p>
          <p>CI/CD Automation & Release Workflows</p>
        </div>
      </section>

      <section id="projects" className="section">
        <p className="eyebrow">Projects</p>
        <h2>Featured Engineering Work</h2>

        <div className="projects">
          {projects.map((project) => (
            <article key={project.title}>
              <h3>{project.title}</h3>
              <span>{project.stack}</span>
              <p>{project.desc}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="contact" className="contact">
        <p className="eyebrow">Contact</p>
        <h2>Let's Build Something Scalable.</h2>

        <p>Email: maneesh.m@jobstechmails.com</p>

        <p>
          GitHub:
          <a
            href="https://github.com/man-sh9900"
            target="_blank"
            rel="noopener noreferrer"
          >
            {" "}
            github.com/man-sh9900
          </a>
        </p>
      </section>
    </main>
  );
}