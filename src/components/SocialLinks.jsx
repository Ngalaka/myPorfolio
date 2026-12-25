import {
  FaFacebook,
  FaLinkedin,
  FaGithub,
  FaInstagram,
  FaWhatsapp,
} from "react-icons/fa";

const phoneNumber = "2349159533474";

const message =
  "Hello Gift, I visited your portfolio and would like to discuss a project with you.";

const whatsappLink = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

const socialLinks = [
  {
    id: 1,
    icon: <FaFacebook />,
    link: "https://www.facebook.com/profile.php?id=61596469526817",
    name: "Facebook",
  },
  {
    id: 2,
    icon: <FaLinkedin />,
    link: "https://www.linkedin.com/in/ngalaka-gift-2134b6319/",
    name: "LinkedIn",
  },
  {
    id: 3,
    icon: <FaGithub />,
    link: "https://github.com/Ngalaka",
    name: "GitHub",
  },
  {
    id: 4,
    icon: <FaInstagram />,
    link: "https://www.instagram.com/nogtech.traininginstitute/",
    name: "Instagram",
  },
  {
    id: 5,
    icon: <FaWhatsapp />,
    link: whatsappLink,
    name: "WhatsApp",
  },
];

export default function SocialLinks() {
  return (
    <div className="w-full flex flex-wrap items-center justify-start gap-4 sm:gap-5">
      {socialLinks.map((item) => (
        <a
          key={item.id}
          href={item.link}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={item.name}
          title={item.name}
          className="text-xl sm:text-2xl text-white hover:text-blue-600 transition duration-300"
        >
          {item.icon}
        </a>
      ))}
    </div>
  );
}
