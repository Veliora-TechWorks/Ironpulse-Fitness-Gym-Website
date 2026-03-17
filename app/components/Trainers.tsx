import Image from "next/image";

const trainers = [
  {
    name: "Marcus Steel", specialty: "Strength & Powerlifting", experience: "8 Years",
    img: "https://images.unsplash.com/photo-1567013127542-490d757e51fc?w=400&q=80",
  },
  {
    name: "Priya Sharma", specialty: "Fat Loss & Nutrition", experience: "6 Years",
    img: "https://images.unsplash.com/photo-1594381898411-846e7d193883?w=400&q=80",
  },
  {
    name: "Jake Rivera", specialty: "Bodybuilding & Hypertrophy", experience: "10 Years",
    img: "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=400&q=80",
  },
  {
    name: "Sofia Chen", specialty: "Cardio & Conditioning", experience: "5 Years",
    img: "https://images.unsplash.com/photo-1518611012118-696072aa579a?w=400&q=80",
  },
];

export default function Trainers() {
  return (
    <section id="trainers" className="py-16 sm:py-24 bg-secondary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-16">
          <span className="text-primary font-bold uppercase tracking-widest text-sm">Meet The Team</span>
          <h2 className="font-bebas text-4xl sm:text-5xl lg:text-6xl text-white mt-2">
            Expert <span className="text-primary">Trainers</span>
          </h2>
          <p className="text-gray-400 mt-4 max-w-xl mx-auto text-sm sm:text-base">
            Certified professionals passionate about transforming lives through fitness.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {trainers.map(({ name, specialty, experience, img }) => (
            <div key={name} className="group relative rounded-2xl overflow-hidden bg-slate-900 border border-white/10 hover:border-primary/50 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:shadow-primary/10">
              <div className="relative h-56 sm:h-64 lg:h-72 overflow-hidden">
                <Image src={img} alt={name} fill className="object-cover object-top group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/20 to-transparent" />
              </div>
              <div className="p-4 sm:p-6">
                <h3 className="font-bebas text-xl sm:text-2xl text-white tracking-wide">{name}</h3>
                <p className="text-primary text-sm font-semibold mt-1">{specialty}</p>
                <div className="flex items-center gap-2 mt-3">
                  <span className="bg-accent/10 text-accent text-xs font-bold px-3 py-1 rounded-full">{experience}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
