export default function About() {
  return (
    <section className="stack about-page">
      {/* Intro */}
      <h1>About DozzynetEnterprise</h1>
      <p>
        We’re an ICT firm focused on practical solutions that align with your business outcomes.
        From strategy to implementation and continuous support, we deliver measurable value.
      </p>

      {/* Mission, Vision, Values */}
      <div className="cards">
        <div className="card">
          <h3>Our Mission</h3>
          <p>Empower organizations with robust, secure and scalable technology.</p>
        </div>
        <div className="card">
          <h3>Our Vision</h3>
          <p>Be the trusted technology partner for enterprises across Africa and beyond.</p>
        </div>
        <div className="card">
          <h3>Our Values</h3>
          <p>Excellence, integrity, security-first thinking and relentless customer focus.</p>
        </div>
      </div>

      {/* Who We Are */}
      <section className="about__who">
        <h2>Who We Are</h2>
        <p>
          DozzynetEnterprise is a team of passionate IT professionals with deep expertise across
          networking, cloud, cybersecurity, and digital solutions. We thrive on solving complex
          challenges and turning them into growth opportunities for our clients.
        </p>
      </section>

      {/* What We Do */}
      <section className="about__what">
        <h2>What We Do</h2>
        <ul>
          <li>💻 Design and deploy enterprise ICT infrastructure</li>
          <li>☁️ Provide scalable cloud and DevOps solutions</li>
          <li>🛡️ Deliver cybersecurity audits and defense strategies</li>
          <li>🎨 Build web applications and digital platforms</li>
          <li>📚 Offer hands-on training for professionals and teams</li>
        </ul>
      </section>

      {/* Why Choose Us */}
      <section className="about__why">
        <h2>Why Choose Us</h2>
        <div className="cards">
          <div className="card">
            <h3>Expert Team</h3>
            <p>Our consultants are certified professionals with years of real-world experience.</p>
          </div>
          <div className="card">
            <h3>Client-Focused</h3>
            <p>We prioritize your business goals and adapt technology to fit your needs.</p>
          </div>
          <div className="card">
            <h3>End-to-End Support</h3>
            <p>From strategy to deployment and maintenance, we stay with you all the way.</p>
          </div>
          <div className="card">
            <h3>Innovation-Driven</h3>
            <p>We bring the latest trends and emerging tech to keep your business ahead.</p>
          </div>
        </div>
      </section>

      {/* Achievements */}
      <section className="about__stats">
        <h2>Our Achievements</h2>
        <div className="cards">
          <div className="card">
            <h3>15+</h3>
            <p>Years of Experience</p>
          </div>
          <div className="card">
            <h3>200+</h3>
            <p>Enterprise Clients</p>
          </div>
          <div className="card">
            <h3>50+</h3>
            <p>Certified Professionals</p>
          </div>
          <div className="card">
            <h3>100%</h3>
            <p>Commitment to Customer Success</p>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="about__team">
        <h2>Meet Our Team</h2>
        <p>
          Our team is made up of solution architects, developers, designers, and security experts who
          work together to ensure excellence in every project.
        </p>
        <div className="cards">
          <div className="card">
            <img src="/assets/s.png" alt="Team member 1" />
            <h3>Jane Doe</h3>
            <p>Lead Cloud Architect</p>
          </div>
          <div className="card">
            <img src="/assets/h.png" alt="Team member 2" />
            <h3>John Smith</h3>
            <p>Cybersecurity Specialist</p>
          </div>
          <div className="card">
            <img src="/assets/k.png" alt="Team member 3" />
            <h3>Ada Johnson</h3>
            <p>Fullstack Developer</p>
          </div>
        </div>
      </section>
    </section>
  );
}
