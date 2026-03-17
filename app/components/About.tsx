import Image from "next/image";

const highlights = [
  { icon: "🏋️", label: "Modern Equipment" },
  { icon: "👨‍💼", label: "Expert Trainers" },
  { icon: "📅", label: "Flexible Schedules" },
  { icon: "🏆", label: "Proven Results" },
];

export default function About() {
  return (
    <section id="about" className="py-16 sm:py-24 bg-secondary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          {/* Image */}
          <div className="relative">
            <div className="relative h-64 sm:h-80 lg:h-[500px] rounded-2xl overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=800&q=80"
                alt="Gym interior"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-secondary/60 to-transparent" />
            </div>
            <div className="absolute -bottom-5 right-4 sm:-bottom-6 sm:-right-6 bg-primary text-white rounded-2xl p-4 sm:p-6 shadow-xl shadow-primary/30">
              <p className="font-bebas text-4xl sm:text-5xl">10+</p>
              <p className="text-xs sm:text-sm font-semibold uppercase tracking-wide">Years of Excellence</p>
            </div>
          </div>

          {/* Text */}
          <div className="mt-8 lg:mt-0">
            <span className="text-primary font-bold uppercase tracking-widest text-sm">About Us</span>
            <h2 className="font-bebas text-4xl sm:text-5xl lg:text-6xl text-white mt-2 mb-5 leading-tight">
              More Than Just A <span className="text-primary">Gym</span>
            </h2>
            <p className="text-gray-400 text-base sm:text-lg leading-relaxed mb-5">
              IronPulse Fitness is a premium fitness center dedicated to helping you reach your peak performance. With over 10 years of experience, we combine cutting-edge equipment with world-class coaching to deliver real, lasting results.
            </p>
            <p className="text-gray-400 leading-relaxed mb-8 text-sm sm:text-base">
              Whether you're a beginner or a seasoned athlete, our certified trainers craft personalized programs tailored to your goals — from fat loss and muscle building to athletic conditioning.
            </p>

            <div className="grid grid-cols-2 gap-3">
              {highlights.map(({ icon, label }) => (
                <div key={label} className="flex items-center gap-3 bg-white/5 border border-white/10 rounded-xl p-3 sm:p-4 hover:border-primary/50 transition-colors duration-200">
                  <span className="text-xl sm:text-2xl">{icon}</span>
                  <span className="font-semibold text-white text-sm sm:text-base">{label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
