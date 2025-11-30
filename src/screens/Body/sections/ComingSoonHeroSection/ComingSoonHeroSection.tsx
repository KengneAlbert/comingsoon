import React, { useState, useEffect } from "react";
import { Calendar, Bell, ArrowRight } from "lucide-react";
import { Badge } from "../../../../components/ui/badge";
import { Button } from "../../../../components/ui/button";
import Familly from "../../../../assets/familly.jpg";

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

export const ComingSoonHeroSection = (): JSX.Element => {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    // Date de lancement cible (exemple: 1er mars 2026)
    const launchDate = new Date("2026-03-01T00:00:00").getTime();

    const timer = setInterval(() => {
      const now = new Date().getTime();
      const difference = launchDate - now;

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor(
            (difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
          ),
          minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((difference % (1000 * 60)) / 1000),
        });
      }
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative w-full min-h-screen flex items-center justify-center pt-32 sm:pt-40 pb-20 px-4 sm:px-8 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 overflow-hidden">
      {/* Background Image avec overlay élégant */}
      <div className="absolute inset-0 z-0">
        <img
          src={Familly}
          alt="Background"
          className="w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-900/90 via-slate-800/85 to-slate-900/95"></div>
      </div>

      {/* Éléments décoratifs subtils */}
      <div className="absolute top-0 left-0 w-full h-full z-0 pointer-events-none">
        <div className="absolute top-20 left-10 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-slate-500/5 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-full h-full opacity-5">
          <div className="adinkra-dots"></div>
        </div>
      </div>

      <div className="relative w-full max-w-6xl mx-auto px-4 sm:px-8 z-10">
        <div className="flex flex-col items-center text-center space-y-8">
          {/* Badge Coming Soon */}
          <Badge className="bg-amber-500/10 backdrop-blur-md text-amber-300 hover:bg-amber-500/20 px-6 py-3 rounded-full flex items-center gap-2 border border-amber-500/20 shadow-lg">
            <Calendar className="w-4 h-4" />
            <span className="font-semibold text-sm tracking-wide">
              Lancement prévu • Mars 2026
            </span>
          </Badge>

          {/* Titre principal */}
          <div className="space-y-6 max-w-4xl mx-auto">
            <h1 className="font-bold text-white text-5xl sm:text-6xl md:text-7xl lg:text-8xl leading-tight tracking-tight">
              Bientôt Disponible
            </h1>
            <h2 className="font-bold text-3xl sm:text-4xl md:text-5xl leading-tight">
              <span className="text-slate-300">
                L'Académie d'Éducation Financière pour
              </span>
              <span className="block mt-2 bg-gradient-to-r from-amber-200 via-amber-300 to-amber-200 bg-clip-text text-transparent">
                Enfants
              </span>
            </h2>
          </div>

          {/* Description */}
          <p className="text-slate-300 text-lg sm:text-xl leading-relaxed max-w-3xl mx-auto font-light">
            Une plateforme révolutionnaire d'éducation financière qui transforme
            vos enfants en futurs entrepreneurs.{" "}
            <span className="text-white font-medium">
              Soyez parmi les premiers à rejoindre cette aventure unique.
            </span>
          </p>

          {/* Compte à rebours */}
          <div className="w-full max-w-4xl mx-auto py-8">
            <div className="grid grid-cols-4 gap-4 sm:gap-8">
              {[
                { value: timeLeft.days, label: "Jours" },
                { value: timeLeft.hours, label: "Heures" },
                { value: timeLeft.minutes, label: "Minutes" },
                { value: timeLeft.seconds, label: "Secondes" },
              ].map((item, index) => (
                <div
                  key={index}
                  className="bg-slate-800/50 backdrop-blur-md border border-slate-700/50 rounded-2xl p-4 sm:p-6"
                >
                  <div className="text-4xl sm:text-5xl md:text-6xl font-bold text-amber-300 mb-2">
                    {String(item.value).padStart(2, "0")}
                  </div>
                  <div className="text-xs sm:text-sm text-slate-400 uppercase tracking-wider">
                    {item.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* CTA */}
          <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto justify-center pt-4">
            <Button
              size="lg"
              className="bg-amber-500 hover:bg-amber-600 text-slate-900 font-bold text-lg px-10 py-7 h-auto rounded-xl shadow-2xl hover:shadow-amber-500/50 transition-all duration-300 transform hover:scale-105 group"
            >
              <span className="flex items-center gap-3">
                <Bell className="w-5 h-5" />
                Me notifier du lancement
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </span>
            </Button>
          </div>

          {/* Stats prévisionnelles */}
          <div className="grid grid-cols-3 gap-8 sm:gap-16 pt-8 border-t border-slate-700/50 w-full max-w-3xl">
            <div className="text-center">
              <div className="text-2xl sm:text-3xl font-bold text-amber-300">
                3
              </div>
              <div className="text-xs sm:text-sm text-slate-400">
                Tranches d'âge
              </div>
            </div>
            <div className="text-center">
              <div className="text-2xl sm:text-3xl font-bold text-amber-300">
                100+
              </div>
              <div className="text-xs sm:text-sm text-slate-400">
                Leçons interactives
              </div>
            </div>
            <div className="text-center">
              <div className="text-2xl sm:text-3xl font-bold text-amber-300">
                4
              </div>
              <div className="text-xs sm:text-sm text-slate-400">
                Sessions/an
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
