import React, { useState } from 'react';
import { Calendar, Users, Mail, User, Clock, CheckCircle } from 'lucide-react';

export default function Reservation() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    date: '',
    time: '',
    guests: '2'
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.name.trim()) {
      newErrors.name = 'Please enter your name';
    } else if (formData.name.trim().length < 2) {
      newErrors.name = 'Name must be at least 2 characters';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Please enter your email';
    } else {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(formData.email)) {
        newErrors.email = 'Please enter a valid email address';
      }
    }

    if (!formData.date) {
      newErrors.date = 'Please select a date';
    } else {
      const selectedDate = new Date(formData.date);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      if (selectedDate < today) {
        newErrors.date = 'Date cannot be in the past';
      }
    }

    if (!formData.time) {
      newErrors.time = 'Please select a time';
    }

    if (!formData.guests) {
      newErrors.guests = 'Please select guest count';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear validation error on change
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (validateForm()) {
      setIsSubmitting(true);
      
      // Simulate API submit delay
      setTimeout(() => {
        setIsSubmitting(false);
        setIsSuccess(true);
      }, 1500);
    }
  };

  return (
    <section id="reservation" className="py-20 sm:py-28 bg-charcoal-950">
      <div className="max-w-4xl mx-auto px-6 md:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-xl mx-auto mb-12 sm:mb-16">
          <span className="text-gold-400 text-xs tracking-[0.3em] uppercase font-semibold mb-3 block">
            Table Booking
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
            Reserve Your Experience
          </h2>
          <p className="text-charcoal-400 text-sm font-light leading-relaxed">
            Please fill in the details below. For private groups larger than 8, please contact our concierge team directly.
          </p>
        </div>

        {/* Form Container */}
        <div className="bg-charcoal-900 rounded-3xl border border-charcoal-800 p-6 sm:p-10 shadow-2xl relative overflow-hidden">
          {/* Subtle light gold overlay */}
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-gold-600 via-gold-400 to-gold-600" />
          
          {isSuccess ? (
            /* Success Feedback Layout */
            <div className="text-center py-8 px-4 flex flex-col items-center animate-fade-in">
              <div className="w-16 h-16 rounded-full bg-gold-950 border border-gold-500/20 flex items-center justify-center text-gold-400 mb-6 shadow-md">
                <CheckCircle className="h-8 w-8" />
              </div>
              <h3 className="font-serif text-2xl font-bold text-white mb-3">Booking Request Received</h3>
              <p className="text-charcoal-300 text-sm font-light max-w-md mx-auto leading-relaxed mb-6">
                Thank you, <strong className="text-gold-400 font-semibold">{formData.name}</strong>. We've sent a reservation request receipt to <span className="text-white underline">{formData.email}</span>.
              </p>
              <div className="bg-charcoal-950 p-4 rounded-2xl border border-charcoal-800 text-left max-w-sm w-full space-y-2 mb-8">
                <div className="flex justify-between text-xs"><span className="text-charcoal-400">Date:</span><span className="text-white font-medium">{formData.date}</span></div>
                <div className="flex justify-between text-xs"><span className="text-charcoal-400">Time:</span><span className="text-white font-medium">{formData.time}</span></div>
                <div className="flex justify-between text-xs"><span className="text-charcoal-400">Party Size:</span><span className="text-white font-medium">{formData.guests} Guests</span></div>
              </div>
              <button 
                onClick={() => {
                  setIsSuccess(false);
                  setFormData({ name: '', email: '', date: '', time: '', guests: '2' });
                }}
                className="px-6 py-2.5 border border-gold-500/30 text-gold-400 text-xs tracking-widest uppercase rounded-full hover:bg-gold-500 hover:text-charcoal-950 transition-all duration-300"
              >
                Book Another Table
              </button>
            </div>
          ) : (
            /* Standard Booking Form */
            <form onSubmit={handleSubmit} className="space-y-6">
              
              {/* Row 1: Name and Email */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {/* Name */}
                <div className="flex flex-col space-y-2">
                  <label htmlFor="name" className="text-xs font-semibold tracking-wider text-charcoal-300 uppercase">
                    Full Name
                  </label>
                  <div className="relative">
                    <User className="absolute left-4 top-1/2 transform -translate-y-1/2 h-4 w-4 text-charcoal-500" />
                    <input 
                      type="text" 
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="e.g. Eleanor Vance"
                      className={`w-full h-12 pl-11 pr-4 bg-charcoal-950 rounded-xl border text-sm text-white placeholder-charcoal-600 focus:outline-none transition-all ${
                        errors.name 
                          ? 'border-red-500 focus:border-red-500 focus:ring-1 focus:ring-red-500' 
                          : 'border-charcoal-800 focus:border-gold-500 focus:ring-1 focus:ring-gold-500'
                      }`}
                    />
                  </div>
                  {errors.name && <span className="text-[11px] text-red-400">{errors.name}</span>}
                </div>

                {/* Email */}
                <div className="flex flex-col space-y-2">
                  <label htmlFor="email" className="text-xs font-semibold tracking-wider text-charcoal-300 uppercase">
                    Email Address
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 h-4 w-4 text-charcoal-500" />
                    <input 
                      type="email" 
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="e.g. eleanor@example.com"
                      className={`w-full h-12 pl-11 pr-4 bg-charcoal-950 rounded-xl border text-sm text-white placeholder-charcoal-600 focus:outline-none transition-all ${
                        errors.email 
                          ? 'border-red-500 focus:border-red-500 focus:ring-1 focus:ring-red-500' 
                          : 'border-charcoal-800 focus:border-gold-500 focus:ring-1 focus:ring-gold-500'
                      }`}
                    />
                  </div>
                  {errors.email && <span className="text-[11px] text-red-400">{errors.email}</span>}
                </div>

              </div>

              {/* Row 2: Date, Time, and Guests */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                
                {/* Date */}
                <div className="flex flex-col space-y-2">
                  <label htmlFor="date" className="text-xs font-semibold tracking-wider text-charcoal-300 uppercase">
                    Select Date
                  </label>
                  <div className="relative">
                    <Calendar className="absolute left-4 top-1/2 transform -translate-y-1/2 h-4 w-4 text-charcoal-500 pointer-events-none" />
                    <input 
                      type="date" 
                      id="date"
                      name="date"
                      value={formData.date}
                      onChange={handleChange}
                      className={`w-full h-12 pl-11 pr-4 bg-charcoal-950 rounded-xl border text-sm text-white focus:outline-none transition-all color-scheme-dark ${
                        errors.date 
                          ? 'border-red-500 focus:border-red-500 focus:ring-1 focus:ring-red-500' 
                          : 'border-charcoal-800 focus:border-gold-500 focus:ring-1 focus:ring-gold-500'
                      }`}
                    />
                  </div>
                  {errors.date && <span className="text-[11px] text-red-400">{errors.date}</span>}
                </div>

                {/* Time */}
                <div className="flex flex-col space-y-2">
                  <label htmlFor="time" className="text-xs font-semibold tracking-wider text-charcoal-300 uppercase">
                    Select Time
                  </label>
                  <div className="relative">
                    <Clock className="absolute left-4 top-1/2 transform -translate-y-1/2 h-4 w-4 text-charcoal-500 pointer-events-none" />
                    <input 
                      type="time" 
                      id="time"
                      name="time"
                      value={formData.time}
                      onChange={handleChange}
                      className={`w-full h-12 pl-11 pr-4 bg-charcoal-950 rounded-xl border text-sm text-white focus:outline-none transition-all color-scheme-dark ${
                        errors.time 
                          ? 'border-red-500 focus:border-red-500 focus:ring-1 focus:ring-red-500' 
                          : 'border-charcoal-800 focus:border-gold-500 focus:ring-1 focus:ring-gold-500'
                      }`}
                    />
                  </div>
                  {errors.time && <span className="text-[11px] text-red-400">{errors.time}</span>}
                </div>

                {/* Number of People */}
                <div className="flex flex-col space-y-2">
                  <label htmlFor="guests" className="text-xs font-semibold tracking-wider text-charcoal-300 uppercase">
                    Party Size
                  </label>
                  <div className="relative">
                    <Users className="absolute left-4 top-1/2 transform -translate-y-1/2 h-4 w-4 text-charcoal-500 pointer-events-none" />
                    <select 
                      id="guests"
                      name="guests"
                      value={formData.guests}
                      onChange={handleChange}
                      className="w-full h-12 pl-11 pr-4 bg-charcoal-950 rounded-xl border border-charcoal-800 text-sm text-white focus:outline-none focus:border-gold-500 focus:ring-1 focus:ring-gold-500 appearance-none transition-all"
                    >
                      <option value="1">1 Guest</option>
                      <option value="2">2 Guests</option>
                      <option value="3">3 Guests</option>
                      <option value="4">4 Guests</option>
                      <option value="5">5 Guests</option>
                      <option value="6">6 Guests</option>
                      <option value="7">7 Guests</option>
                      <option value="8">8 Guests</option>
                    </select>
                    {/* Select arrow */}
                    <div className="absolute right-4 top-1/2 transform -translate-y-1/2 pointer-events-none border-l-4 border-r-4 border-t-4 border-transparent border-t-charcoal-400 w-0 h-0" />
                  </div>
                </div>

              </div>

              {/* Submit Button */}
              <div className="pt-4">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full h-14 bg-gradient-to-r from-gold-600 to-gold-500 text-charcoal-950 font-bold tracking-wider text-sm uppercase rounded-xl hover:from-gold-500 hover:to-gold-400 transition-all duration-300 shadow-[0_4px_15px_rgba(184,144,60,0.2)] disabled:opacity-50 active:scale-98 flex items-center justify-center"
                >
                  {isSubmitting ? (
                    <div className="flex items-center gap-2">
                      <span className="w-4 h-4 border-2 border-charcoal-950 border-t-transparent rounded-full animate-spin" />
                      <span>Checking Availability...</span>
                    </div>
                  ) : (
                    <span>Request Reservation</span>
                  )}
                </button>
              </div>

            </form>
          )}
        </div>
      </div>

      <style>{`
        /* custom style to force dark color picker indicator icons in webkit */
        .color-scheme-dark {
          color-scheme: dark;
        }
      `}</style>
    </section>
  );
}
