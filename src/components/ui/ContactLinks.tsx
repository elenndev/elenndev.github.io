import { Github, Linkedin, Mail } from "lucide-react";

const contacts = [
  { label: "Email", href: "mailto:elenndev@gmail.com", icon: Mail, external: false },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/elen-damares/", icon: Linkedin, external: true },
  { label: "GitHub", href: "https://github.com/elenndev", icon: Github, external: true },
];

const ContactLinks = () => {
  return (
    <div className="contact-links">
      {contacts.map(({ label, href, icon: Icon, external }) => (
        <a
          key={label}
          className="contact-link"
          href={href}
          {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        >
          <Icon size={16} aria-hidden="true" />
          {label}
        </a>
      ))}
    </div>
  );
};

export default ContactLinks;
