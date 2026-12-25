import {
  FaFacebook,
  FaLinkedin,
  FaGithub,
  FaInstagram,
  FaWhatsapp,
} from "react-icons/fa";
const phoneNumber = "+2349159533474";

const message =
  "Hello Gift, I visited your portfolio and would like to discuss a project with you.";

const whatsappLink = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
const socialLinks = [
  {
    icon: <FaFacebook />,
    link: "https://www.facebook.com/profile.php?id=61596469526817",
  },
  {
    icon: <FaLinkedin />,
    link: "https://www.linkedin.com/in/ngalaka-gift-2134b6319/",
  },
  {
    icon: <FaGithub />,
    link: "https://github.com/Ngalaka",
  },
  {
    icon: <FaInstagram />,
    link: "https://www.instagram.com/nogtech.traininginstitute/",
  },
  {
    icon: <FaWhatsapp />,
    link: whatsappLink,
  },
];

export default function SocialLinks() {
  return (
    <div className="flex items-center gap-5">
      {socialLinks.map((item, index) => (
        <a
          key={index}
          href={item.link}
          target="_blank"
          rel="noopener noreferrer"
          className="text-2xl text-white hover:text-blue-600 transition duration-300"
        >
          {item.icon}
        </a>
      ))}
    </div>
  );
}
