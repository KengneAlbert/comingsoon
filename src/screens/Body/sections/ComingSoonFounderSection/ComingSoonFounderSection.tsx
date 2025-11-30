import React from "react";
import { Badge } from "../../../../components/ui/badge";
import { Card } from "../../../../components/ui/card";
import Founder from "../../../../assets/stephanie.jpg";
import {
  Youtube,
  GraduationCap,
  Users,
  Briefcase,
  Heart,
  Sparkles,
} from "lucide-react";

export const ComingSoonFounderSection = (): JSX.Element => {
  const stats = [
    {
      icon: Youtube,
      value: "600K+",
      label: "Abonnés Youtube",
      color: "text-red-500",
    },
    {
      icon: GraduationCap,
      value: "15+",
      label: "Années d'expérience",
      color: "text-amber-600",
    },
    {
      icon: Users,
      value: "2K+",
      label: "Membres tontine",
      color: "text-purple-600",
    },
    {
      icon: Briefcase,
      value: "1000+",
      label: "Entrepreneurs formés",
      color: "text-slate-700",
    },
  ];

  return (
    <section
      id="fondatrice"
      className="relative w-full py-20 lg:py-32 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 overflow-hidden"
    >
      {/* Background décoratif */}
      <div className="absolute inset-0 opacity-5">
        <div className="kente-pattern"></div>
      </div>
      <div className="absolute top-20 right-20 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 left-20 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <Badge className="mb-6 px-6 py-3 bg-amber-500/20 text-amber-300 border border-amber-500/30 hover:bg-amber-500/30 transition-colors">
            <Heart className="w-4 h-4 mr-2" />
            La Fondatrice
          </Badge>
          <h2 className="font-bold text-white text-4xl sm:text-5xl lg:text-6xl leading-tight mb-6">
            L'Expertise de{" "}
            <span className="bg-gradient-to-r from-amber-300 via-amber-200 to-amber-300 bg-clip-text text-transparent">
              Stéphanie Mbida
            </span>
          </h2>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed">
            Une visionnaire reconnue qui a déjà transformé la vie de milliers
            d'entrepreneurs
          </p>
        </div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          {/* Image */}
          <div className="relative">
            <div className="absolute -top-6 -left-6 w-full h-full bg-gradient-to-br from-amber-500/20 to-purple-500/20 rounded-3xl blur-xl"></div>
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-slate-700/50">
              <img
                src={Founder}
                alt="Stéphanie Mbida"
                className="w-full h-[500px] object-cover"
                onError={(e) => {
                  e.currentTarget.src =
                    "https://ui-avatars.com/api/?name=Stephanie+Mbida&size=800&background=f59e0b&color=fff&bold=true";
                }}
              />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-slate-900/95 via-slate-900/80 to-transparent p-8">
                <div className="flex items-start gap-3">
                  <Sparkles className="w-6 h-6 text-amber-400 flex-shrink-0 mt-1" />
                  <div>
                    <p className="text-white text-lg font-medium italic mb-2">
                      "Préparons ensemble les futurs milliardaires africains en
                      leur enseignant l'éducation financière dès le bas âge."
                    </p>
                    <p className="text-amber-300 text-sm font-semibold">
                      — Stéphanie Mbida
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="space-y-6">
            <Card className="bg-slate-800/50 backdrop-blur-md border-slate-700/50 p-8">
              <h3 className="text-2xl font-bold text-white mb-6">
                Une Experte Reconnue
              </h3>
              <div className="space-y-4 text-slate-300 leading-relaxed">
                <p>
                  <span className="font-semibold text-amber-400">
                    Stéphanie Mbida
                  </span>{" "}
                  est une entrepreneure visionnaire avec plus de 15 années
                  d'expérience dans l'entrepreneuriat et l'éducation financière.
                </p>
                <p>
                  Créatrice de la chaîne YouTube{" "}
                  <span className="font-semibold text-white">
                    "Parlons de Business"
                  </span>{" "}
                  avec plus de 600K abonnés, elle inspire quotidiennement des
                  milliers d'Africains à prendre en main leur avenir financier.
                </p>
                <p>
                  Fondatrice de{" "}
                  <span className="font-semibold text-white">
                    l'École de l'Entrepreneuriat
                  </span>{" "}
                  qui a formé plus de 1000 entrepreneurs, et créatrice de{" "}
                  <span className="font-semibold text-white">
                    la plus grande tontine africaine
                  </span>{" "}
                  avec 2K+ membres, elle a prouvé son engagement envers
                  l'autonomisation financière.
                </p>
                <p className="text-amber-300 font-medium">
                  Face au constat que l'éducation financière est absente des
                  écoles, elle a créé l'AEFE pour préparer les futurs
                  milliardaires africains de demain.
                </p>
              </div>
            </Card>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <Card
              key={index}
              className="bg-slate-800/50 backdrop-blur-md border-slate-700/50 hover:border-amber-500/30 transition-all duration-300 hover:transform hover:scale-105"
            >
              <div className="p-6 text-center">
                <stat.icon className={`w-8 h-8 mx-auto mb-3 ${stat.color}`} />
                <div className="text-3xl font-bold text-white mb-1">
                  {stat.value}
                </div>
                <div className="text-sm text-slate-400">{stat.label}</div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
