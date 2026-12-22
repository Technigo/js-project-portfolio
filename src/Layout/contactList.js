import meData from "../data/aboutMe.json";
import MailIcon from "../assets/Icon/Contact/Mail.svg?react";
import WhatsAppIcon from "../assets/Icon/Contact/WhatsApp.svg?react";
import LinkedInIcon from "../assets/Icon/Contact/LinkedIn.svg?react";
import GitHubIcon from "../assets/Icon/Contact/GitHub.svg?react";
import BehanceIcon from "../assets/Icon/Contact/Behance.svg?react";

const { mail, whatsapp, whatsappLink } = meData.contacts;

export const contacts = [
  { name: "Email", text: mail, link: `mailto:${mail}`, icon: MailIcon, color: "#d6336c" },
  { name: "WhatsApp", text: whatsapp, link: whatsappLink, icon: WhatsAppIcon, color: "#1a9e4b" },
  {
    name: "LinkedIn",
    text: "Let’s connect",
    link: "https://www.linkedin.com/in/kausar-s-312a8b27a/",
    icon: LinkedInIcon,
    color: "#0a66c2",
  },
  {
    name: "GitHub",
    text: "See my code",
    link: "https://github.com/KausarShangareeva",
    icon: GitHubIcon,
    color: "#24292f",
  },
  {
    name: "Behance",
    text: "See my designs",
    link: "https://www.behance.net/kausar_design",
    icon: BehanceIcon,
    color: "#0057ff",
  },
];

// Email opens the mail app, the other links open a new tab
export const linkProps = (link) =>
  link.startsWith("mailto:") ? { href: link } : { href: link, target: "_blank", rel: "noopener noreferrer" };
