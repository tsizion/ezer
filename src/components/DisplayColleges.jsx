import React, { useState } from "react";
import Title from "./Title";
import { FaLaptopCode, FaFlask, FaBriefcase } from "react-icons/fa";
import { c1, c2, c3 } from "../assets";

const subjects = [
  { name: "Engineering", icon: <FaLaptopCode size={32} /> },
  { name: "Medicine", icon: <FaFlask size={32} /> },
  { name: "Business", icon: <FaBriefcase size={32} /> },
];

const colleges = [
  { name: "MIT", logo: c1 },
  { name: "Harvard", logo: c2 },
  { name: "Oxford", logo: c3 },
];

const DisplayColleges = () => {
  const [activeTab, setActiveTab] = useState("subjects");

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 flex flex-col lg:flex-row gap-12">
        {/* Left Side: Title + Horizontal Tabs */}
        <div className="flex flex-col lg:w-1/3">
          <Title text="Popular Discipline & College" />

         <div className="flex gap-4 mt-6">
  {["subjects", "colleges"].map((tab) => (
    <button
      key={tab}
      onClick={() => setActiveTab(tab)}
      className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition ${
        activeTab === tab
          ? "bg-blue-600 text-white shadow-lg"
          : "bg-white text-gray-700 hover:bg-gray-100"
      }`}
    >
      {tab === "subjects" ? "Subjects" : "Colleges"}
    </button>
  ))}
</div>

        </div>

        {/* Right Side: Content */}
        <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {activeTab === "subjects" &&
            subjects.map((s, i) => (
              <div
                key={i}
                className="flex flex-col items-center justify-center gap-3 p-6 bg-white rounded-2xl shadow-md hover:shadow-xl hover:-translate-y-2 transition transform"
              >
                <div className="text-[var(--s)]">{s.icon}</div>
                <p className="font-semibold text-center">{s.name}</p>
              </div>
            ))}

          {activeTab === "colleges" &&
            colleges.map((c, i) => (
              <div
                key={i}
                className="flex flex-col items-center justify-center gap-3 p-6 bg-white rounded-2xl shadow-md hover:shadow-xl hover:-translate-y-2 transition transform"
              >
                <img
                  src={c.logo}
                  alt={c.name}
                  className="w-20 h-20 object-contain mb-2"
                />
                <p className="font-semibold text-center">{c.name}</p>
              </div>
            ))}
        </div>
      </div>
    </section>
  );
};

export default DisplayColleges;
