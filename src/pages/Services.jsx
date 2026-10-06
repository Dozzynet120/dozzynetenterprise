export default function Services() {
const services = [
  { title: "Network Design & Security", desc: "LAN/WAN, firewalls, VPNs, zero-trust and IDS/IPS." },
  { title: "Cloud Migration", desc: "AWS/Azure/GCP landing zones, lift-and-shift and cloud-native." },
  { title: "DevOps & Automation", desc: "CI/CD, Docker/K8s, IaC (Terraform), GitOps." },
  { title: "Web & App Development", desc: "Modern SPA/MPA, APIs, integrations and performance tuning." },
  { title: "Cybersecurity", desc: "Audits, SOC setup, compliance (ISO 27001, PCI), IR playbooks." },
  { title: "Training & Capacity Building", desc: "Custom curricula and hands-on labs for your teams." },

  // New additions
  { title: "Digital Marketing", desc: "SEO, content strategy, social media campaigns, and analytics." },
  { title: "UI/UX Design", desc: "User-centered design, wireframing, prototyping, and usability testing." },
  { title: "Data Analytics & BI", desc: "Dashboards, predictive modeling, and business intelligence solutions." },
  { title: "IT Consulting", desc: "Strategic technology roadmaps, IT audits, and digital transformation." },
  { title: "Managed IT Services", desc: "24/7 monitoring, helpdesk support, and IT infrastructure management." },
  { title: "AI & Machine Learning", desc: "Custom AI models, chatbots, computer vision, and NLP solutions." },
  { title: "Mobile App Development", desc: "iOS, Android, cross-platform apps with Flutter/React Native." },
  { title: "E-Commerce Solutions", desc: "Custom storefronts, secure payments, and ERP/CRM integrations." },
  { title: "Video & Content Creation", desc: "Brand videos, training content, motion graphics, and editing." },
  { title: "Cloud Security & Compliance", desc: "Identity management, compliance frameworks (GDPR, HIPAA, PCI)." },
  { title: "Disaster Recovery & Backup", desc: "High availability, cloud DR strategies, and business continuity." },
  { title: "IoT & Smart Solutions", desc: "Connected devices, real-time monitoring, and automation systems." },
];


  return (
    <section className="stack">
      <h1>Our Services</h1>
      <div className="grid">
        {services.map((s) => (
          <div key={s.title} className="service">
            <h3>{s.title}</h3>
            <p>{s.desc}</p>
            <a className="link" href="/contact">Request a Quote →</a>
          </div>
        ))}
      </div>
    </section>
  );
}
 