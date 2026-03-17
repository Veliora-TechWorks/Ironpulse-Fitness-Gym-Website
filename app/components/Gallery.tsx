import Image from "next/image";

const images = [
  { src: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=600&q=80", alt: "Gym floor" },
  { src: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=600&q=80", alt: "Weightlifting" },
  { src: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=600&q=80", alt: "Dumbbells" },
  { src: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=600&q=80", alt: "Training session" },
  { src: "https://images.unsplash.com/photo-1540497077202-7c8a3999166f?w=600&q=80", alt: "Cardio machines" },
  { src: "https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?w=600&q=80", alt: "Workout" },
];

export default function Gallery() {
  return (
    <section id="gallery" className="py-16 sm:py-24 bg-secondary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-16">
          <span className="text-primary font-bold uppercase tracking-widest text-sm">Our Space</span>
          <h2 className="font-bebas text-4xl sm:text-5xl lg:text-6xl text-white mt-2">
            Gym <span className="text-primary">Gallery</span>
          </h2>
          <p className="text-gray-400 mt-4 max-w-xl mx-auto text-sm sm:text-base">
            State-of-the-art facilities designed to push your limits.
          </p>
        </div>

        {/* Mobile: 2 equal columns, no spans */}
        <div className="grid grid-cols-2 gap-3 md:hidden auto-rows-[160px] sm:auto-rows-[200px]">
          {images.map(({ src, alt }, i) => (
            <div key={i} className="relative rounded-xl overflow-hidden group">
              <Image src={src} alt={alt} fill className="object-cover group-hover:scale-110 transition-transform duration-500" />
              <div className="absolute inset-0 bg-secondary/20 group-hover:bg-secondary/10 transition-colors duration-300" />
            </div>
          ))}
        </div>

        {/* Desktop: 3 col with featured first image spanning 2x2 */}
        <div className="hidden md:grid grid-cols-3 gap-4 auto-rows-[200px]">
          {images.map(({ src, alt }, i) => (
            <div key={i} className={`relative rounded-2xl overflow-hidden group ${i === 0 ? "col-span-2 row-span-2" : ""}`}>
              <Image src={src} alt={alt} fill className="object-cover group-hover:scale-110 transition-transform duration-500" />
              <div className="absolute inset-0 bg-secondary/20 group-hover:bg-secondary/10 transition-colors duration-300" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
