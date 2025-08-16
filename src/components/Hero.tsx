import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Play } from 'lucide-react';
import { cars } from '../data/cars';

const Hero: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const featuredCars = cars.slice(0, 3);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % featuredCars.length);
    }, 5000);

    return () => clearInterval(timer);
  }, [featuredCars.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % featuredCars.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + featuredCars.length) % featuredCars.length);
  };

  return (
    <div className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Slider */}
      <div className="absolute inset-0">
        {featuredCars.map((car, index) => (
          <div
            key={car.id}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              index === currentSlide ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <img
              src={car.image}
              alt={`${car.brand} ${car.model}`}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-luxury-black/60" />
          </div>
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 text-center max-w-4xl mx-auto px-4">
        <h1 className="text-5xl md:text-7xl font-luxury font-bold text-white mb-6 animate-fade-in">
          <span className="text-luxury-gold">Luxury</span> Supercars
        </h1>
        <p className="text-xl md:text-2xl text-gray-300 mb-8 animate-slide-up">
          Experience the pinnacle of automotive excellence
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-scale-in">
          <button className="bg-gradient-to-r from-luxury-gold to-yellow-500 hover:from-yellow-500 hover:to-luxury-gold text-luxury-black px-8 py-3 rounded-lg font-semibold text-lg transition-all duration-300 transform hover:scale-105">
            Explore Collection
          </button>
          <button className="flex items-center space-x-2 border-2 border-luxury-gold text-luxury-gold hover:bg-luxury-gold hover:text-luxury-black px-8 py-3 rounded-lg font-semibold text-lg transition-all duration-300">
            <Play className="w-5 h-5" />
            <span>Watch Video</span>
          </button>
        </div>

        {/* Current Car Info */}
        <div className="mt-12 animate-fade-in">
          <h3 className="text-2xl font-luxury text-luxury-gold mb-2">
            {featuredCars[currentSlide].brand} {featuredCars[currentSlide].model}
          </h3>
          <p className="text-gray-300 max-w-2xl mx-auto">
            {featuredCars[currentSlide].description}
          </p>
        </div>
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-8 top-1/2 -translate-y-1/2 z-10 bg-luxury-gold/20 hover:bg-luxury-gold/40 text-white p-3 rounded-full transition-all duration-300"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-8 top-1/2 -translate-y-1/2 z-10 bg-luxury-gold/20 hover:bg-luxury-gold/40 text-white p-3 rounded-full transition-all duration-300"
      >
        <ChevronRight className="w-6 h-6" />
      </button>

      {/* Slide Indicators */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex space-x-2">
        {featuredCars.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              index === currentSlide ? 'bg-luxury-gold' : 'bg-white/30'
            }`}
          />
        ))}
      </div>
    </div>
  );
};

export default Hero;