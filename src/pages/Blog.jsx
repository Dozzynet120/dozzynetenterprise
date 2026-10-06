export default function Blog() {
  const posts = [
    { id: 1, title: "Zero-Trust in the Enterprise", summary: "A pragmatic path to modern access control.", category: "Security", date: "Jan 12, 2025" },
    { id: 2, title: "Cutting Cloud Costs", summary: "Rightsizing, autoscaling and observability that save money.", category: "Cloud", date: "Feb 5, 2025" },
    { id: 3, title: "Kubernetes the Right Way", summary: "Production patterns that prevent 3am pages.", category: "DevOps", date: "Mar 2, 2025" },
    { id: 4, title: "The Future of Web3", summary: "Blockchain, DAOs and decentralized infrastructure reshaping ICT.", category: "Innovation", date: "Mar 10, 2025" },
    { id: 5, title: "AI in Cybersecurity", summary: "Leveraging machine learning to detect and respond faster.", category: "AI", date: "Mar 20, 2025" },
    { id: 6, title: "Digital Transformation in Africa", summary: "Why enterprises are accelerating ICT adoption.", category: "Business", date: "Apr 1, 2025" },
  ];

  const featured = [
    { id: 101, title: "Top 10 Cloud Security Mistakes", date: "Feb 22, 2025" },
    { id: 102, title: "Why DevOps Matters More Than Ever", date: "Mar 15, 2025" },
    { id: 103, title: "Trends in ICT for 2025", date: "Apr 5, 2025" },
  ];

  return (
    <section className="stack blog-page">
      {/* Blog Intro */}
      <header className="blog-hero">
        <h1>Insights & Updates</h1>
        <p>
          Explore the latest trends, expert tips, and deep dives into ICT, cloud, DevOps,
          security, and enterprise technology. Stay ahead with DozzynetEnterprise.
        </p>
      </header>

      {/* Blog Grid */}
      <div className="blog-layout">
        {/* Main Blog Posts */}
        <div className="blog-posts">
          {posts.map((p) => (
            <article key={p.id} className="post">
              <div className="post-meta">
                <span className="category">{p.category}</span>
                <span className="date">{p.date}</span>
              </div>
              <h3>{p.title}</h3>
              <p>{p.summary}</p>
              <a className="link" href="#">Read more →</a>
            </article>
          ))}
        </div>

        {/* Sidebar */}
        <aside className="blog-sidebar">
          <h3>Featured Posts</h3>
          <ul>
            {featured.map((f) => (
              <li key={f.id}>
                <a href="#">{f.title}</a>
                <small>{f.date}</small>
              </li>
            ))}
          </ul>

          <div className="newsletter">
            <h4>Subscribe to Our Newsletter</h4>
            <p>Get the latest articles and ICT insights straight to your inbox.</p>
            <form>
              <input type="email" placeholder="Enter your email" />
              <button type="submit">Subscribe</button>
            </form>
          </div>
        </aside>
      </div>
    </section>
  );
}
