import React from "react";
import { Users, Baby, GraduationCap, UserCircle, Heart } from "lucide-react";
import { Badge } from "../../../../components/ui/badge";
import { Card, CardContent } from "../../../../components/ui/card";

export const TargetAudienceSection = (): JSX.Element => {
  const audiences = [
    {
      icon: Baby,
      title: "Les Petits Épargnants",
      ageRange: "5-8 ans",
      description:
        "Enfants en début de scolarité qui découvrent le monde de l'argent et apprennent les bases de l'épargne de manière ludique.",
      needs: [
        "Comprendre ce qu'est l'argent",
        "Distinguer besoins et désirs",
        "Apprendre à épargner",
        "Gérer une petite tirelire",
      ],
      color: "from-green-500 to-emerald-600",
      bgColor: "bg-green-50",
    },
    {
      icon: GraduationCap,
      title: "Les Jeunes Gestionnaires",
      ageRange: "9-12 ans",
      description:
        "Pré-adolescents capables de gérer un budget simple et de commencer à gagner leurs premiers revenus grâce à de petites activités.",
      needs: [
        "Gérer un budget personnel",
        "Gagner de l'argent de poche",
        "Comprendre les dépenses",
        "Lancer un mini-projet",
      ],
      color: "from-blue-500 to-cyan-600",
      bgColor: "bg-blue-50",
    },
    {
      icon: UserCircle,
      title: "Les Futurs Entrepreneurs",
      ageRange: "13-16 ans",
      description:
        "Adolescents prêts à comprendre les concepts avancés d'investissement et à créer leur première micro-entreprise avec accompagnement.",
      needs: [
        "Investir intelligemment",
        "Calculer profits et marges",
        "Créer une micro-entreprise",
        "Planifier leur avenir financier",
      ],
      color: "from-purple-500 to-violet-600",
      bgColor: "bg-purple-50",
    },
  ];

  const parentProfile = {
    icon: Heart,
    title: "Les Parents Visionnaires",
    description:
      "Parents africains conscients de l'importance de l'éducation financière et qui souhaitent offrir à leurs enfants les compétences que l'école ne leur enseigne pas.",
    characteristics: [
      "Soucieux de l'avenir de leurs enfants",
      "Veulent briser le cycle de la dépendance financière",
      "Recherchent des solutions éducatives de qualité",
      "Désirent transmettre des valeurs entrepreneuriales",
      "Actifs dans l'éducation de leurs enfants",
      "Prêts à investir dans leur formation",
    ],
  };

  return (
    <section className="relative w-full py-20 lg:py-32 bg-gradient-to-br from-slate-50 via-white to-slate-50 overflow-hidden">
      {/* Background décoratif */}
      <div className="absolute inset-0 opacity-5">
        <div className="african-zigzag"></div>
      </div>
      <div className="absolute top-20 right-20 w-96 h-96 bg-gradient-to-br from-purple-200/30 to-blue-200/30 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 left-20 w-96 h-96 bg-gradient-to-br from-green-200/30 to-amber-200/30 rounded-full blur-3xl"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <Badge className="mb-6 px-6 py-3 bg-gradient-to-r from-purple-500 to-blue-600 text-white border-transparent hover:shadow-lg transition-shadow">
            <Users className="w-4 h-4 mr-2" />
            Nos Cibles
          </Badge>
          <h2 className="font-bold text-slate-900 text-4xl sm:text-5xl lg:text-6xl leading-tight mb-6">
            Pour qui est{" "}
            <span className="bg-gradient-to-r from-amber-600 via-purple-600 to-blue-600 bg-clip-text text-transparent">
              l'AEFE ?
            </span>
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
            Une plateforme conçue pour répondre aux besoins spécifiques de
            chaque tranche d'âge et de chaque famille.
          </p>
        </div>

        {/* Tranches d'âge - Enfants */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold text-slate-900 text-center mb-8">
            Nos Jeunes Apprenants
          </h3>
          <div className="grid md:grid-cols-3 gap-8">
            {audiences.map((audience, index) => (
              <Card
                key={index}
                className={`${audience.bgColor} border-transparent hover:shadow-2xl transition-all duration-300 hover:transform hover:scale-105`}
              >
                <CardContent className="p-8">
                  {/* Header */}
                  <div className="text-center mb-6">
                    <div
                      className={`w-20 h-20 mx-auto mb-4 rounded-2xl bg-gradient-to-r ${audience.color} flex items-center justify-center shadow-lg`}
                    >
                      <audience.icon className="w-10 h-10 text-white" />
                    </div>
                    <div className="inline-block px-4 py-2 rounded-full bg-white shadow-sm mb-3">
                      <span className="font-bold text-slate-700">
                        {audience.ageRange}
                      </span>
                    </div>
                    <h4 className="text-xl font-bold text-slate-900 mb-3">
                      {audience.title}
                    </h4>
                    <p className="text-slate-700 text-sm leading-relaxed">
                      {audience.description}
                    </p>
                  </div>

                  {/* Besoins */}
                  <div className="pt-6 border-t border-slate-200">
                    <h5 className="font-semibold text-slate-900 mb-4 text-sm">
                      Ce qu'ils apprennent :
                    </h5>
                    <ul className="space-y-2">
                      {audience.needs.map((need, needIndex) => (
                        <li
                          key={needIndex}
                          className="flex items-start gap-2 text-sm"
                        >
                          <span className="text-green-500 font-bold">✓</span>
                          <span className="text-slate-700">{need}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Profil Parents */}
        <Card className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 border-transparent shadow-2xl">
          <CardContent className="p-8 lg:p-12">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              {/* Contenu */}
              <div>
                <div className="flex items-center gap-4 mb-6">
                  <div
                    className={`w-16 h-16 rounded-2xl bg-gradient-to-r from-amber-500 to-orange-600 flex items-center justify-center shadow-lg`}
                  >
                    <parentProfile.icon className="w-8 h-8 text-white" />
                  </div>
                  <div>
                    <Badge className="mb-2 bg-amber-500/20 text-amber-300 border-amber-500/30">
                      Profil Parent
                    </Badge>
                    <h3 className="text-2xl font-bold text-white">
                      {parentProfile.title}
                    </h3>
                  </div>
                </div>
                <p className="text-slate-300 text-lg leading-relaxed mb-8">
                  {parentProfile.description}
                </p>
              </div>

              {/* Caractéristiques */}
              <div className="grid grid-cols-2 gap-4">
                {parentProfile.characteristics.map((char, index) => (
                  <div
                    key={index}
                    className="bg-slate-800/50 backdrop-blur-md border border-slate-700/50 rounded-xl p-4 hover:border-amber-500/30 transition-colors"
                  >
                    <div className="flex items-start gap-2">
                      <span className="text-amber-400 font-bold">✓</span>
                      <span className="text-slate-300 text-sm leading-relaxed">
                        {char}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Statistiques de la cible */}
        <div className="grid md:grid-cols-4 gap-6 mt-16">
          {[
            {
              value: "3",
              label: "Tranches d'âge",
              sublabel: "5 à 16 ans",
            },
            {
              value: "54",
              label: "Pays africains",
              sublabel: "Accessible partout",
            },
            {
              value: "100%",
              label: "Familles",
              sublabel: "Tous concernés",
            },
            {
              value: "Digital",
              label: "Plateforme",
              sublabel: "En ligne",
            },
          ].map((stat, index) => (
            <Card
              key={index}
              className="bg-white border-slate-200 hover:shadow-xl transition-shadow"
            >
              <CardContent className="p-6 text-center">
                <div className="text-3xl font-bold text-slate-900 mb-2">
                  {stat.value}
                </div>
                <div className="text-sm font-semibold text-slate-700 mb-1">
                  {stat.label}
                </div>
                <div className="text-xs text-slate-500">{stat.sublabel}</div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
