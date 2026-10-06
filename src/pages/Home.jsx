import { Link } from "react-router-dom";

const programmes = [
  ["/assets/Dp.png", "Desktop Publishing", "Professional documents, presentations and print-ready layouts."],
  ["/assets/webdev.png", "Web Development", "Responsive websites and practical web application development."],
  ["/assets/graphic.png", "Graphic Design", "Creative visual communication for brands, schools and communities."],
  ["/assets/content.webp", "Content Creation", "Practical skills for creating useful and engaging digital content."],
];

export default function Home() {
  return <>
    <section className="hero">
      <div className="hero__content">
        <span className="eyebrow">EDUCATION • TECHNOLOGY • COMMUNITY</span>
        <h1>Building digital skills. Creating opportunities.</h1>
        <p>DozzynetEnterprise helps children, young people, schools and communities build practical digital skills while providing technology services that solve real-world problems.</p>
        <div className="hero__cta">
          <Link className="btn btn--primary" to="/programmes">Start Learning</Link>
          <Link className="btn btn--ghost" to="/contact">Talk to Us</Link>
        </div>
        <div className="hero__trust"><span>Practical training</span><span>Accessible learning</span><span>Community impact</span></div>
      </div>
      <div className="hero__art"><video autoPlay muted loop playsInline className="hero__video"><source src="/assets/intro.mp4" type="video/mp4" /></video></div>
    </section>

    <section className="section intro-section">
      <div className="section-heading"><span className="eyebrow">WHAT WE DO</span><h2>Technology with a human purpose.</h2><p>Our work sits at the intersection of digital education and technology services, helping people learn, create and participate confidently in the digital economy.</p></div>
      <div className="programme-grid compact">{programmes.map(([img,title,text]) => <article className="programme-card" key={title}><img src={img} alt="" /><h3>{title}</h3><p>{text}</p></article>)}</div>
    </section>

    <section className="impact-band"><div><span className="eyebrow">OUR APPROACH</span><h2>Learn by doing. Grow with confidence.</h2><p>We focus on practical skills, supportive instruction and opportunities for learners to turn knowledge into useful projects.</p></div><Link className="btn btn--light" to="/about">Learn about Dozzynet</Link></section>

    <section className="section">
      <div className="section-heading"><span className="eyebrow">WHY DOZZYNET</span><h2>A learning experience designed for real life.</h2></div>
      <div className="features"><article className="feature"><span>01</span><h3>Practical</h3><p>Training is centred on skills learners can apply to real projects.</p></article><article className="feature"><span>02</span><h3>Accessible</h3><p>We make digital learning approachable for different ages and experience levels.</p></article><article className="feature"><span>03</span><h3>Community-focused</h3><p>We care about expanding digital participation beyond traditional technology spaces.</p></article></div>
    </section>

    <section className="cta"><div><span className="eyebrow">TAKE THE NEXT STEP</span><h2>Ready to start learning?</h2><p>Explore our programmes and choose a digital skill you want to develop.</p></div><Link to="/programmes" className="btn btn--light">Start Learning</Link></section>
  </>;
}
