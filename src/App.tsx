import { useEffect, useState } from "react";

const Arrow = () => <span aria-hidden="true">↗</span>;

const work = [
  {
    years: "2024 — now",
    role: "Systems Software Engineer",
    company: "Arista Networks",
    detail:
      "Building the systems behind resilient data-center networks—from EVPN multihoming and VXLAN to the tools engineers use to understand live hardware.",
    tags: ["Python", "C++", "Networking", "Distributed systems"],
  },
  {
    years: "2023",
    role: "Robotics Engineering Intern",
    company: "DSTA Singapore",
    detail:
      "Developed an autonomous exploration stack with ROS, LiDAR, SLAM, and path planning for ground reconnaissance.",
    tags: ["ROS", "C++", "Robotics"],
  },
  {
    years: "2022 — 23",
    role: "Software Engineering Research Assistant",
    company: "UCLA LEMUR Lab",
    detail:
      "Made circuit design easier to see and share by adding recursive PDF export to a hardware-description language IDE.",
    tags: ["Scala", "Python", "Hardware tools"],
  },
];

const projects = [
  {
    number: "01",
    kind: "CAR PROJECT",
    title: "The weekend garage log",
    copy: "Repairs, upgrades, the occasional seized bolt—and what each job taught me about patient debugging.",
    note: "Add your car + current build",
    visual: "car",
  },
  {
    number: "02",
    kind: "FROM THE KITCHEN",
    title: "Things worth making twice",
    copy: "A visual notebook of dishes, techniques, and small improvements—because iteration belongs in the kitchen too.",
    note: "Add your favorite dishes",
    visual: "food",
  },
  {
    number: "03",
    kind: "SIDE PROJECT",
    title: "Tools for curious people",
    copy: "Small software experiments: developer utilities, hardware ideas, and whatever problem is interesting this month.",
    note: "Add a GitHub project",
    visual: "code",
  },
  {
    number: "04",
    kind: "SPORTS & OUTDOORS",
    title: "Outside is the point",
    copy: "Badminton, climbing, table tennis, pickleball, and soccer—plus any excuse to hike, ski, snowboard, or spend the day outdoors.",
    note: "Courts · crags · trails · snow",
    visual: "outdoors",
  },
];

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [navTone, setNavTone] = useState("paper");

  useEffect(() => {
    const updateNav = () => {
      setIsScrolled(window.scrollY > 24);

      const sectionAtNav = Array.from(
        document.querySelectorAll<HTMLElement>("[data-nav-tone]"),
      ).find((section) => {
        const bounds = section.getBoundingClientRect();
        return bounds.top <= 42 && bounds.bottom > 42;
      });

      setNavTone(sectionAtNav?.dataset.navTone ?? "paper");
    };

    updateNav();
    window.addEventListener("scroll", updateNav, { passive: true });
    window.addEventListener("resize", updateNav);
    return () => {
      window.removeEventListener("scroll", updateNav);
      window.removeEventListener("resize", updateNav);
    };
  }, []);

  return (
    <main>
      <nav className={`nav tone-${navTone}${isScrolled ? " scrolled" : ""}`} aria-label="Main navigation">
        <a className="mark" href="#top" aria-label="Kai Jun Tay, home">KJ<span>.</span></a>
        <div className="navlinks">
          <a href="#work">Work</a>
          <a href="#after-hours">After hours</a>
          <a href="#about">About</a>
        </div>
        <a className="say-hi" href="mailto:tay.kjun@gmail.com">Say hello <Arrow /></a>
      </nav>

      <header className="hero" id="top" data-nav-tone="paper">
        <div className="eyebrow"><span className="pulse" /> Systems engineer · builder · curious human</div>
        <h1>I like figuring out<br />how things <em>really</em> work.</h1>
        <div className="hero-bottom">
          <p>
            I’m <strong>Kai Jun</strong>, a systems software engineer from Singapore, based in
            Princeton, NJ, working close to the metal—and usually building, cooking, getting outside,
            or taking something apart after hours.
          </p>
          <a className="round-link" href="#after-hours" aria-label="See what I make after hours">↓</a>
        </div>
        <div className="signal" aria-hidden="true">
          <span>01</span><i /><i /><i /><i /><i /><b>BUILD / DEBUG / REPEAT</b>
        </div>
      </header>

      <section className="work section" id="work" data-nav-tone="light">
        <div className="section-head">
          <p className="kicker">SELECTED EXPERIENCE</p>
          <h2>Building reliable systems<br />from packet to product.</h2>
        </div>
        <div className="work-list">
          {work.map((item) => (
            <article className="work-row" key={item.role}>
              <p className="years">{item.years}</p>
              <div>
                <h3>{item.role}</h3>
                <p className="company">{item.company}</p>
              </div>
              <div>
                <p className="detail">{item.detail}</p>
                <div className="tags">{item.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
              </div>
            </article>
          ))}
        </div>
        <a className="text-link" href={`${import.meta.env.BASE_URL}Resume.pdf`}>The full, one-page version <Arrow /></a>
      </section>

      <section className="after section" id="after-hours" data-nav-tone="dark">
        <div className="section-head split">
          <div>
            <p className="kicker light">OFF THE CLOCK</p>
            <h2>Still making things.</h2>
          </div>
          <p>Work tells you what I can do. These are the things that tell you a little more about who I am.</p>
        </div>
        <div className="project-grid">
          {projects.map((project) => (
            <article className="project-card" key={project.number}>
              <div className={`visual ${project.visual}`}>
                <span className="visual-label">{project.note}</span>
                {project.visual === "car" && <div className="car-shape"><i /><i /></div>}
                {project.visual === "food" && <div className="plate"><i /><b /><span /></div>}
                {project.visual === "code" && <div className="terminal"><span>~/weekends</span><code>make something useful_</code></div>}
                {project.visual === "outdoors" && <div className="landscape"><span /><i /><b /></div>}
              </div>
              <div className="project-meta"><span>{project.number}</span><p>{project.kind}</p></div>
              <h3>{project.title}</h3>
              <p className="project-copy">{project.copy}</p>
              <a href="mailto:tay.kjun@gmail.com?subject=Let’s talk about your projects">Open notebook <Arrow /></a>
            </article>
          ))}
        </div>
      </section>

      <section className="about section" id="about" data-nav-tone="paper">
        <p className="kicker">A LITTLE CONTEXT</p>
        <div className="about-grid">
          <h2>Engineer by training.<br /><em>Tinkerer</em> by default.</h2>
          <div className="about-copy">
            <p>I’m a UCLA computer engineering grad, now working on the software that moves packets through modern data centers.</p>
            <p>I’m drawn to problems with a physical reality underneath them: a chip, a robot, an engine, a wok that’s a few degrees too hot. I care about the details, but always in service of making the whole thing work better.</p>
            <div className="facts">
              <div><span>BASED IN</span><strong>Princeton, New Jersey</strong></div>
              <div><span>CURRENTLY LEARNING</span><strong>Agentic Workflow</strong></div>
              <div><span>ALWAYS UP FOR</span><strong>Cars · food · sports · the outdoors</strong></div>
            </div>
          </div>
        </div>
      </section>

      <footer data-nav-tone="orange">
        <p className="kicker light">LET’S CONNECT</p>
        <h2>Have an interesting problem<br />or a good food recommendation?</h2>
        <div className="footer-contacts">
          <a className="footer-contact primary" href="https://www.linkedin.com/in/kaijun-tay/" target="_blank" rel="noreferrer">
            <span>Connect on LinkedIn</span> <Arrow />
          </a>
          <a className="footer-contact secondary" href="mailto:tay.kjun@gmail.com">
            <span>tay.kjun@gmail.com</span> <Arrow />
          </a>
        </div>
        <div className="footer-bottom">
          <p>© 2026 Kai Jun Tay</p>
          <div><a href="https://github.com/TayKaiJun">GitHub</a></div>
          <a href="#top">Back to top ↑</a>
        </div>
      </footer>
    </main>
  );
}
