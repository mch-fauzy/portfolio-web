import Link from "next/link";
import { Container } from "@/shared/components/container";
import { SOCIAL_LINKS } from "@/shared/constants/navigation";

export function SiteFooter() {
  return (
    <footer className="border-t border-border py-6">
      <Container>
        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <p className="text-xs text-muted-foreground/80">
            &copy; {new Date().getFullYear()} Muchamad Fauzy
          </p>
          <div className="flex items-center gap-4">
            {SOCIAL_LINKS.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                target={link.target}
                rel={link.rel}
                className="text-xs text-muted-foreground/80 transition-colors hover:text-primary"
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
