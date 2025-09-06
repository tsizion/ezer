import React from "react";
import Title from "./Title";
import Flag from "react-world-flags";

const destinations = [
  { name: "USA", code: "US" },
  { name: "Germany", code: "DE" },
  { name: "Japan", code: "JP" },
  { name: "France", code: "FR" },
  { name: "Canada", code: "CA" },
  { name: "Australia", code: "AU" },
];

const TopDestinations = () => {
  return (
    <section className="py-20 bg-blue-50">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <Title text="Top Destinations" />

        <p className="text-[var(--s)] text-lg mb-12">
          We have quality partners in a variety of destinations around the
          globe.
        </p>

        {/* Scrollable container */}
        <div className="relative overflow-hidden">
          <div className="flex gap-6 animate-scroll whitespace-nowrap">
            {[...destinations, ...destinations].map((d, i) => (
              <div
                key={i}
                className="inline-flex w-40 h-40 rounded-xl bg-white shadow-md hover:shadow-xl transition flex-col items-center justify-center flex-shrink-0"
              >
                <Flag code={d.code} className="w-16 h-16 rounded-full mb-4" />
                <p className="font-semibold">{d.name}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Tailwind CSS animation */}
      <style jsx>{`
        @keyframes scroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        .animate-scroll {
          animation: scroll 20s linear infinite;
        }
      `}</style>
    </section>
  );
};

export default TopDestinations;
