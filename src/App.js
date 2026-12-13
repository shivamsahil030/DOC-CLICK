import "@/App.css";
import "@/Testimonials.css";
import {
  ArrowUpRight, BookOpen, Check, ChevronRight, ClipboardList, FileText,
  Image as ImageIcon, Mail, MapPin, Menu, MessageCircle, Monitor, MousePointer2,
  PenTool, Phone, ScanLine, Sparkles, X, Zap,
} from "lucide-react";
import { useState } from "react";

const whatsappNumber = "7493921295";
const whatsappLink = (message) => `https://wa.me/${7493921295}?text=${encodeURIComponent("Hello, I want to more about your services . Could you please share the details.")}`;

const services = [
  { title: "Academic support", label: "01 / STUDY", icon: BookOpen, color: "blue", description: "Polished, submission-ready work for every academic milestone.", items: ["Project Reports", "Dissertation", "Synopsis", "Research Papers", "PPT Presentations", "Assignments"] },
  { title: "PDF & documents", label: "02 / ORGANIZE", icon: FileText, color: "cyan", description: "Make every file cleaner, sharper and ready to share.", items: ["PDF Editing", "PDF Merge & Split", "Compression", "Word to PDF", "Document Formatting", "Resume Making"] },
  { title: "Photo editing", label: "03 / REFINE", icon: ImageIcon, color: "violet", description: "Professional photo and signature prep for every application.", items: ["Passport Photos", "Background Removal", "Signature Resizing", "Image Retouching", "Format Conversion", "ID Card Setup"] },
  { title: "Online Ticket & form ", label: "04 / SUBMIT", icon: ClipboardList, color: "orange", description: "fill form &  tickets online Quickly,Easilyand affordably", items: ["Rail ticket","Plane Ticket","Movie Ticket","Bus Ticket","Scholarship Forms", "Admission Forms", "Exam Registration", "Online Form Filling", "Admit Card Download", "Result Download"] },

];

const testimonials = [
  { quote: "My project report looked so much more professional after their formatting help. I could submit it with confidence.", name: "Aarav Mehta", role: "BCA · Final year", initials: "AM", color: "blue" },
  { quote: "They helped me finish my scholarship form correctly and quickly. No confusing steps, just clear support.", name: "Riya Sharma", role: "B.Com · 2nd year", initials: "RS", color: "cyan" },
  { quote: "The passport photos and signature resizing were ready in minutes. Super convenient between classes.", name: "Kabir Singh", role: "B.Tech · 1st year", initials: "KS", color: "violet" },
];

function Brand({ light = false }) {
  return <a href="#top" className={`brand ${light ? "brand-light" : ""}`} data-testid="brand-home-link"><span className="brand-mark"><MousePointer2 size={16} strokeWidth={2.5} /></span><span><strong>Doc <i>&</i> Click</strong><small>digital cyber cafe</small></span></a>;
}

function App() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const defaultMessage = "Hello Doc & Click! I need assistance with academic / digital services.";
  return (
    <div className="app-shell" id="top">
      <header className="site-header" data-testid="site-header">
        <div className="container header-inner"><Brand /><nav className={mobileOpen ? "nav-open" : ""} data-testid="main-navigation">
          <a href="#services" data-testid="nav-services-link" onClick={() => setMobileOpen(false)}>Services</a><a href="#about" data-testid="nav-about-link" onClick={() => setMobileOpen(false)}>Why us</a><a href="#contact" data-testid="nav-contact-link" onClick={() => setMobileOpen(false)}>Contact</a>
          <a className="nav-cta" href={whatsappLink(defaultMessage)} target="_blank" rel="noreferrer" data-testid="nav-whatsapp-link"><MessageCircle size={16} /> Chat on WhatsApp</a>
        </nav><button className="menu-toggle" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Toggle navigation" data-testid="mobile-menu-button">{mobileOpen ? <X /> : <Menu />}</button></div>
      </header>

      <main>
        <section className="hero container" data-testid="hero-section">
          <div className="hero-copy reveal"><div className="eyebrow"><span className="pulse-dot" /> YOUR DIGITAL SIDEKICK <span className="eyebrow-line" /></div><h1>Make digital work<br /><span>feel effortless.</span></h1><p className="hero-text">From your first draft to your final submission — get reliable academic, document and online service support, all under one roof.</p><div className="hero-actions"><a className="button button-primary" href="#services" data-testid="hero-services-button">Explore services <ArrowUpRight size={17} /></a><a className="text-link" href={whatsappLink(defaultMessage)} target="_blank" rel="noreferrer" data-testid="hero-whatsapp-link"><span className="icon-circle"><MessageCircle size={16} /></span> Start a conversation</a></div><div className="hero-proof" data-testid="hero-proof"><div className="avatar-stack"><span>AK</span><span>RS</span><span>PK</span><b>+</b></div><div><strong>Trusted by students</strong><small>for their important work</small></div></div></div>
          <div className="hero-visual reveal reveal-delay" data-testid="hero-workspace-visual"><div className="visual-orb orb-one" /><div className="visual-orb orb-two" /><div className="workspace-card"><div className="workspace-top"><span><i className="window-dot blue-dot" /><i className="window-dot cyan-dot" /><i className="window-dot pink-dot" /></span><small>docandclick / workspace</small><span className="status-chip"><span /> online</span></div><div className="workspace-body"><div className="workspace-sidebar"><div className="sidebar-logo"><ScanLine size={18} /></div><span className="side-active"><Monitor size={15} /></span><span><FileText size={15} /></span><span><ImageIcon size={15} /></span><span><Zap size={15} /></span></div><div className="workspace-main"><div className="code-top"><span>PROJECT_REPORT_FINAL.pdf</span><span>•••</span></div><div className="doc-preview"><div className="doc-title"><span className="mini-icon"><FileText size={15} /></span><div><b>Project report</b><small>Last edited just now</small></div><span className="check"><Check size={12} /></span></div><div className="doc-lines"><i /><i /><i /><i /><i /><i /><i /><i /></div><div className="doc-chart"><div><small>PROJECT PROGRESS</small><strong>84.6%</strong></div><div className="chart-bars"><i /><i /><i /><i /><i /><i /><i /><i /><i /></div></div></div></div></div></div><div className="float-tag tag-top"><Sparkles size={14} /> <span><b>1 click</b><small>to get started</small></span></div><div className="float-tag tag-bottom"><span className="tag-icon"><Check size={15} /></span><span><b>Ready to submit</b><small>Everything looks good</small></span></div></div>
        </section>

        <section className="trust-strip" data-testid="trust-strip"><div className="container trust-inner"><span>ONE PLACE FOR YOUR</span><div><b>ACADEMICS</b><i>×</i><b>DOCUMENTS</b><i>×</i><b>ONLINE FORMS</b><i>×</i><b>PHOTO EDITING</b></div><span className="trust-right">SIMPLE. QUICK. RELIABLE.</span></div></section>

        <section className="services-section container" id="services" data-testid="services-section"><div className="section-heading"><div><div className="eyebrow">WHAT WE DO <span className="eyebrow-line" /></div><h2>Everything you need.<br /><em>Nothing you don’t.</em></h2></div><p>Thoughtful digital support for the work that matters — whether it’s due tomorrow or five minutes ago.</p></div><div className="service-grid">{services.map((service, index) => { const Icon = service.icon; return <article className={`service-card ${service.color} reveal`} style={{ "--delay": `${index * 80}ms` }} key={service.title} data-testid={`service-card-${index + 1}`}><div className="service-card-top"><span className="service-number">{service.label}</span><div className="service-icon"><Icon size={22} /></div></div><h3>{service.title}</h3><p>{service.description}</p><ul>{service.items.map((item) => <li key={item} data-testid={`service-item-${item.toLowerCase().replaceAll(" ", "-")}`}><Check size={13} />{item}</li>)}</ul><a href={whatsappLink(`Hello Doc & Click! I need help with ${service.title}.`)} target="_blank" rel="noreferrer" className="card-link" data-testid={`service-whatsapp-${index + 1}`}>Get help with this <ChevronRight size={15} /></a></article>; })}</div></section>

        <section className="about-section container" id="about" data-testid="about-section"><div className="about-panel"><div className="about-copy"><div className="eyebrow">WHY DOC & CLICK <span className="eyebrow-line" /></div><h2>The little details<br /><em>make a big difference.</em></h2><p>We know student life moves fast. That’s why we keep things simple: clear communication, careful work and a quick turnaround without the confusing tech talk.</p><div className="benefit-list"><div><span className="benefit-icon"><Zap size={17} /></span><span><b>Fast when it counts</b><small>Quick turnaround for your deadlines.</small></span></div><div><span className="benefit-icon"><PenTool size={17} /></span><span><b>Carefully done</b><small>We check the details before you do.</small></span></div></div><a className="button button-dark" href={whatsappLink(defaultMessage)} target="_blank" rel="noreferrer" data-testid="about-whatsapp-button">Talk to us <ArrowUpRight size={17} /></a></div><div className="about-image"><img src="https://images.unsplash.com/photo-1772971919689-c216435a5899?crop=entropy&cs=srgb&fm=jpg&q=85&w=1200" alt="Students collaborating around a laptop" data-testid="student-collaboration-image" /><div className="image-note"><span className="note-mark">✦</span><span><b>Built around you</b><small>Student-friendly, always.</small></span></div></div></div></section>

        <section className="testimonials-section container" data-testid="testimonials-section"><div className="section-heading testimonials-heading"><div><div className="eyebrow">STUDENT FEEDBACK <span className="eyebrow-line" /></div><h2>Good work gets<br /><em>good words.</em></h2></div><p>Real support from the people who keep us moving — one deadline at a time.</p></div><div className="testimonial-grid">{testimonials.map((testimonial, index) => <article className={`testimonial-card ${testimonial.color} reveal`} style={{ "--delay": `${index * 80}ms` }} key={testimonial.name} data-testid={`testimonial-card-${index + 1}`}><div className="quote-mark">“</div><p data-testid={`testimonial-quote-${index + 1}`}>{testimonial.quote}</p><div className="testimonial-person"><span className="testimonial-avatar">{testimonial.initials}</span><span><b data-testid={`testimonial-name-${index + 1}`}>{testimonial.name}</b><small>{testimonial.role}</small></span><span className="stars" aria-label="5 out of 5 stars">★★★★★</span></div></article>)}</div></section>

        <section className="contact-section" id="contact" data-testid="contact-section"><div className="container contact-inner"><div><div className="eyebrow eyebrow-light">READY WHEN YOU ARE <span className="eyebrow-line" /></div><h2>Let’s get your<br /><span>work moving.</span></h2><p>Have a question or a deadline to beat? Send us a message and we’ll take it from there.</p></div><a className="contact-button" href={whatsappLink(defaultMessage)} target="_blank" rel="noreferrer" data-testid="contact-whatsapp-button"><MessageCircle size={21} /><span><b>Chat on WhatsApp</b><small>Typically replies in minutes</small></span><ArrowUpRight size={19} /></a></div></section>
      </main>
      <footer className="site-footer"><div className="container footer-inner"><Brand light /><div className="contact-details"><a href="tel:+917493921295" data-testid="footer-phone-link"><Phone size={15} /> +91 74939 21295</a><a href="mailto:supportdocandclick@gmail.com" data-testid="footer-email-link"><Mail size={15} /> supportdocandclick@gmail.com</a><span data-testid="footer-location"><MapPin size={15} /> Onine - Available Anywhere(India)</span></div><span className="copyright">© 2024 Doc & Click</span></div></footer>
      <a className="floating-whatsapp" href={whatsappLink("Hello Doc & Click! I need assistance with academic / digital services.")} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp" data-testid="floating-whatsapp-button"><MessageCircle size={25} /></a>
    </div>
  );
}

export default App;
