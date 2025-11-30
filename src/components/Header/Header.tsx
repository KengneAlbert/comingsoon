import React, { useState, useEffect } from "react";
import { Button } from "../ui/button";
import { Globe, Menu, X } from "lucide-react";

export const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [language, setLanguage] = useState<"fr" | "en">("fr");
  const [showLangMenu, setShowLangMenu] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-300 ${
        isScrolled
          ? "bg-white/95 backdrop-blur-lg shadow-lg py-3 px-4"
          : "bg-transparent py-6 px-4"
      }`}
      style={{ willChange: "transform" }}
    >
      <nav
        className={`max-w-7xl mx-auto transition-all duration-500 ${
          isScrolled
            ? "px-6 py-3"
            : isMobileMenuOpen
            ? "bg-white/15 backdrop-blur-md shadow-lg rounded-2xl px-6 py-4 border border-white/40"
            : "bg-white/10 backdrop-blur-sm shadow-none rounded-full px-8 py-4 border-2 border-white/30"
        }`}
      >
        <div className="flex items-center justify-between">
          {/* Logo */}
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="flex items-center gap-3 cursor-pointer hover:opacity-80 transition-opacity"
          >
            <div className="w-10 h-10 bg-gradient-to-br from-orange-400 via-purple-500 to-pink-500 rounded-full flex items-center justify-center shadow-lg">
              <span className="text-white font-bold text-xl">A</span>
            </div>
            <div className="flex flex-col">
              <span
                className={`text-xl font-bold ${
                  isScrolled
                    ? "bg-gradient-to-r from-orange-500 to-purple-600 bg-clip-text text-transparent"
                    : "text-white"
                }`}
              >
                L'AEFE
              </span>
              <span
                className={`text-xs -mt-1 ${
                  isScrolled ? "text-gray-600" : "text-white/80"
                }`}
              >
                Éducation Financière
              </span>
            </div>
          </button>

          {/* Navigation Links - Desktop */}
          <div className="hidden lg:flex items-center gap-8">
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className={`transition-colors font-medium cursor-pointer ${
                isScrolled
                  ? "text-gray-700 hover:text-amber-600"
                  : "text-white hover:text-amber-300"
              }`}
            >
              Accueil
            </button>
            <button
              onClick={() => scrollToSection("fonctionnalites")}
              className={`transition-colors font-medium cursor-pointer ${
                isScrolled
                  ? "text-gray-700 hover:text-amber-600"
                  : "text-white hover:text-amber-300"
              }`}
            >
              Fonctionnalités
            </button>
            <button
              onClick={() => scrollToSection("fondatrice")}
              className={`transition-colors font-medium cursor-pointer ${
                isScrolled
                  ? "text-gray-700 hover:text-amber-600"
                  : "text-white hover:text-amber-300"
              }`}
            >
              Fondatrice
            </button>
            <button
              onClick={() => scrollToSection("objectifs")}
              className={`transition-colors font-medium cursor-pointer ${
                isScrolled
                  ? "text-gray-700 hover:text-amber-600"
                  : "text-white hover:text-amber-300"
              }`}
            >
              Objectifs
            </button>
          </div>

          {/* CTA Buttons */}
          <div className="flex items-center gap-3">
            {/* Language Selector */}
            <div className="relative hidden sm:block">
              <button
                onClick={() => setShowLangMenu(!showLangMenu)}
                className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-all ${
                  isScrolled
                    ? "text-gray-700 hover:bg-orange-50"
                    : "text-white hover:bg-white/10"
                }`}
              >
                <Globe className="w-5 h-5" />
                <span className="font-medium text-sm uppercase">
                  {language}
                </span>
              </button>

              {/* Language Dropdown */}
              {showLangMenu && (
                <div className="absolute right-0 mt-2 w-40 bg-white rounded-lg shadow-xl border border-gray-200 overflow-hidden z-50">
                  <button
                    onClick={() => {
                      setLanguage("fr");
                      setShowLangMenu(false);
                    }}
                    className={`w-full px-4 py-3 text-left hover:bg-orange-50 transition-colors flex items-center gap-3 ${
                      language === "fr"
                        ? "bg-orange-50 text-orange-600"
                        : "text-gray-700"
                    }`}
                  >
                    <span className="text-xl">🇫🇷</span>
                    <span className="font-medium">Français</span>
                  </button>
                  <button
                    onClick={() => {
                      setLanguage("en");
                      setShowLangMenu(false);
                    }}
                    className={`w-full px-4 py-3 text-left hover:bg-orange-50 transition-colors flex items-center gap-3 ${
                      language === "en"
                        ? "bg-orange-50 text-orange-600"
                        : "text-gray-700"
                    }`}
                  >
                    <span className="text-xl">🇬🇧</span>
                    <span className="font-medium">English</span>
                  </button>
                </div>
              )}
            </div>

            <Button
              onClick={() => scrollToSection("newsletter")}
              className="hidden sm:flex bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white font-semibold shadow-lg hover:shadow-xl transition-all px-6"
            >
              Me notifier
            </Button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={`lg:hidden p-2 rounded-lg transition-colors ${
                isScrolled
                  ? "text-gray-700 hover:bg-orange-50"
                  : "text-white hover:bg-white/10"
              }`}
              aria-label="Menu"
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div
            className={`lg:hidden mt-4 py-4 border-t ${
              isScrolled ? "border-gray-200" : "border-white/30"
            }`}
          >
            <div className="flex flex-col space-y-1">
              <button
                onClick={() => {
                  window.scrollTo({ top: 0, behavior: "smooth" });
                  setIsMobileMenuOpen(false);
                }}
                className={`text-left px-4 py-3 rounded-lg transition-colors font-medium ${
                  isScrolled
                    ? "text-gray-700 hover:bg-amber-50 hover:text-amber-600"
                    : "text-white hover:bg-white/10"
                }`}
              >
                Accueil
              </button>
              <button
                onClick={() => scrollToSection("fonctionnalites")}
                className={`text-left px-4 py-3 rounded-lg transition-colors font-medium ${
                  isScrolled
                    ? "text-gray-700 hover:bg-amber-50 hover:text-amber-600"
                    : "text-white hover:bg-white/10"
                }`}
              >
                Fonctionnalités
              </button>
              <button
                onClick={() => scrollToSection("fondatrice")}
                className={`text-left px-4 py-3 rounded-lg transition-colors font-medium ${
                  isScrolled
                    ? "text-gray-700 hover:bg-amber-50 hover:text-amber-600"
                    : "text-white hover:bg-white/10"
                }`}
              >
                Fondatrice
              </button>
              <button
                onClick={() => scrollToSection("objectifs")}
                className={`text-left px-4 py-3 rounded-lg transition-colors font-medium ${
                  isScrolled
                    ? "text-gray-700 hover:bg-amber-50 hover:text-amber-600"
                    : "text-white hover:bg-white/10"
                }`}
              >
                Objectifs
              </button>

              {/* Mobile Language Selector */}
              <div
                className={`sm:hidden px-4 pt-3 mt-2 border-t ${
                  isScrolled ? "border-gray-200" : "border-white/30"
                }`}
              >
                <button
                  onClick={() => setLanguage(language === "fr" ? "en" : "fr")}
                  className={`flex items-center gap-3 w-full py-2 ${
                    isScrolled ? "text-gray-700" : "text-white"
                  }`}
                >
                  <Globe className="w-5 h-5" />
                  <span className="font-medium">
                    {language === "fr" ? "🇫🇷 Français" : "🇬🇧 English"}
                  </span>
                </button>
              </div>

              {/* Mobile CTA Buttons */}
              <div
                className={`flex flex-col gap-2 px-4 pt-3 mt-2 border-t ${
                  isScrolled ? "border-gray-200" : "border-white/30"
                }`}
              >
                <Button
                  onClick={() => scrollToSection("newsletter")}
                  className="w-full justify-center sm:hidden bg-gradient-to-r from-amber-500 to-orange-600 text-white font-semibold"
                >
                  Me notifier
                </Button>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};
