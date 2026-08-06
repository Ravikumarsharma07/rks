"use client";
import { useState, useEffect } from "react";
import { ThemeToggle } from "./theme-toggle";
import { cn } from "@/lib/utils";
import { Menu, X } from "lucide-react";
import { Button } from "./ui/button";

const NavHeader = () => {
  const [isScrolled, setIsScrolled] = useState<boolean>(false);
  const [isNavbarActive, setIsNavbarActive] = useState<boolean>(false);
  const [hash, setHash] = useState("");

  const navLinks = [
    { name: "Services", href: "services" },
    { name: "Case Studies", href: "case-studies" },
    { name: "Projects", href: "projects" },
    { name: "About", href: "about" },
    { name: "Contact", href: "contact" },
  ];

  useEffect(() => {
    const updateHash = () => {
      setHash(window.location.hash.substring(1));
    };
    updateHash();

    window.addEventListener("hashchange", updateHash);
    return () => {
      window.removeEventListener("hashchange", updateHash);
    };
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleNavbar = () => {
    setIsNavbarActive((prev) => !prev);
  };

  return (
    <header
      className={cn(
        "fixed top-0 w-full z-50 transition-all duration-300 border-b",
        isScrolled
          ? "bg-[#F7F6F2]/95 dark:bg-[#0E1116]/95 backdrop-blur-sm border-[#DEDBD2] dark:border-[#2A2F36]"
          : "bg-transparent border-transparent"
      )}
    >
      <div className="container mx-auto px-6 h-16 flex items-center justify-between max-w-6xl">
        {/* Brand / Logo */}
        <a
          href="#home"
          className="text-xl font-medium text-[#1B1F24] dark:text-[#EDEBE4] font-space-grotesk tracking-tight"
        >
          rks<span className="text-[#14B8A6]">.codes</span>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => {
            const isActive = hash === link.href;
            return (
              <a
                key={link.name}
                href={`#${link.href}`}
                className={cn(
                  "text-sm font-inter transition-colors",
                  isActive
                    ? "text-[#14B8A6]"
                    : "text-[#6B7078] hover:text-[#1B1F24] dark:hover:text-[#EDEBE4]"
                )}
              >
                {link.name}
              </a>
            );
          })}
        </nav>

        {/* Mobile Navbar Overlay & Drawer */}
        {/* Overlay backdrop */}
        {isNavbarActive && (
          <div 
            className="fixed inset-0 bg-[#0E1116]/20 backdrop-blur-sm z-40 md:hidden"
            onClick={toggleNavbar}
          />
        )}
        
        {/* Flat side drawer */}
        <section
          className={cn(
            "fixed top-0 left-0 h-screen bg-[#F7F6F2] dark:bg-[#0E1116] border-r border-[#DEDBD2] dark:border-[#2A2F36] transition-transform duration-300 ease-in-out z-50 md:hidden flex flex-col",
            isNavbarActive ? "translate-x-0 w-[280px]" : "-translate-x-full w-[280px]"
          )}
        >
          <div className="flex items-center justify-between p-6 border-b border-[#DEDBD2] dark:border-[#2A2F36]">
            <span className="text-xl font-medium text-[#1B1F24] dark:text-[#EDEBE4] font-space-grotesk">
              rks<span className="text-[#14B8A6]">.codes</span>
            </span>
            <button
              className="text-[#6B7078] hover:text-[#1B1F24] dark:hover:text-[#EDEBE4] transition-colors"
              onClick={toggleNavbar}
            >
              <X size={24} />
            </button>
          </div>
          
          <div className="flex flex-col py-6 px-4 gap-2 overflow-y-auto">
            {navLinks.map((link) => {
              const isActive = hash === link.href;
              return (
                <a
                  onClick={toggleNavbar}
                  href={`#${link.href}`}
                  key={link.name}
                  className={cn(
                    "text-base font-inter rounded-md px-4 py-3 transition-colors",
                    isActive 
                      ? "bg-[#14B8A6]/10 text-[#14B8A6] font-medium" 
                      : "text-[#6B7078] hover:bg-[#EFEDE6] dark:hover:bg-[#161A20] hover:text-[#1B1F24] dark:hover:text-[#EDEBE4]"
                  )}
                >
                  {link.name}
                </a>
              );
            })}
            
            {/* <div className="mt-6 px-4">
              <a
                href="/Ravi-kr-sharma.pdf"
                download={true}
                onClick={toggleNavbar}
                className="w-full flex justify-center text-sm font-mono text-[#1B1F24] dark:text-[#EDEBE4] border border-[#DEDBD2] dark:border-[#2A2F36] bg-[#EFEDE6] dark:bg-[#161A20] px-4 py-3 rounded-sm transition-colors"
              >
                Download CV
              </a>
            </div> */}
          </div>
        </section>

        {/* Right-side Utilities (Theme Toggle & Mobile Menu Trigger) */}
        <div className="flex items-center gap-3">
          <ThemeToggle />

          <Button
            onClick={toggleNavbar}
            variant="ghost"
            size="icon"
            className="md:hidden text-[#6B7078] hover:text-[#1B1F24] dark:hover:text-[#EDEBE4] hover:bg-transparent"
          >
            <Menu size={24} />
          </Button>
        </div>
      </div>
    </header>
  );
};

export default NavHeader;