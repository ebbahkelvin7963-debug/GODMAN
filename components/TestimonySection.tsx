import React, { useState, useEffect, useRef } from 'react';
import { Camera, Send, Quote, User } from 'lucide-react';
import { Testimony } from '../types';

// Initial dummy data to populate the section
const INITIAL_TESTIMONIES: Testimony[] = [
  {
    id: '1',
    name: 'Sarah J.',
    content: "I was going through a storm in my career, but reading Psalm 23 on this app gave me the peace I needed to persevere. God is faithful!",
    image: null,
    date: '2 days ago'
  },
  {
    id: '2',
    name: 'Michael Chen',
    content: "The daily devotional feature has transformed my mornings. I start my day eating the Word, and it sustains me.",
    image: null,
    date: '1 week ago'
  },
  {
    id: '3',
    name: 'Esther O.',
    content: "I searched for the meaning of my name here, and it reminded me of my purpose in God's kingdom. Truly blessed.",
    image: null,
    date: '3 weeks ago'
  }
];

const TestimonySection: React.FC = () => {
  const [testimonies, setTestimonies] = useState<Testimony[]>(INITIAL_TESTIMONIES);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isFormOpen, setIsFormOpen] = useState(false);
  
  // Form State
  const [newName, setNewName] = useState('');
  const [newContent, setNewContent] = useState('');
  const [newImage, setNewImage] = useState<string | null>(null);

  // Auto-cycle testimonies
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((current) => (current + 1) % testimonies.length);
    }, 8000); // Change every 8 seconds
    return () => clearInterval(interval);
  }, [testimonies.length]);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setNewImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName || !newContent) return;

    const newTestimony: Testimony = {
      id: Date.now().toString(),
      name: newName,
      content: newContent,
      image: newImage,
      date: 'Just now'
    };

    setTestimonies(prev => [newTestimony, ...prev]);
    
    // Reset form and show the new one immediately
    setNewName('');
    setNewContent('');
    setNewImage(null);
    setIsFormOpen(false);
    setActiveIndex(0); // Show the new one
  };

  const activeTestimony = testimonies[activeIndex];

  return (
    <div className="w-full max-w-4xl mx-auto mt-20 mb-20 px-4 relative z-20">
      
      {/* Header */}
      <div className="text-center mb-10">
        <h2 className="text-3xl md:text-4xl font-serif font-bold text-white mb-3">Voices of Faith</h2>
        <p className="text-gray-400 max-w-lg mx-auto">
          Share your testimony. Encourage the brethren.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8 items-stretch">
        
        {/* Left Side: The Display (Carousel) */}
        <div className="bg-black/40 backdrop-blur-md border border-white/10 rounded-3xl p-8 relative overflow-hidden flex flex-col justify-center min-h-[400px]">
          {/* Decorative Quote Icon */}
          <div className="absolute top-6 left-6 text-bread-gold/20">
            <Quote size={60} fill="currentColor" />
          </div>

          <div key={activeTestimony.id} className="relative z-10 animate-fade-in">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 rounded-full border-2 border-bread-gold overflow-hidden bg-gray-800 flex items-center justify-center shrink-0">
                {activeTestimony.image ? (
                  <img src={activeTestimony.image} alt={activeTestimony.name} className="w-full h-full object-cover" />
                ) : (
                  <User className="text-gray-500" size={32} />
                )}
              </div>
              <div>
                <h3 className="text-xl font-bold text-white">{activeTestimony.name}</h3>
                <span className="text-xs text-bread-gold uppercase tracking-wider">{activeTestimony.date}</span>
              </div>
            </div>
            
            <p className="text-gray-300 text-lg italic leading-relaxed font-serif">
              "{activeTestimony.content}"
            </p>
          </div>

          {/* Progress Indicators */}
          <div className="absolute bottom-6 left-0 right-0 flex justify-center gap-2">
            {testimonies.map((_, idx) => (
              <button 
                key={idx}
                onClick={() => setActiveIndex(idx)}
                className={`h-1.5 rounded-full transition-all duration-500 ${idx === activeIndex ? 'w-8 bg-bread-gold' : 'w-2 bg-gray-700'}`}
              />
            ))}
          </div>
        </div>

        {/* Right Side: Upload Form */}
        <div className="flex flex-col">
          {!isFormOpen ? (
             <div className="bg-gradient-to-br from-bread-gold/10 to-transparent border border-bread-gold/30 rounded-3xl p-8 flex flex-col items-center justify-center text-center h-full hover:bg-white/5 transition-all cursor-pointer group" onClick={() => setIsFormOpen(true)}>
                <div className="w-16 h-16 bg-bread-gold rounded-full flex items-center justify-center mb-4 shadow-lg shadow-yellow-900/40 group-hover:scale-110 transition-transform">
                  <Camera className="text-black" size={32} />
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">Have a Testimony?</h3>
                <p className="text-gray-400 mb-6">Upload your picture and share what God has done.</p>
                <button className="text-bread-gold font-bold underline decoration-2 underline-offset-4 group-hover:text-white transition-colors">
                  Share Your Story
                </button>
             </div>
          ) : (
            <div className="bg-bread-card/80 border border-white/10 rounded-3xl p-6 h-full animate-fade-in">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-xl font-bold text-white">Share Testimony</h3>
                <button onClick={() => setIsFormOpen(false)} className="text-gray-500 hover:text-white">
                  &times;
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Image Upload */}
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-full bg-black/50 border border-gray-600 flex items-center justify-center overflow-hidden shrink-0 relative group">
                    {newImage ? (
                      <img src={newImage} alt="Preview" className="w-full h-full object-cover" />
                    ) : (
                      <Camera className="text-gray-500" size={24} />
                    )}
                    <input 
                      type="file" 
                      accept="image/*"
                      onChange={handleImageUpload}
                      className="absolute inset-0 opacity-0 cursor-pointer"
                    />
                  </div>
                  <div className="flex-1">
                    <label className="block text-xs text-gray-400 mb-1">Your Picture (Optional)</label>
                    <div className="text-xs text-bread-gold">Tap circle to upload</div>
                  </div>
                </div>

                {/* Name Input */}
                <div>
                  <input
                    type="text"
                    value={newName}
                    onChange={(e) => setNewName(e.target.value)}
                    placeholder="Your Name"
                    className="w-full bg-black/30 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:border-bread-gold outline-none"
                    required
                  />
                </div>

                {/* Content Input */}
                <div>
                  <textarea
                    value={newContent}
                    onChange={(e) => setNewContent(e.target.value)}
                    placeholder="Type your testimony here..."
                    rows={4}
                    className="w-full bg-black/30 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:border-bread-gold outline-none resize-none"
                    required
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-bread-gold hover:bg-yellow-500 text-black font-bold py-3 rounded-xl transition-all flex items-center justify-center gap-2"
                >
                  <Send size={18} />
                  Submit Testimony
                </button>
              </form>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};

export default TestimonySection;