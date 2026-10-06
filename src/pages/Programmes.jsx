import { Link } from "react-router-dom";

const programmes = [
  { title: "Desktop Publishing", icon: "🖥️", text: "Learn practical document creation, page layout, presentations and professional print-ready design." },
  { title: "Web Development", icon: "🌐", text: "Build responsive websites and modern web applications from the fundamentals to practical projects." },
  { title: "Programming", icon: "💻", text: "Develop logical thinking and coding skills through practical programming exercises and projects." },
  { title: "Graphic Design", icon: "🎨", text: "Create compelling visual designs, social media graphics, brand materials and digital artwork." },
  { title: "Content Creation", icon: "🎬", text: "Learn how to plan, create and present useful digital content for audiences and communities." },
  { title: "Digital Marketing", icon: "📈", text: "Understand digital channels, content strategy, audience engagement and online promotion." },
];

export default function Programmes() {
  return (
    <section className="page programmes-page">
      <div className="page-hero">
        <span className="eyebrow">DOZZYNET LEARNING</span>
        <h1>Start learning skills that create opportunities.</h1>
        <p>Practical digital skills for children, young people, schools and community members. Choose a programme and take the next step with DozzynetEnterprise.</p>
      </div>

      <div className="programme-grid">
        {programmes.map((programme) => (
          <article className="programme-card" key={programme.title}>
            <div className="programme-icon" aria-hidden="true">{programme.icon}</div>
            <h2>{programme.title}</h2>
            <p>{programme.text}</p>
            <Link className="text-link" to="/contact">Enquire about this programme →</Link>
          </article>
        ))}
      </div>

      <div className="learning-cta">
        <div>
          <span className="eyebrow">READY TO BEGIN?</span>
          <h2>Let's help you choose the right learning path.</h2>
          <p>Tell us what you want to learn and we'll help you find a suitable programme.</p>
        </div>
        <Link to="/contact" className="btn btn--light">Talk to Dozzynet</Link>
      </div>
    </section>
  );
}
