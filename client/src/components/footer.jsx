import { Twitter, Github } from "lucide-react";
import { Button } from "@/components/ui/button";
import Logo from "@/components/logo";

const Footer = () => {
  return (
    <footer className="mt-12 border-t border-border/60">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-6 sm:flex-row sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <Logo className="h-8 w-8" alt="Memorage" />
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} · Made by{" "}
            <a
              href="https://www.linkedin.com/in/abdurrahman-alpturan-798b94202/"
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-2 hover:text-foreground transition-colors"
            >
              alpturan-dev
            </a>{" "}
            and enesturan
          </p>
        </div>
        <div className="flex gap-1">
          <Button variant="ghost" size="icon" className="rounded-full" asChild>
            <a
              href="https://x.com/alpturandev"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Twitter className="h-4 w-4" />
              <span className="sr-only">Twitter</span>
            </a>
          </Button>
          <Button variant="ghost" size="icon" className="rounded-full" asChild>
            <a
              href="https://github.com/alpturan-dev"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Github className="h-4 w-4" />
              <span className="sr-only">GitHub</span>
            </a>
          </Button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
