import React from "react";
import { Play } from "lucide-react";
import Title from "./Title";
import { p1, p2, p3, p4 } from "../assets"; // added p4

const stories = [
  {
    name: "Alem",
    university: "University of Berlin",
    thumbnail: p1,
    videoUrl: "#",
  },
  {
    name: "Sara",
    university: "Harvard University",
    thumbnail: p2,
    videoUrl: "#",
  },
  {
    name: "Yohannes",
    university: "Oxford University",
    thumbnail: p3,
    videoUrl: "#",
  },
  {
    name: "Mariam",
    university: "MIT",
    thumbnail: p4,
    videoUrl: "#",
  },
];

const Testimonials = () => {
  return (
    <section className="py-20 bg-blue-50">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <Title text="Feedbacks" />

        <h2 className="text-xl mb-12 text-[var(--s)]">
          Our students shared their visa success stories
        </h2>

        {/* Grid: 1 column on small, 2 on small-medium, 4 on large */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {stories.map((s, i) => (
            <div
              key={i}
              className="relative rounded-2xl shadow-md hover:shadow-xl transition overflow-hidden group"
            >
              {/* Thumbnail */}
              <img
                src={s.thumbnail}
                alt={s.name}
                className="w-full h-96 object-cover"
              />

              {/* Full Overlay */}
              <a
                href={s.videoUrl}
                className="absolute inset-0 bg-black/40 text-white transition group-hover:bg-black/50"
              >
                {/* Gradient on top of black overlay on hover */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-80 transition">
                  <div className="absolute inset-0 bg-gradient-to-t from-[var(--s)] via-transparent to-transparent" />
                </div>

                {/* Play Icon */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="bg-[var(--s)] rounded-full w-20 h-20 flex items-center justify-center shadow-lg">
                    <Play size={32} className="text-white" />
                  </div>
                </div>

                {/* Student Info */}
                <div className="absolute bottom-0 left-0 right-0 text-center p-4">
                  <p className="font-semibold text-lg">{s.name}</p>
                  <p className="text-sm opacity-90">{s.university}</p>
                </div>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
