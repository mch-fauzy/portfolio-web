import Link from "next/link";
import { Container } from "@/shared/components/container";
import { socialLinks } from "@/shared/constants/navigation.constants";

export function SiteFooter() {
  return (
    <footer className="border-t border-border py-6">
      <Container>
        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <p className="text-xs text-muted-foreground/60">
            &copy; {new Date().getFullYear()} Muhammad C. Fauzy
          </p>
          <div className="flex items-center gap-4">
            {socialLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                target={link.target}
                rel={link.rel}
                className="text-xs text-muted-foreground/60 transition-colors hover:text-primary"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </Container>
    </footer>
  );
}
