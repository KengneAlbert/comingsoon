import React from "react";
import {
  Gamepad2,
  Award,
  Video,
  Users,
  TrendingUp,
  Shield,
  Sparkles,
  BookOpen,
} from "lucide-react";
import { Badge } from "../../../../components/ui/badge";
import { Card, CardContent } from "../../../../components/ui/card";

export const UpcomingFeaturesSection = (): JSX.Element => {
  const features = [
    {
      icon: Gamepad2,
      title: "Apprentissage gamifié",
      description:
        "Jeux interactifs, badges, trophées et missions quotidiennes pour apprendre en s'amusant.",
      color: "from-purple-500 to-purple-600",
      bgColor: "bg-purple-50",
      highlights: ["Quiz ludiques", "Système de points", "Classements"],
    },
    {
      icon: Video,
      title: "Vidéos pédagogiques",
      description:
        "Contenus vidéos adaptés à chaque âge avec des exemples concrets et inspirés de la culture africaine.",
      color: "from-amber-500 to-amber-600",
      bgColor: "bg-amber-50",
      highlights: ["Animations 3D", "Cas pratiques", "Histoires captivantes"],
    },
    {
      icon: Award,
      title: "Projets entrepreneuriaux",
      description:
        "Création de mini-entreprises guidées pour mettre en pratique les compétences acquises.",
      color: "from-green-500 to-green-600",
      bgColor: "bg-green-50",
      highlights: ["Business plan", "Vente réelle", "Gestion profits"],
    },
    {
      icon: Users,
      title: "Sessions live avec experts",
      description:
        "Rencontres virtuelles trimestrielles avec des entrepreneurs et experts financiers africains.",
      color: "from-blue-500 to-blue-600",
      bgColor: "bg-blue-50",
      highlights: ["Q&A interactives", "Mentoring", "Témoignages"],
    },
    {
      icon: TrendingUp,
      title: "Suivi de progression",
      description:
        "Tableaux de bord pour enfants et parents avec rapports détaillés et recommandations personnalisées.",
      color: "from-slate-600 to-slate-700",
      bgColor: "bg-slate-50",
      highlights: ["Analytics", "Rapports", "Objectifs"],
    },
    {
      icon: Shield,
      title: "Environnement sécurisé",
      description:
        "Plateforme 100% sécurisée avec contrôle parental avancé et protection des données enfants.",
      color: "from-red-500 to-red-600",
      bgColor: "bg-red-50",
      highlights: ["Contrôle parental", "Données cryptées", "Modération"],
    },
  ];

  return (
    <section
      id="fonctionnalites"
      className="relative w-full py-20 lg:py-32 bg-white overflow-hidden"
    >
      {/* Background décoratif */}
      <div className="absolute inset-0 opacity-5">
        <div className="african-zigzag"></div>
      </div>
      <div className="absolute top-20 left-20 w-96 h-96 bg-gradient-to-br from-amber-200/30 to-purple-200/30 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 right-20 w-96 h-96 bg-gradient-to-br from-blue-200/30 to-green-200/30 rounded-full blur-3xl"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <Badge className="mb-6 px-6 py-3 bg-gradient-to-r from-amber-500 to-purple-600 text-white border-transparent hover:shadow-lg transition-shadow">
            <Sparkles className="w-4 h-4 mr-2" />
            Fonctionnalités à Venir
          </Badge>
          <h2 className="font-bold text-slate-900 text-4xl sm:text-5xl lg:text-6xl leading-tight mb-6">
            Une plateforme{" "}
            <span className="bg-gradient-to-r from-amber-600 via-purple-600 to-amber-600 bg-clip-text text-transparent">
              complète et innovante
            </span>
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
            Découvrez les fonctionnalités qui feront de l'AEFE la meilleure
            plateforme d'éducation financière pour enfants en Afrique.
          </p>
        </div>

        {/* Grid de fonctionnalités */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {features.map((feature, index) => (
            <Card
              key={index}
              className={`${feature.bgColor} border-transparent hover:shadow-2xl transition-all duration-300 hover:transform hover:scale-105 group`}
            >
              <CardContent className="p-8">
                {/* Icône */}
                <div
                  className={`w-16 h-16 mb-6 rounded-2xl bg-gradient-to-r ${feature.color} flex items-center justify-center shadow-lg group-hover:shadow-xl transition-shadow`}
                >
                  <feature.icon className="w-8 h-8 text-white" />
                </div>

                {/* Titre */}
                <h3 className="text-xl font-bold text-slate-900 mb-4">
                  {feature.title}
                </h3>

                {/* Description */}
                <p className="text-slate-700 leading-relaxed mb-6">
                  {feature.description}
                </p>

                {/* Highlights */}
                <div className="flex flex-wrap gap-2">
                  {feature.highlights.map((highlight, hIndex) => (
                    <span
                      key={hIndex}
                      className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-white/80 text-slate-700 border border-slate-200"
                    >
                      {highlight}
                    </span>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Section des 3 parcours d'âge */}
        <div className="bg-gradient-to-br from-slate-50 to-white rounded-3xl p-8 lg:p-12 shadow-xl border border-slate-200">
          <div className="text-center mb-12">
            <Badge className="mb-6 px-5 py-2 bg-slate-900 text-white">
              <BookOpen className="w-4 h-4 mr-2" />3 Parcours Adaptés
            </Badge>
            <h3 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">
              Progressif et personnalisé
            </h3>
            <p className="text-lg text-slate-600 max-w-3xl mx-auto">
              Chaque tranche d'âge dispose d'un parcours spécialement conçu pour
              son niveau de développement et ses capacités d'apprentissage.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                age: "5-8 ans",
                title: "Les Petits Épargnants",
                modules: [
                  "Comprendre l'argent",
                  "Besoins vs Désirs",
                  "Épargne",
                ],
                color: "from-green-500 to-emerald-600",
              },
              {
                age: "9-12 ans",
                title: "Les Jeunes Gestionnaires",
                modules: ["Budget simple", "Premiers revenus", "Mini-projet"],
                color: "from-blue-500 to-cyan-600",
              },
              {
                age: "13-16 ans",
                title: "Les Futurs Entrepreneurs",
                modules: [
                  "Investissement",
                  "Profit & marges",
                  "Micro-entreprise",
                ],
                color: "from-purple-500 to-violet-600",
              },
            ].map((level, index) => (
              <Card
                key={index}
                className="bg-white border-slate-200 hover:shadow-xl transition-shadow"
              >
                <CardContent className="p-6">
                  <div
                    className={`inline-block px-4 py-2 rounded-full bg-gradient-to-r ${level.color} text-white font-bold text-sm mb-4`}
                  >
                    {level.age}
                  </div>
                  <h4 className="text-xl font-bold text-slate-900 mb-4">
                    {level.title}
                  </h4>
                  <ul className="space-y-2">
                    {level.modules.map((module, mIndex) => (
                      <li
                        key={mIndex}
                        className="flex items-start gap-2 text-slate-700"
                      >
                        <span className="text-green-500 font-bold">✓</span>
                        <span>{module}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
