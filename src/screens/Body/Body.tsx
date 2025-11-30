import React, { useState, useEffect } from "react";
import { Header } from "../../components/Header";
import { LoadingScreen } from "../../components/LoadingScreen";
import { FooterSection } from "./sections/FooterSection";
import { ComingSoonHeroSection } from "./sections/ComingSoonHeroSection";
import { VisionSection } from "./sections/VisionSection";
import { ProblemSection } from "./sections/ProblemSection";
import { UpcomingFeaturesSection } from "./sections/UpcomingFeaturesSection";
import { ComingSoonFounderSection } from "./sections/ComingSoonFounderSection";
import { ObjectivesSection } from "./sections/ObjectivesSection";
import { TargetAudienceSection } from "./sections/TargetAudienceSection";
import { NewsletterSection } from "./sections/NewsletterSection";

export const Body = (): JSX.Element => {
  const [isLoading, setIsLoading] = useState(true);
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    // Simuler le chargement du contenu
    const timer = setTimeout(() => {
      setFadeOut(true);
      // Attendre la fin de l'animation fade-out avant de retirer le loader
      setTimeout(() => {
        setIsLoading(false);
      }, 500);
    }, 2500); // 2.5 secondes de loading

    return () => clearTimeout(timer);
  }, []);

  if (isLoading) {
    return (
      <div
        className={`transition-opacity duration-500 ${
          fadeOut ? "opacity-0" : "opacity-100"
        }`}
      >
        <LoadingScreen />
      </div>
    );
  }

  return (
    <div className="flex flex-col items-start relative w-full">
      <Header />

      <div className="flex flex-col w-full items-start relative animate-fadeIn">
        <div className="flex flex-col w-full items-start relative bg-white">
          <main className="flex flex-col w-full items-start relative">
            <ComingSoonHeroSection />
            <VisionSection />
            <ProblemSection />
            <UpcomingFeaturesSection />
            <ComingSoonFounderSection />
            <ObjectivesSection />
            <TargetAudienceSection />
            <NewsletterSection />
            <FooterSection />
          </main>
        </div>
      </div>
    </div>
  );
};
