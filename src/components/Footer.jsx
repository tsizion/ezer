import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-primary text-text-secondary py-10">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
        <p>&copy; 2025 Ezer. All rights reserved.</p>
        <div className="flex gap-4">
          <a href="#home" className="hover:text-accent-start transition">Home</a>
          <a href="#services" className="hover:text-accent-start transition">Services</a>
          <a href="#contact" className="hover:text-accent-start transition">Contact</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
