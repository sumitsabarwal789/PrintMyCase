import Link from "next/link";
import MaxWidthWrapper from "./MaxWidthWrapper";

const LINKS = [
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
  { href: "/terms", label: "Terms" },
  { href: "/privacy", label: "Privacy Policy" },
  { href: "/privacy#cookies", label: "Cookie Policy" },
];

const Footer = () => {
  return (
    <footer className="bg-background relative">
      <MaxWidthWrapper>
        <div className="border-t border-border" />

        <div className="flex flex-col items-center justify-center gap-4 py-6 md:flex-row md:justify-between">
          <p className="text-center text-sm text-muted-foreground md:text-left">
            &copy; {new Date().getFullYear()}{" "}
            <span className="font-bold text-pretty">PrintMyCase.com</span> All rights
            reserved
          </p>

          <nav aria-label="Footer">
            <ul className="flex flex-wrap items-center justify-center gap-x-8 gap-y-2">
              {LINKS.map(({ href, label }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="text-sm text-muted-foreground hover:text-foreground"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </MaxWidthWrapper>
    </footer>
  );
};

export default Footer;
