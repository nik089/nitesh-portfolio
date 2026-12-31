import { ArrowUpRight, Mail, MessageCircle } from "lucide-react";
import { SiGithub as Github } from "react-icons/si";
import { FaLinkedin as Linkedin } from "react-icons/fa";

const sections = [
  ["Home", "top"], ["Projects", "projects"], ["Experience", "experience"],
  ["Skills", "skills"], ["About", "about"], ["Contact", "contact"],
];

const socials = [
  { label: "GitHub", href: "https://github.com/nik089", icon: Github },
  { label: "LinkedIn", href: "https://linkedin.com/in/niteshydv7", icon: Linkedin },
  { label: "WhatsApp", href: "https://wa.me/919457181747?text=Hi%20Nitesh%2C%20I%20visited%20your%20portfolio!", icon: MessageCircle },
  { label: "Email", href: "mailto:nikyadav085@gmail.com", icon: Mail },
];

export default function Footer() {
  return (
    <footer className="portfolio-footer">
      <div className="footer-inner">
        <div className="footer-main">
          <div className="footer-profile">
            <a href="#top" className="footer-brand" aria-label="Nitesh Yadav, home">
              <span className="footer-mark" aria-hidden="true">&lt;/NY&gt;</span>
              <span>Nitesh Yadav</span>
            </a>
            <p>Senior Frontend Developer · Angular, React &amp; Next.js · Noida, India</p>
          </div>
          <nav className="footer-nav" aria-label="Footer navigation">
            <h2>Explore</h2>
            <div className="footer-nav-links">
              {sections.map(([label, id]) => <a key={id} href={`#${id}`}>{label}</a>)}
            </div>
          </nav>
          <div className="footer-connect">
            <h2>Connect</h2>
            <div className="footer-socials">
              {socials.map(({ label, href, icon: Icon }) => (
                <a key={label} href={href} target={href.startsWith("https:") ? "_blank" : undefined}
                  rel={href.startsWith("https:") ? "noreferrer" : undefined}>
                  <Icon size={16} aria-hidden="true" />
                  <span>{label}</span>
                  <ArrowUpRight size={14} className="footer-link-arrow" aria-hidden="true" />
                  {href.startsWith("https:") && <span className="sr-only"> (opens in a new tab)</span>}
                </a>
              ))}
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 Nitesh Yadav. All rights reserved.</span>
          <a href="#top">Back to top <span aria-hidden="true">↑</span></a>
        </div>
      </div>
    </footer>
  );
}
