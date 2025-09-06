import React from "react";
import { BookOpen, Globe, GraduationCap, ChevronRight } from "lucide-react";
import Title from "./Title";

const services = [
  {
    title: "Visa Assistance",
    desc: "Guiding students through visa processes seamlessly.",
    icon: Globe,
  },
  {
    title: "Scholarship Guidance",
    desc: "Find and apply for scholarships abroad.",
    icon: GraduationCap,
  },
  {
    title: "Admission Support",
    desc: "Assistance with university applications and enrollment.",
    icon: BookOpen,
  },
];

const Services = () => {
  return (
    <section id="services" className="py-20 bg-bg">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <Title text="Our Services" />

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((s, i) => {
            const Icon = s.icon;
            return (
              <div
                key={i}
                className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition flex flex-col items-start text-left"
              >
                {/* Icon with custom blue background */}
                <div className="w-12 h-12 flex items-center justify-center bg-[#042effc3] text-white rounded-full mb-4">
                  <Icon size={24} />
                </div>

                {/* Title */}
                <h3 className="font-heading text-2xl mb-3 text-[var(--t)]">
                  {s.title}
                </h3>

                {/* Description */}
                <p className="font-body text-[var(--t)] flex-grow">{s.desc}</p>

                {/* Learn More with Chevron */}
                <button className="mt-4 inline-flex items-center text-[var(--p)] font-medium hover:text-[var(--s)] group">
                  Learn More
                  <ChevronRight className="ml-1 w-4 h-4 transition-transform group-hover:translate-x-1" />
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;
