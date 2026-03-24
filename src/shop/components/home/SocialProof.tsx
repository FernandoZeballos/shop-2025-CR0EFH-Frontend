"use client";

import { useState, useEffect } from "react";
import { Star, User, Quote, Send, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

interface Review {
  name: string;
  text: string;
  rating: number;
  date: string;
}

const INITIAL_REVIEWS: Review[] = [
  {
    name: "Carolina Méndez",
    text: "La atención es excelente y los productos tienen una calidad increíble. ¡Súper recomendados!",
    rating: 5,
    date: "2024-03-15",
  },
  {
    name: "Ricardo Torres",
    text: "Muy conforme con mi compra. El envío llegó a tiempo y el talle fue perfecto.",
    rating: 5,
    date: "2024-03-10",
  },
  {
    name: "Sofía Martínez",
    text: "Me encantó el packaging y los detalles. Se nota que hay mucho amor en lo que hacen.",
    rating: 4,
    date: "2024-03-05",
  },
];

export const SocialProof = () => {
  const [reviews, setReviews] = useState<Review[]>(INITIAL_REVIEWS);
  const [name, setName] = useState("");
  const [text, setText] = useState("");
  const [rating, setRating] = useState(5);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showForm, setShowForm] = useState(false);

  // Cargar reseñas de localStorage si existen
  useEffect(() => {
    const saved = localStorage.getItem("user_reviews");
    if (saved) {
      try {
        setReviews([...INITIAL_REVIEWS, ...JSON.parse(saved)]);
      } catch (e) {
        console.error("Error loading reviews", e);
      }
    }
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !text) return;

    setIsSubmitting(true);
    
    setTimeout(() => {
      const newReview: Review = {
        name,
        text,
        rating,
        date: new Date().toISOString().split("T")[0],
      };

      const updatedReviews = [newReview, ...reviews.filter(r => !INITIAL_REVIEWS.includes(r))];
      localStorage.setItem("user_reviews", JSON.stringify(updatedReviews));
      
      setReviews([newReview, ...reviews]);
      setName("");
      setText("");
      setRating(5);
      setIsSubmitting(false);
      setShowForm(false);
    }, 1000);
  };

  return (
    <section className="py-24 bg-white dark:bg-slate-950 border-t border-slate-100 dark:border-slate-900 relative overflow-hidden">
      {/* Elementos decorativos de fondo */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-indigo-500/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-8">
          <div className="max-w-2xl text-center md:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-900/30 border border-blue-100 dark:border-blue-800 mb-4">
               <Sparkles className="w-4 h-4 text-blue-600 dark:text-blue-400" />
               <span className="text-[10px] font-black uppercase tracking-widest text-blue-600 dark:text-blue-400">Nuestra Comunidad</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-black text-slate-900 dark:text-white uppercase italic tracking-tighter leading-none mb-6">
              Lo que dicen <span className="text-blue-600">de nosotros</span>
            </h2>
            <p className="text-slate-500 dark:text-slate-400 text-lg leading-relaxed">
              La confianza de nuestros clientes es nuestro mayor activo. Sumate a los miles de personas que eligen calidad y estilo.
            </p>
          </div>
          
          <Button 
            onClick={() => setShowForm(!showForm)}
            className="bg-slate-900 dark:bg-white dark:text-slate-900 hover:bg-slate-800 dark:hover:bg-slate-100 rounded-2xl px-8 h-14 font-black uppercase tracking-widest text-xs transition-all shadow-xl hover:shadow-2xl active:scale-95"
          >
            {showForm ? "Cancelar" : "Dejar mi Opinión"}
          </Button>
        </div>

        {showForm && (
          <div className="mb-20 animate-in fade-in slide-in-from-top-4 duration-500">
            <div className="max-w-2xl mx-auto bg-slate-50 dark:bg-slate-900 p-8 md:p-12 rounded-[2.5rem] border border-slate-100 dark:border-slate-800 shadow-2xl">
              <h3 className="text-2xl font-black text-slate-900 dark:text-white mb-8 uppercase italic">Tu Experiencia</h3>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-2">Nombre Completo</label>
                    <input 
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Ej: Juan Pérez"
                      className="w-full bg-white dark:bg-slate-800 border-none rounded-2xl px-6 py-4 outline-none focus:ring-2 focus:ring-blue-500 text-slate-900 dark:text-white transition-all shadow-sm"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-2">Calificación</label>
                    <div className="flex gap-2 bg-white dark:bg-slate-800 rounded-2xl px-6 py-4 shadow-sm">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => setRating(star)}
                          className="focus:outline-none transition-transform active:scale-125"
                        >
                          <Star 
                            className={cn(
                              "w-6 h-6 transition-colors",
                              star <= rating ? "fill-yellow-400 text-yellow-400" : "text-slate-300 dark:text-slate-600"
                            )} 
                          />
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-2">Tu Comentario</label>
                  <textarea 
                    required
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    placeholder="Contanos qué te pareció el producto o el servicio..."
                    rows={4}
                    className="w-full bg-white dark:bg-slate-800 border-none rounded-2xl px-6 py-4 outline-none focus:ring-2 focus:ring-blue-500 text-slate-900 dark:text-white transition-all shadow-sm resize-none"
                  />
                </div>
                <Button 
                  disabled={isSubmitting}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white rounded-2xl h-16 font-black uppercase tracking-[0.2em] text-sm shadow-xl shadow-blue-500/20"
                >
                  {isSubmitting ? "Enviando..." : "Publicar Reseña"}
                  {!isSubmitting && <Send className="w-4 h-4 ml-2" />}
                </Button>
              </form>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reviews.map((review, i) => (
            <div
              key={i}
              className="group p-8 bg-slate-50 dark:bg-slate-900 rounded-[2rem] border border-transparent hover:border-blue-100 dark:hover:border-slate-800 transition-all duration-500 hover:shadow-2xl hover:-translate-y-2 flex flex-col h-full"
            >
              <div className="flex gap-1 text-yellow-400 mb-6 group-hover:scale-105 transition-transform duration-500 origin-left">
                {[...Array(5)].map((_, index) => (
                  <Star 
                    key={index} 
                    className={cn(
                      "w-5 h-5",
                      index < review.rating ? "fill-current" : "text-slate-200 dark:text-slate-800"
                    )} 
                  />
                ))}
              </div>
              
              <div className="relative mb-8 flex-1">
                <Quote className="w-12 h-12 text-blue-600/10 absolute -top-4 -left-4 rotate-180" />
                <p className="text-slate-600 dark:text-slate-400 font-medium leading-relaxed relative z-10 italic">
                  "{review.text}"
                </p>
              </div>

              <div className="flex items-center gap-4 pt-6 border-t border-slate-200/50 dark:border-slate-800/50">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white shadow-lg shrink-0">
                  <User className="w-6 h-6" />
                </div>
                <div>
                  <p className="font-black text-slate-900 dark:text-white uppercase tracking-tight text-sm">
                    {review.name}
                  </p>
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-0.5">
                    Cliente Verificado · {review.date}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
