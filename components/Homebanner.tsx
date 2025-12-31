"use client"

import React, { useState, useEffect } from 'react';
import { ChevronRight, Clock, Zap, Award, TrendingUp } from 'lucide-react';
import { slides } from '@/constants/data';

const HomeBanner = () => {
  const [currentSlide, setCurrentSlide] = useState(0);



     const stats = [
      { icon: <Award size={20} />, value: "10K+", label: "Premium Products" },
      { icon: <TrendingUp size={20} />, value: "4.9/5", label: "Customer Rating" },
      { icon: <Clock size={20} className='animate-spin'/>, value: "24/7", label: "Support" },
      { icon: <Zap size={20} />, value: "Fast", label: "Delivery" }
    ];


  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [slides.length]);

  return (
    <div className="relative overflow-hidden mt-5 rounded-sm">
      {/* Main Banner */}
      <div className="relative h-[400px] md:h-[450px] lg:h-[500px] bg-neutral-50">
        {slides.map((slide, index) => (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
              index === currentSlide ? 'opacity-100' : 'opacity-0 pointer-events-none'
            }`}
          >
            {/* Background with overlay */}
            <div className="absolute inset-0">
              <div className={`absolute inset-0 ${slide.bgColor} opacity-90`} />
              <div 
                className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                style={{ backgroundImage: `url(${slide.image})` }}
              />
              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent" />
            </div>

            {/* Content */}
            <div className="relative h-full container mx-auto px-4 sm:px-6 lg:px-8">
              <div className="h-full flex items-center">
                <div className="max-w-xl space-y-4">
                  {/* Badge */}
                  {slide.badge && (
                    <span className="inline-flex items-center px-3 py-1 rounded-full bg-white/20 backdrop-blur-sm text-white text-sm font-medium mb-2">
                      {slide.badge}
                    </span>
                  )}

                  {/* Title */}
                  <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-tight">
                    {slide.title}
                    <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 to-rose-300">
                      {slide.highlight}
                    </span>
                  </h1>

                  {/* Description */}
                  <p className="text-lg text-white/90 max-w-md">
                    {slide.description}
                  </p>

                  {/* Timer */}
                  {slide.timer && (
                    <div className="flex items-center space-x-2 pt-2">
                      <Clock size={18} className="text-amber-300" />
                      <div className="flex space-x-1">
                        {slide.timer.split(':').map((unit, idx) => (
                          <React.Fragment key={idx}>
                            <div className="bg-white/20 backdrop-blur-sm px-2 py-1 rounded text-white font-mono">
                              {unit}
                            </div>
                            {idx < 2 && <span className="text-white">:</span>}
                          </React.Fragment>
                        ))}
                      </div>
                      <span className="text-white/80 text-sm">Remaining</span>
                    </div>
                  )}

                  {/* CTA Button */}
                  <div className="pt-4">
                    <button className="group relative inline-flex items-center px-6 py-3 bg-white text-neutral-900 font-semibold rounded-lg overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-xl">
                      <span className="relative z-10">{slide.cta}</span>
                      <ChevronRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      <div className="absolute inset-0 bg-gradient-to-r from-amber-400 to-rose-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}

        {/* Slide Indicators */}
        <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex space-x-2">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-8 h-1.5 rounded-full transition-all duration-300 ${
                index === currentSlide 
                  ? 'bg-white' 
                  : 'bg-white/40 hover:bg-white/60'
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>

      {/* Stats Bar */}
      <div className="bg-white border-t border-neutral-100">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-neutral-100">
            {stats.map((stat, index) => (
              <div 
                key={index}
                className="px-6 py-4 text-center group hover:bg-neutral-50/50 transition-colors duration-300"
              >
                <div className="flex items-center justify-center space-x-2 mb-1">
                  <div className="text-primary-600 group-hover:scale-110 transition-transform">
                    {stat.icon}
                  </div>
                  <div className="text-2xl font-bold text-neutral-900 group-hover:text-primary-700 transition-colors">
                    {stat.value}
                  </div>
                </div>
                <div className="text-sm text-neutral-600">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Flash Sale Strip */}
      <div className="bg-gradient-to-r from-rose-500 via-rose-600 to-rose-500 animate-pulse-subtle">
        <div className="container mx-auto px-4 py-2">
          <div className="flex items-center justify-center space-x-4 text-white">
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-white rounded-full animate-ping" />
              <span className="font-semibold">FLASH SALE</span>
            </div>
            <span className="text-sm opacity-90">Extra 15% off with code: FLASH15</span>
            <button className="text-sm bg-white/20 hover:bg-white/30 px-3 py-1 rounded-full transition-colors">
              Apply
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomeBanner;