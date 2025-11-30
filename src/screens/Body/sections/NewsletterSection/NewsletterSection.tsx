import React, { useState } from "react";
import { Mail, Bell, CheckCircle, Loader2, ArrowRight } from "lucide-react";
import { Badge } from "../../../../components/ui/badge";
import { Button } from "../../../../components/ui/button";
import { Card, CardContent } from "../../../../components/ui/card";

export const NewsletterSection = (): JSX.Element => {
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    // Simulation d'envoi - à remplacer par votre API
    await new Promise((resolve) => setTimeout(resolve, 1500));

    setIsLoading(false);
    setIsSubmitted(true);

    // Reset après 5 secondes
    setTimeout(() => {
      setIsSubmitted(false);
      setEmail("");
    }, 5000);
  };

  return (
    <section
      id="newsletter"
      className="relative w-full py-20 lg:py-32 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 overflow-hidden"
    >
      {/* Background décoratif */}
      <div className="absolute inset-0 opacity-5">
        <div className="kente-pattern"></div>
      </div>
      <div className="absolute top-20 left-20 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-20 right-20 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <Card className="bg-gradient-to-br from-amber-500 via-amber-600 to-orange-600 border-transparent shadow-2xl overflow-hidden">
          <CardContent className="p-0">
            <div className="grid lg:grid-cols-2 gap-0">
              {/* Contenu gauche */}
              <div className="p-8 lg:p-12 text-white">
                <Badge className="mb-6 bg-white/20 text-white hover:bg-white/30 border-transparent">
                  <Bell className="w-4 h-4 mr-2" />
                  Lancement Mars 2026
                </Badge>

                <h2 className="text-3xl lg:text-4xl font-bold mb-6 leading-tight">
                  Soyez les premiers informés du lancement
                </h2>

                <p className="text-lg text-white/90 leading-relaxed mb-8">
                  Inscrivez-vous dès maintenant pour recevoir :
                </p>

                <ul className="space-y-4 mb-8">
                  {[
                    "Une notification exclusive du lancement",
                    "Un accès prioritaire à la plateforme",
                    "Des réductions spéciales early-bird",
                    "Des contenus exclusifs en avant-première",
                  ].map((benefit, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <CheckCircle className="w-6 h-6 flex-shrink-0 mt-0.5" />
                      <span className="text-white/95">{benefit}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex items-center gap-2 text-white/80 text-sm">
                  <Mail className="w-4 h-4" />
                  <span>Aucun spam • Désinscription facile</span>
                </div>
              </div>

              {/* Formulaire droite */}
              <div className="bg-white p-8 lg:p-12 flex flex-col justify-center">
                {!isSubmitted ? (
                  <>
                    <h3 className="text-2xl font-bold text-slate-900 mb-6">
                      Rejoignez la liste d'attente
                    </h3>

                    <form onSubmit={handleSubmit} className="space-y-6">
                      {/* Nom */}
                      <div>
                        <label
                          htmlFor="name"
                          className="block text-sm font-semibold text-slate-700 mb-2"
                        >
                          Votre nom complet
                        </label>
                        <input
                          type="text"
                          id="name"
                          required
                          className="w-full px-4 py-3 rounded-xl border-2 border-slate-200 focus:border-amber-500 focus:outline-none transition-colors text-slate-900"
                          placeholder="Ex: Marie Kouassi"
                        />
                      </div>

                      {/* Email */}
                      <div>
                        <label
                          htmlFor="email"
                          className="block text-sm font-semibold text-slate-700 mb-2"
                        >
                          Votre adresse email
                        </label>
                        <input
                          type="email"
                          id="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className="w-full px-4 py-3 rounded-xl border-2 border-slate-200 focus:border-amber-500 focus:outline-none transition-colors text-slate-900"
                          placeholder="exemple@email.com"
                        />
                      </div>

                      {/* Pays */}
                      <div>
                        <label
                          htmlFor="country"
                          className="block text-sm font-semibold text-slate-700 mb-2"
                        >
                          Votre pays
                        </label>
                        <select
                          id="country"
                          required
                          className="w-full px-4 py-3 rounded-xl border-2 border-slate-200 focus:border-amber-500 focus:outline-none transition-colors text-slate-900"
                        >
                          <option value="">Sélectionnez votre pays</option>
                          <option value="CM">Cameroun</option>
                          <option value="CI">Côte d'Ivoire</option>
                          <option value="SN">Sénégal</option>
                          <option value="BJ">Bénin</option>
                          <option value="TG">Togo</option>
                          <option value="GH">Ghana</option>
                          <option value="NG">Nigeria</option>
                          <option value="CD">RD Congo</option>
                          <option value="GA">Gabon</option>
                          <option value="MA">Maroc</option>
                          <option value="OTHER">Autre</option>
                        </select>
                      </div>

                      {/* Nombre d'enfants */}
                      <div>
                        <label
                          htmlFor="children"
                          className="block text-sm font-semibold text-slate-700 mb-2"
                        >
                          Nombre d'enfants (5-16 ans)
                        </label>
                        <select
                          id="children"
                          required
                          className="w-full px-4 py-3 rounded-xl border-2 border-slate-200 focus:border-amber-500 focus:outline-none transition-colors text-slate-900"
                        >
                          <option value="">Sélectionnez</option>
                          <option value="1">1 enfant</option>
                          <option value="2">2 enfants</option>
                          <option value="3">3 enfants</option>
                          <option value="4+">4 enfants ou plus</option>
                        </select>
                      </div>

                      {/* Bouton */}
                      <Button
                        type="submit"
                        disabled={isLoading}
                        className="w-full bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white font-bold text-lg px-8 py-6 h-auto rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
                      >
                        {isLoading ? (
                          <span className="flex items-center gap-3 justify-center">
                            <Loader2 className="w-5 h-5 animate-spin" />
                            Inscription en cours...
                          </span>
                        ) : (
                          <span className="flex items-center gap-3 justify-center">
                            <Bell className="w-5 h-5" />
                            Me notifier du lancement
                            <ArrowRight className="w-5 h-5" />
                          </span>
                        )}
                      </Button>
                    </form>

                    <p className="text-xs text-slate-500 text-center mt-6">
                      En vous inscrivant, vous acceptez de recevoir nos
                      communications. Vous pouvez vous désinscrire à tout
                      moment.
                    </p>
                  </>
                ) : (
                  <div className="text-center py-12">
                    <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-green-100 flex items-center justify-center">
                      <CheckCircle className="w-10 h-10 text-green-600" />
                    </div>
                    <h3 className="text-2xl font-bold text-slate-900 mb-4">
                      Merci pour votre inscription !
                    </h3>
                    <p className="text-lg text-slate-600 mb-6">
                      Vous recevrez une notification dès le lancement de la
                      plateforme en Mars 2026.
                    </p>
                    <Badge className="bg-green-100 text-green-700 hover:bg-green-100">
                      <CheckCircle className="w-4 h-4 mr-2" />
                      Inscription confirmée
                    </Badge>
                  </div>
                )}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Compteur d'inscrits */}
        <div className="text-center mt-12">
          <p className="text-slate-400 text-sm mb-2">
            Rejoignez les familles déjà inscrites
          </p>
          <div className="flex items-center justify-center gap-2">
            <div className="flex -space-x-3">
              {[1, 2, 3, 4, 5].map((i) => (
                <div
                  key={i}
                  className="w-10 h-10 rounded-full bg-gradient-to-br from-amber-400 to-orange-500 border-2 border-slate-900 flex items-center justify-center text-white font-bold text-sm"
                >
                  {String.fromCharCode(64 + i)}
                </div>
              ))}
            </div>
            <span className="text-amber-400 font-bold text-lg ml-2">
              +1,247 familles
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
