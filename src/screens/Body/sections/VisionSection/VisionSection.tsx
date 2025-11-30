import React from "react";
import { Sparkles, Target, Heart, Globe } from "lucide-react";
import { Badge } from "../../../../components/ui/badge";
import { Card, CardContent } from "../../../../components/ui/card";

export const VisionSection = (): JSX.Element => {
  return (
    <section className="relative w-full py-20 lg:py-32 bg-gradient-to-br from-slate-50 via-white to-slate-50 overflow-hidden">
      {/* Background décoratif subtil */}
      <div className="absolute inset-0 opacity-5">
        <div className="adinkra-dots"></div>
      </div>
      <div className="absolute top-20 right-20 w-96 h-96 bg-amber-100/30 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 left-20 w-96 h-96 bg-slate-200/30 rounded-full blur-3xl"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <Badge className="mb-6 px-6 py-3 bg-amber-500 text-white border-transparent hover:bg-amber-600 transition-colors">
            <Sparkles className="w-4 h-4 mr-2" />
            Notre Vision
          </Badge>
          <h2 className="font-bold text-slate-900 text-4xl sm:text-5xl lg:text-6xl leading-tight mb-6">
            Transformer l'avenir financier de{" "}
            <span className="bg-gradient-to-r from-amber-600 via-amber-500 to-amber-600 bg-clip-text text-transparent">
              l'Afrique
            </span>
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
            L'AEFE est née d'une conviction profonde : l'éducation financière
            doit commencer dès l'enfance pour créer une génération d'Africains
            autonomes et prospères.
          </p>
        </div>

        {/* Carte principale du projet */}
        <Card className="bg-white border-slate-200 shadow-2xl rounded-3xl overflow-hidden mb-16">
          <CardContent className="p-8 lg:p-12">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              {/* Texte */}
              <div className="space-y-6">
                <h3 className="text-3xl lg:text-4xl font-bold text-slate-900">
                  Qu'est-ce que l'AEFE ?
                </h3>
                <div className="space-y-4 text-slate-700 leading-relaxed text-lg">
                  <p>
                    L'
                    <span className="font-semibold text-slate-900">
                      Académie d'Éducation Financière pour les Enfants
                    </span>{" "}
                    est une plateforme digitale innovante qui enseigne aux
                    enfants de 5 à 16 ans les bases de la finance, de
                    l'entrepreneuriat et de la gestion de l'argent.
                  </p>
                  <p>
                    À travers un programme{" "}
                    <span className="font-semibold text-slate-900">
                      ludique, structuré et adapté à chaque tranche d'âge
                    </span>
                    , nous préparons les enfants à devenir des adultes
                    financièrement responsables et des entrepreneurs
                    visionnaires.
                  </p>
                  <p>
                    Inspirée des cultures africaines et animée par des experts,
                    l'AEFE offre{" "}
                    <span className="font-semibold text-slate-900">
                      4 sessions par an
                    </span>{" "}
                    avec des contenus interactifs, des jeux éducatifs, et des
                    projets concrets pour transformer l'apprentissage en
                    aventure passionnante.
                  </p>
                </div>
              </div>

              {/* Statistiques visuelles */}
              <div className="grid grid-cols-2 gap-6">
                {[
                  {
                    icon: Target,
                    value: "5-16 ans",
                    label: "Tranches d'âge",
                    color: "from-amber-500 to-orange-500",
                  },
                  {
                    icon: Globe,
                    value: "Toute l'Afrique",
                    label: "Accessible partout",
                    color: "from-slate-600 to-slate-800",
                  },
                  {
                    icon: Sparkles,
                    value: "100%",
                    label: "Contenu ludique",
                    color: "from-amber-600 to-amber-700",
                  },
                  {
                    icon: Heart,
                    value: "4/an",
                    label: "Sessions",
                    color: "from-slate-500 to-slate-700",
                  },
                ].map((stat, index) => (
                  <Card
                    key={index}
                    className="bg-gradient-to-br from-slate-50 to-white border-slate-200 shadow-lg hover:shadow-xl transition-shadow"
                  >
                    <CardContent className="p-6 text-center">
                      <div
                        className={`w-14 h-14 mx-auto mb-4 rounded-xl bg-gradient-to-r ${stat.color} flex items-center justify-center shadow-lg`}
                      >
                        <stat.icon className="w-7 h-7 text-white" />
                      </div>
                      <div className="text-2xl font-bold text-slate-900 mb-1">
                        {stat.value}
                      </div>
                      <div className="text-sm text-slate-600">{stat.label}</div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Points clés avec icônes */}
        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              icon: Target,
              title: "Mission",
              description:
                "Enseigner aux enfants les compétences financières essentielles dès le plus jeune âge pour qu'ils deviennent les milliardaires de demain.",
              color: "text-amber-600",
              bgColor: "bg-amber-50",
            },
            {
              icon: Heart,
              title: "Valeurs",
              description:
                "Excellence, authenticité africaine, innovation pédagogique et engagement total envers l'autonomisation financière des enfants.",
              color: "text-slate-700",
              bgColor: "bg-slate-50",
            },
            {
              icon: Globe,
              title: "Impact",
              description:
                "Créer une génération d'entrepreneurs africains éduqués financièrement, capables de construire une Afrique prospère et autonome.",
              color: "text-amber-700",
              bgColor: "bg-amber-50",
            },
          ].map((item, index) => (
            <Card
              key={index}
              className={`${item.bgColor} border-transparent hover:shadow-xl transition-shadow`}
            >
              <CardContent className="p-8 text-center">
                <div
                  className={`w-16 h-16 mx-auto mb-6 rounded-2xl ${item.bgColor} border-2 border-slate-200 flex items-center justify-center`}
                >
                  <item.icon className={`w-8 h-8 ${item.color}`} />
                </div>
                <h4 className="text-xl font-bold text-slate-900 mb-4">
                  {item.title}
                </h4>
                <p className="text-slate-700 leading-relaxed">
                  {item.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
