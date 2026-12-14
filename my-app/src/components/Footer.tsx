import { Link } from "react-router";
import linkedinLogo from "../assets/linkedinLogo.svg";
import githubLogo from "../assets/logoGitHub.svg";

const copyrightYear = new Date().getFullYear();
const socialLinks = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/vinicius-parelho/", logo: linkedinLogo },
  { label: "GitHub", href: "https://github.com/Parelho", logo: githubLogo },
];

export default function Footer() {
  return (
    <footer className="border-t border-white/12 px-6 py-6 text-sm text-neutral-300">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-3 sm:flex-row sm:justify-between">
        <p>© {copyrightYear} Vinícius Parelho</p>
        <nav aria-label="Links do rodapé" className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
          <Link to="/contato" className="rounded-sm py-2 hover:text-sky-100">
            Contato
          </Link>
          {socialLinks.map(({ label, href, logo }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-sm py-2 hover:text-sky-100"
            >
              <img src={logo} alt="" width={20} height={20} className="size-5" />
              {label}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
}
