import { useEffect, useState } from "react";
import { Outlet } from "react-router-dom";
import { ArrowUp } from "lucide-react";
import Navbar from "./navbar";
import Footer from "./footer";
import { cn, scrollToTop } from "@/lib/utils";

const Layout = () => {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowScrollTop(window.scrollY > 400);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="flex min-h-screen flex-col font-sans">
      <Navbar />
      <main className="mx-auto flex w-full max-w-7xl flex-1 flex-col px-4 sm:px-6 lg:px-8">
        <Outlet />
      </main>
      <Footer />
      <button
        onClick={scrollToTop}
        className={cn(
          "fixed bottom-4 right-4 z-30 rounded-full bg-primary p-2.5 text-primary-foreground shadow-lg transition-all duration-300",
          "hover:scale-110 hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
          showScrollTop
            ? "translate-y-0 opacity-100"
            : "pointer-events-none translate-y-4 opacity-0",
        )}
        aria-label="Scroll to top"
        tabIndex={showScrollTop ? 0 : -1}
      >
        <ArrowUp className="h-5 w-5" />
      </button>
    </div>
  );
};

export default Layout;
