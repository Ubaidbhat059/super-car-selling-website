import React from 'react';
import Hero from '../components/Hero';
import { Link } from 'react-router-dom';
import { cars } from '../data/cars';
import CarCard from '../components/CarCard';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { Shield, Award, Clock, Users } from 'lucide-react';

const Home: React.FC = () => {
  const { ref: featuredRef, isVisible: featuredVisible } = useScrollAnimation();
  const { ref: statsRef, isVisible: statsVisible } = useScrollAnimation();

  const featuredCars = cars.slice(0, 3);

  const stats = [
    { icon: Shield, value: '100%', label: 'Verified Authentic' },
    { icon: Award, value: '500+', label: 'Premium Cars' },
    { icon: Clock, value: '24/7', label: 'Expert Support' },
    { icon: Users, value: '10K+', label: 'Happy Clients' },
  ];

  return (
    <div className="bg-luxury-black">
      <Hero />
      
      {/* Stats Section */}
      <section className="py-20 bg-luxury-dark">
        <div 
          ref={statsRef}
          className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 transition-all duration-1000 ${
            statsVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <div key={index} className="text-center">
                  <Icon className="w-12 h-12 text-luxury-gold mx-auto mb-4" />
                  <div className="text-3xl font-bold text-white mb-2">{stat.value}</div>
                  <div className="text-gray-400">{stat.label}</div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Cars Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div 
            ref={featuredRef}
            className={`text-center mb-16 transition-all duration-1000 ${
              featuredVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            <h2 className="text-4xl md:text-5xl font-luxury font-bold text-white mb-4">
              Featured <span className="text-luxury-gold">Collection</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Discover our handpicked selection of the world's most prestigious supercars
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {featuredCars.map((car, index) => (
              <CarCard key={car.id} car={car} index={index} />
            ))}
          </div>

          <div className="text-center">
            <Link
              to="/cars"
              className="inline-block bg-gradient-to-r from-luxury-gold to-yellow-500 hover:from-yellow-500 hover:to-luxury-gold text-luxury-black px-8 py-3 rounded-lg font-semibold text-lg transition-all duration-300 transform hover:scale-105"
            >
              View All Cars
            </Link>
          </div>
        </div>
      </section>

      {/* Premium Experience Section */}
      <section className="py-20 bg-luxury-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-luxury font-bold text-white mb-6">
                The Ultimate <span className="text-luxury-gold">Luxury Experience</span>
              </h2>
              <p className="text-gray-300 text-lg mb-8">
                From the moment you step into our showroom to the delivery of your dream car, 
                we ensure every detail meets the highest standards of luxury and excellence.
              </p>
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-luxury-gold rounded-full"></div>
                  <span className="text-gray-300">Personalized consultation with luxury car experts</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-luxury-gold rounded-full"></div>
                  <span className="text-gray-300">Exclusive test drive experiences</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-luxury-gold rounded-full"></div>
                  <span className="text-gray-300">Comprehensive vehicle history and certification</span>
                </div>
              </div>
            </div>
            <div className="relative">
              <img
                src="https://images.pexels.com/photos/1592384/pexels-photo-1592384.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
                alt="Luxury car interior"
                className="w-full h-96 object-cover rounded-xl"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-luxury-gold/20 to-transparent rounded-xl"></div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;