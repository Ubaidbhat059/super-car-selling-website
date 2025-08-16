import React from 'react';
import { Link } from 'react-router-dom';
import { Car } from '../types/car';
import { Fuel, Gauge, Calendar, Zap } from 'lucide-react';

interface CarCardProps {
  car: Car;
  index: number;
}

const CarCard: React.FC<CarCardProps> = ({ car, index }) => {
  return (
    <div 
      className="group relative bg-luxury-dark rounded-xl overflow-hidden transform transition-all duration-500 hover:scale-105 hover:shadow-2xl animate-fade-in"
      style={{ animationDelay: `${index * 0.1}s` }}
    >
      <div className="relative overflow-hidden">
        <img
          src={car.image}
          alt={`${car.brand} ${car.model}`}
          className="w-full h-64 object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-luxury-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        
        {/* Price Badge */}
        <div className="absolute top-4 right-4 bg-luxury-gold/90 backdrop-blur-sm px-3 py-1 rounded-full">
          <span className="text-luxury-black font-semibold text-sm">
            ${car.price.toLocaleString()}
          </span>
        </div>
      </div>

      <div className="p-6">
        <h3 className="text-xl font-luxury font-bold text-white mb-2">
          {car.brand} {car.model}
        </h3>
        
        <p className="text-gray-300 text-sm mb-4 line-clamp-2">
          {car.description}
        </p>

        <div className="grid grid-cols-2 gap-3 mb-4">
          <div className="flex items-center space-x-2 text-gray-400 text-xs">
            <Calendar className="w-4 h-4" />
            <span>{car.year}</span>
          </div>
          <div className="flex items-center space-x-2 text-gray-400 text-xs">
            <Fuel className="w-4 h-4" />
            <span>{car.fuelType}</span>
          </div>
          <div className="flex items-center space-x-2 text-gray-400 text-xs">
            <Zap className="w-4 h-4" />
            <span>{car.horsepower} HP</span>
          </div>
          <div className="flex items-center space-x-2 text-gray-400 text-xs">
            <Gauge className="w-4 h-4" />
            <span>{car.topSpeed} mph</span>
          </div>
        </div>

        <Link
          to={`/car/${car.id}`}
          className="block w-full bg-gradient-to-r from-luxury-gold to-yellow-500 hover:from-yellow-500 hover:to-luxury-gold text-luxury-black text-center py-2 px-4 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105"
        >
          View Details
        </Link>
      </div>
    </div>
  );
};

export default CarCard;