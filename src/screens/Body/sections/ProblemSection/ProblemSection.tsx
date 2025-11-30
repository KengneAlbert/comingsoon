import React from "react";
import { AlertCircle, TrendingDown, BookOpen, Users } from "lucide-react";
import { Badge } from "../../../../components/ui/badge";
import { Card, CardContent } from "../../../../components/ui/card";

export const ProblemSection = (): JSX.Element => {
  const problems = [
    {
      icon: BookOpen,
      title: "Absence dans les programmes scolaires",
      description:
        "L'éducation financière n'est pas enseignée dans les écoles africaines, laissant les enfants sans les compétences nécessaires pour gérer leur avenir financier.",
      stat: "0%",
      statLabel: "des écoles enseignent la finance",
    },
    {
      icon: TrendingDown,
      title: "Dépendance financière",
      description:
        "Sans éducation financière précoce, les jeunes adultes se retrouvent endettés, incapables d'épargner ou d'investir, perpétuant le cycle de la pauvreté.",
      stat: "85%",
      statLabel: "des adultes n'ont jamais épargné",
    },
    {
      icon: Users,
      title: "Manque de modèles entrepreneuriaux",
      description:
        "Les enfants manquent d'exemples et de formations pour développer leur esprit entrepreneurial, limitant leurs opportunités futures.",
      stat: "10%",
      statLabel: "des jeunes créent leur entreprise",
    },
  ];

  return (
    <section className="relative w-full py-20 lg:py-32 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 overflow-hidden">
      {/* Background décoratif */}
      <div className="absolute inset-0 opacity-5">
        <div className="kente-pattern"></div>
      </div>
      <div className="absolute top-20 left-20 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 right-20 w-96 h-96 bg-red-500/10 rounded-full blur-3xl"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <Badge className="mb-6 px-6 py-3 bg-red-500/20 text-red-300 border border-red-500/30 hover:bg-red-500/30 transition-colors">
            <AlertCircle className="w-4 h-4 mr-2" />
            Le Problème à Résoudre
          </Badge>
          <h2 className="font-bold text-white text-4xl sm:text-5xl lg:text-6xl leading-tight mb-6">
            Un défi urgent pour{" "}
            <span className="bg-gradient-to-r from-amber-300 via-amber-200 to-amber-300 bg-clip-text text-transparent">
              l'Afrique
            </span>
          </h2>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed">
            L'absence d'éducation financière dès l'enfance crée des conséquences
            dramatiques sur l'avenir économique de l'Afrique.
          </p>
        </div>

        {/* Problèmes principaux */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {problems.map((problem, index) => (
            <Card
              key={index}
              className="bg-slate-800/50 backdrop-blur-md border-slate-700/50 hover:border-amber-500/30 transition-all duration-300 hover:transform hover:scale-105"
            >
              <CardContent className="p-8">
                {/* Icône */}
                <div className="w-16 h-16 mb-6 rounded-xl bg-gradient-to-br from-red-500/20 to-amber-500/20 border border-red-500/30 flex items-center justify-center">
                  <problem.icon className="w-8 h-8 text-red-400" />
                </div>

                {/* Titre */}
                <h3 className="text-xl font-bold text-white mb-4">
                  {problem.title}
                </h3>

                {/* Description */}
                <p className="text-slate-300 leading-relaxed mb-6">
                  {problem.description}
                </p>

                {/* Statistique */}
                <div className="pt-6 border-t border-slate-700/50">
                  <div className="text-3xl font-bold text-amber-400 mb-1">
                    {problem.stat}
                  </div>
                  <div className="text-sm text-slate-400">
                    {problem.statLabel}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Citation impactante */}
        <Card className="bg-gradient-to-r from-amber-500/10 via-amber-500/5 to-amber-500/10 border-amber-500/20 backdrop-blur-md">
          <CardContent className="p-8 lg:p-12">
            <div className="max-w-4xl mx-auto text-center">
              <div className="text-6xl text-amber-400/30 mb-4">"</div>
              <blockquote className="text-2xl lg:text-3xl font-medium text-white leading-relaxed mb-6">
                Si nous voulons briser le cycle de la pauvreté en Afrique, nous
                devons commencer par enseigner l'éducation financière à nos
                enfants dès le plus jeune âge.
              </blockquote>
              <cite className="text-amber-300 font-semibold text-lg not-italic">
                — Stéphanie Mbida, Fondatrice de l'AEFE
              </cite>
            </div>
          </CardContent>
        </Card>

        {/* Solution teaser */}
        <div className="text-center mt-16">
          <p className="text-slate-300 text-lg mb-6">
            C'est pourquoi nous avons créé l'AEFE
          </p>
          <div className="inline-flex items-center gap-2 text-amber-400 font-semibold">
            <span>Une solution concrète et accessible</span>
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 9l-7 7-7-7"
              />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
};
