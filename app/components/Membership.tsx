const plans = [
  {
    name: "Basic", price: "₹999", period: "/month",
    features: ["Access to gym floor", "Locker room access", "2 group classes/week", "Basic fitness assessment", "Mobile app access"],
    highlight: false,
  },
  {
    name: "Standard", price: "₹1,999", period: "/month",
    features: ["Everything in Basic", "Unlimited group classes", "1 PT session/month", "Nutrition guidance", "Progress tracking", "Guest pass (1/month)"],
    highlight: true,
  },
  {
    name: "Premium", price: "₹3,499", period: "/month",
    features: ["Everything in Standard", "4 PT sessions/month", "Custom meal plan", "Body composition analysis", "Priority booking", "Unlimited guest passes"],
    highlight: false,
  },
];

const WA_LINK = "https://wa.me/91XXXXXXXXXX?text=Hello%20I%20want%20to%20join%20your%20gym";

export default function Membership() {
  return (
    <section id="membership" className="py-16 sm:py-24 bg-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-16">
          <span className="text-primary font-bold uppercase tracking-widest text-sm">Pricing</span>
          <h2 className="font-bebas text-4xl sm:text-5xl lg:text-6xl text-white mt-2">
            Membership <span className="text-primary">Plans</span>
          </h2>
          <p className="text-gray-400 mt-4 max-w-xl mx-auto text-sm sm:text-base">
            Flexible plans to fit your lifestyle and fitness goals. No hidden fees.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8 items-center">
          {plans.map(({ name, price, period, features, highlight }) => (
            <div key={name}
              className={`relative rounded-2xl p-6 sm:p-8 border transition-all duration-300 hover:-translate-y-2 ${
                highlight
                  ? "bg-primary border-primary shadow-2xl shadow-primary/30 sm:scale-105"
                  : "bg-secondary border-white/10 hover:border-primary/50 hover:shadow-xl hover:shadow-primary/10"
              }`}>
              {highlight && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-accent text-secondary text-xs font-black uppercase tracking-widest px-4 py-1.5 rounded-full whitespace-nowrap">
                  Most Popular
                </div>
              )}
              <h3 className="font-bebas text-3xl tracking-wide text-white">{name}</h3>
              <div className="flex items-end gap-1 mt-4 mb-6">
                <span className={`font-bebas text-5xl sm:text-6xl ${highlight ? "text-white" : "text-accent"}`}>{price}</span>
                <span className={`text-sm mb-2 ${highlight ? "text-red-200" : "text-gray-400"}`}>{period}</span>
              </div>

              <ul className="space-y-3 mb-8">
                {features.map((f) => (
                  <li key={f} className="flex items-start gap-3">
                    <svg className={`w-5 h-5 mt-0.5 flex-shrink-0 ${highlight ? "text-white" : "text-primary"}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className={`text-sm ${highlight ? "text-red-100" : "text-gray-400"}`}>{f}</span>
                  </li>
                ))}
              </ul>

              <a href={WA_LINK} target="_blank" rel="noopener noreferrer"
                className={`flex items-center justify-center gap-2 w-full py-3 rounded-full font-bold text-sm transition-all duration-200 hover:scale-105 ${
                  highlight ? "bg-white text-primary hover:bg-gray-100" : "bg-green-500 hover:bg-green-600 text-white"
                }`}>
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                Join via WhatsApp
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
