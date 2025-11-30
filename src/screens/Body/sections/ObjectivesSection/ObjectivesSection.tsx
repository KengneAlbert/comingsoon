import React from "react";
import { Target, TrendingUp, Users, Globe, Award, Brain } from "lucide-react";
import { Badge } from "../../../../components/ui/badge";
import { Card, CardContent } from "../../../../components/ui/card";

export const ObjectivesSection = (): JSX.Element => {
  const objectives = [
    {
      icon: Brain,
      title: "Éveiller l'esprit entrepreneurial",
      description:
        "Former les enfants à penser comme des entrepreneurs dès leur plus jeune âge, développer leur créativité et leur capacité à identifier des opportunités.",
      impact: "10 000+ enfants formés d'ici 2028",
      color: "from-purple-500 to-purple-600",
      bgColor: "bg-purple-50",
    },
    {
      icon: Award,
      title: "Enseigner la gestion financière",
      description:
        "Transmettre les compétences essentielles : épargner, budgéter, investir intelligemment et comprendre la valeur de l'argent.",
      impact: "95% de compétences acquises",
      color: "from-amber-500 to-amber-600",
      bgColor: "bg-amber-50",
    },
    {
      icon: Users,
      title: "Briser le cycle de la pauvreté",
      description:
        "Donner aux enfants les outils pour créer de la richesse, éviter l'endettement et bâtir un avenir financier solide.",
      impact: "3 générations impactées",
      color: "from-green-500 to-green-600",
      bgColor: "bg-green-50",
    },
    {
      icon: Globe,
      title: "Créer une génération de leaders",
      description:
        "Former les futurs leaders économiques de l'Afrique, capables de créer des emplois et de contribuer au développement du continent.",
      impact: "500+ entreprises créées/an",
      color: "from-blue-500 to-blue-600",
      bgColor: "bg-blue-50",
    },
    {
      icon: TrendingUp,
      title: "Développer l'autonomie financière",
      description:
        "Permettre aux enfants de devenir financièrement indépendants et de prendre des décisions éclairées tout au long de leur vie.",
      impact: "80% d'autonomie à 18 ans",
      color: "from-slate-600 to-slate-700",
      bgColor: "bg-slate-50",
    },
    {
      icon: Target,
      title: "Préparer les milliardaires africains",
      description:
        "Inspirer et équiper les enfants pour qu'ils deviennent les entrepreneurs à succès et milliardaires de demain en Afrique.",
      impact: "100+ success stories/an",
      color: "from-amber-600 to-orange-600",
      bgColor: "bg-orange-50",
    },
  ];

  return (
    <section
      id="objectifs"
      className="relative w-full py-20 lg:py-32 bg-white overflow-hidden"
    >
      {/* Background décoratif */}
      <div className="absolute inset-0 opacity-5">
        <div className="adinkra-dots"></div>
      </div>
      <div className="absolute top-20 left-20 w-96 h-96 bg-gradient-to-br from-amber-200/30 to-purple-200/30 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 right-20 w-96 h-96 bg-gradient-to-br from-green-200/30 to-blue-200/30 rounded-full blur-3xl"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <Badge className="mb-6 px-6 py-3 bg-gradient-to-r from-green-500 to-blue-600 text-white border-transparent hover:shadow-lg transition-shadow">
            <Target className="w-4 h-4 mr-2" />
            Nos Objectifs
          </Badge>
          <h2 className="font-bold text-slate-900 text-4xl sm:text-5xl lg:text-6xl leading-tight mb-6">
            Ce que nous visons{" "}
            <span className="bg-gradient-to-r from-amber-600 via-purple-600 to-blue-600 bg-clip-text text-transparent">
              ensemble
            </span>
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
            Des objectifs ambitieux mais réalisables pour transformer l'avenir
            financier de l'Afrique, un enfant à la fois.
          </p>
        </div>

        {/* Objectifs Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {objectives.map((objective, index) => (
            <Card
              key={index}
              className={`${objective.bgColor} border-transparent hover:shadow-2xl transition-all duration-300 hover:transform hover:scale-105 group`}
            >
              <CardContent className="p-8">
                {/* Numéro et Icône */}
                <div className="flex items-start justify-between mb-6">
                  <div
                    className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${objective.color} flex items-center justify-center shadow-lg group-hover:shadow-xl transition-shadow`}
                  >
                    <objective.icon className="w-8 h-8 text-white" />
                  </div>
                  <div className="text-4xl font-bold text-slate-200">
                    {String(index + 1).padStart(2, "0")}
                  </div>
                </div>

                {/* Titre */}
                <h3 className="text-xl font-bold text-slate-900 mb-4">
                  {objective.title}
                </h3>

                {/* Description */}
                <p className="text-slate-700 leading-relaxed mb-6">
                  {objective.description}
                </p>

                {/* Impact */}
                <div className="pt-6 border-t border-slate-200">
                  <div className="flex items-center gap-2">
                    <TrendingUp className="w-4 h-4 text-green-600" />
                    <span className="text-sm font-semibold text-slate-900">
                      {objective.impact}
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Vision globale */}
        <Card className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 border-transparent shadow-2xl">
          <CardContent className="p-8 lg:p-12">
            <div className="max-w-4xl mx-auto text-center">
              <div className="w-20 h-20 mx-auto mb-6 rounded-2xl bg-gradient-to-r from-amber-500 to-purple-600 flex items-center justify-center shadow-xl">
                <Target className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-3xl lg:text-4xl font-bold text-white mb-6">
                Notre Vision d'Impact
              </h3>
              <p className="text-xl text-slate-300 leading-relaxed mb-8">
                D'ici 2030, nous visons à avoir formé{" "}
                <span className="font-bold text-amber-400">
                  plus de 100 000 enfants
                </span>{" "}
                à l'éducation financière, créé{" "}
                <span className="font-bold text-amber-400">
                  10 000 mini-entreprises
                </span>
                , et contribué à l'émergence d'une nouvelle génération
                d'entrepreneurs qui transformeront l'économie africaine.
              </p>
              <div className="grid grid-cols-3 gap-8 pt-8 border-t border-slate-700">
                <div>
                  <div className="text-3xl font-bold text-amber-400 mb-2">
                    100K+
                  </div>
                  <div className="text-sm text-slate-400">
                    Enfants formés d'ici 2030
                  </div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-amber-400 mb-2">
                    10K+
                  </div>
                  <div className="text-sm text-slate-400">
                    Mini-entreprises créées
                  </div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-amber-400 mb-2">
                    54
                  </div>
                  <div className="text-sm text-slate-400">
                    Pays africains couverts
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};
