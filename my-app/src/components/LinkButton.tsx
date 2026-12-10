type LinkButtonProps = {
  href: string;
  logo: string;
  logoAltText: string;
};

export function LinkButton({ href, logo, logoAltText }: LinkButtonProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center justify-center rounded-lg bg-transparent pr-4 text-sm font-medium text-black transition-colors hover:bg-gray-200 focus:outline-none focus:ring-4 focus:ring-blue-300"
    >
      <img src={logo} alt={logoAltText}/>
    </a>
  );
}