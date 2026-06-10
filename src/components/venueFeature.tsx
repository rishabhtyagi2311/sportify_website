import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Star, CalendarDays, Ticket, ShieldCheck, Zap, Users, Clock, Flame } from 'lucide-react';
import type { Variants } from 'framer-motion';

// --- Premium Entrance Animations ---
const fadeUp: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
  exit: { opacity: 0, y: -20, transition: { duration: 0.3, ease: "easeIn" } }
};

const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
  exit: { opacity: 0, transition: { staggerChildren: 0.05, staggerDirection: -1 } }
};

export default function VenueSection() {
  const [activeTab, setActiveTab] = useState<'venues' | 'events'>('venues');

  // Enriched content data with specific icons
  const content = {
    venues: [
      { icon: Star, title: "Explore Elite Venues", desc: "Curated lists of top-tier sports venues with real-time slot availability and facility details." },
      { icon: ShieldCheck, title: "Verified Offerings", desc: "Check detailed offerings, turf quality, and premium amenities before you commit." },
      { icon: Zap, title: "Instant Booking", desc: "Frictionless, trusted payment channels to secure your preferred slots instantly." }
    ],
    events: [
      { icon: Flame, title: "Discover Local Events", desc: "Find exclusive events, from competitive badminton tournaments to local sports exhibitions." },
      { icon: Ticket, title: "Seamless Ticketing", desc: "Browse detailed itineraries and secure your entry slot or participant pass with a single tap." },
      { icon: Users, title: "Host & Manage", desc: "Empower your community. Easily create, manage, and broadcast your own events to fans." }
    ]
  };

  return (
    <section className="py-32 bg-slate-900 relative px-6 border-t border-slate-800 overflow-hidden">
      
      {/* Subtle Premium Background Mesh */}
      <div className="absolute inset-0 z-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-green-900/20 via-slate-900 to-slate-900 pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* --- Header & Fluid Tabs --- */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-8">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            className="text-4xl lg:text-5xl font-black text-white tracking-tight"
          >
            Elevate Your Game. <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-emerald-500">
              Discover & Book.
            </span>
          </motion.h2>
          
          {/* Fluid Segmented Control */}
          <div className="relative inline-flex bg-slate-800/50 backdrop-blur-md p-1.5 rounded-full border border-slate-700 shadow-xl">
            {(['venues', 'events'] as const).map((tab) => (
              <button 
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`relative px-8 py-3 rounded-full font-bold text-sm transition-colors duration-300 z-10 ${
                  activeTab === tab ? 'text-slate-900' : 'text-slate-400 hover:text-white'
                }`}
              >
                {activeTab === tab && (
                  <motion.div 
                    layoutId="activeTabIndicator"
                    className="absolute inset-0 bg-green-500 rounded-full shadow-[0_0_15px_rgba(34,197,94,0.4)]"
                    transition={{ type: "spring", stiffness: 300, damping: 25 }}
                  />
                )}
                <span className="relative z-20 capitalize">{tab === 'venues' ? 'Venue Booking' : 'Event Discovery'}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center mt-8">
          
          {/* --- LEFT COLUMN: Dynamic Text Content --- */}
          <div className="min-h-[350px] flex flex-col justify-center">
            <AnimatePresence mode="wait">
              <motion.div 
                key={activeTab}
                initial="hidden" animate="visible" exit="exit" variants={staggerContainer}
                className="space-y-6"
              >
                {content[activeTab].map((item, idx) => {
                  const Icon = item.icon;
                  return (
                    <motion.div key={idx} variants={fadeUp} className="flex gap-5 group">
                      <div className="w-12 h-12 rounded-2xl bg-slate-800 flex items-center justify-center flex-shrink-0 border border-slate-700 group-hover:border-green-500/50 group-hover:bg-green-500/10 transition-colors duration-300">
                        <Icon className="w-5 h-5 text-green-400" />
                      </div>
                      <div className="pt-1">
                        <h4 className="text-xl font-bold mb-2 text-white group-hover:text-green-400 transition-colors">{item.title}</h4>
                        <p className="text-slate-400 leading-relaxed text-sm">{item.desc}</p>
                      </div>
                    </motion.div>
                  )
                })}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* --- RIGHT COLUMN: Synchronized Dynamic UI Mockup --- */}
          <div className="relative">
            {/* Ambient glow behind the UI */}
            <div className="absolute inset-0 bg-green-500/10 blur-3xl rounded-[3rem] -z-10" />

            <motion.div 
               initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}
               className="bg-[#0a0a0a] border border-slate-800 p-6 rounded-[2.5rem] shadow-2xl relative overflow-hidden"
            >
              <AnimatePresence mode="wait">
                {activeTab === 'venues' ? (
                  // --- VENUE UI MOCKUP ---
                  <motion.div 
                    key="venue-ui"
                    initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.3 }}
                    className="space-y-5"
                  >
                    {/* Search Bar */}
                    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 flex items-center gap-3">
                       <MapPin className="text-slate-500 w-5 h-5" />
                       <div className="text-slate-400 text-sm font-medium">Search near "Sector 15"...</div>
                    </div>
                    
                    {/* Venue Card */}
                    <div className="bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden group hover:border-slate-700 transition-colors">
                       <div className="h-40 bg-gradient-to-br from-slate-800 to-slate-700 relative overflow-hidden">
                          {/* Simulated image pattern */}
                          <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white to-transparent mix-blend-overlay" />
                          <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold text-white flex items-center gap-1 shadow-lg">
                             <Star className="w-3 h-3 text-yellow-500 fill-yellow-500" /> 4.8
                          </div>
                       </div>
                       <div className="p-5 space-y-4">
                          <div>
                             <h4 className="text-xl font-bold text-white">Elite Badminton Center</h4>
                             <p className="text-sm text-slate-400 mt-1">Indoor Wooden Courts • AC</p>
                          </div>
                          
                          {/* Interactive Time Slots Mock */}
                          <div className="pt-2">
                            <div className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 flex items-center gap-2"><Clock className="w-3 h-3"/> Available Tonight</div>
                            <div className="flex gap-2">
                              <div className="px-3 py-1.5 bg-slate-800 border border-slate-700 rounded-lg text-xs font-bold text-white hover:bg-green-500 hover:border-green-500 hover:text-slate-900 cursor-pointer transition-colors">7:00 PM</div>
                              <div className="px-3 py-1.5 bg-slate-800 border border-slate-700 rounded-lg text-xs font-bold text-white hover:bg-green-500 hover:border-green-500 hover:text-slate-900 cursor-pointer transition-colors">8:00 PM</div>
                              <div className="px-3 py-1.5 bg-slate-800 border border-slate-700 rounded-lg text-xs font-bold text-slate-500 line-through opacity-50">9:00 PM</div>
                            </div>
                          </div>

                          <div className="flex justify-between items-center pt-4 border-t border-slate-800/60">
                             <div className="text-green-400 font-black text-lg">₹800<span className="text-xs font-medium text-slate-500 ml-1">/ hr</span></div>
                             <button className="bg-white text-black text-sm font-bold px-5 py-2 rounded-full hover:bg-slate-200 transition-colors shadow-md">Book Slot</button>
                          </div>
                       </div>
                    </div>
                  </motion.div>
                ) : (
                  // --- EVENT UI MOCKUP ---
                  <motion.div 
                    key="event-ui"
                    initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.3 }}
                    className="space-y-5"
                  >
                    {/* Event Filter Mock */}
                    <div className="flex gap-2">
                       <div className="bg-green-500 text-slate-900 text-xs font-bold px-4 py-2 rounded-full">All Events</div>
                       <div className="bg-slate-900 border border-slate-800 text-slate-400 text-xs font-bold px-4 py-2 rounded-full">Tournaments</div>
                       <div className="bg-slate-900 border border-slate-800 text-slate-400 text-xs font-bold px-4 py-2 rounded-full">Exhibitions</div>
                    </div>

                    {/* Event Ticket Card */}
                    <div className="bg-gradient-to-b from-slate-900 to-black border border-slate-800 rounded-3xl overflow-hidden group hover:border-slate-700 transition-colors p-1">
                      <div className="border border-slate-800/50 rounded-[1.35rem] p-5 relative overflow-hidden">
                        {/* Decorative background flare */}
                        <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 blur-2xl rounded-full pointer-events-none" />
                        
                        <div className="flex gap-4 items-start relative z-10">
                          {/* Calendar Box */}
                          <div className="bg-slate-800 rounded-xl p-2 text-center w-14 flex-shrink-0 border border-slate-700">
                            <div className="text-blue-400 text-[10px] font-bold uppercase tracking-widest">Aug</div>
                            <div className="text-white text-xl font-black">15</div>
                          </div>
                          <div>
                             <h4 className="text-lg font-bold text-white leading-tight">Summer Smash Badminton Open</h4>
                             <p className="text-xs text-slate-400 mt-2 flex items-center gap-1"><MapPin className="w-3 h-3" /> City Sports Complex</p>
                          </div>
                        </div>

                        {/* Attendees & CTA */}
                        <div className="mt-6 flex justify-between items-end relative z-10">
                          <div>
                            <div className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Attending</div>
                            <div className="flex -space-x-2">
                              <div className="w-6 h-6 rounded-full border-2 border-slate-900 bg-emerald-500"></div>
                              <div className="w-6 h-6 rounded-full border-2 border-slate-900 bg-blue-500"></div>
                              <div className="w-6 h-6 rounded-full border-2 border-slate-900 bg-purple-500"></div>
                              <div className="w-6 h-6 rounded-full border-2 border-slate-900 bg-slate-800 flex items-center justify-center text-[8px] font-bold text-white">+42</div>
                            </div>
                          </div>
                          <button className="bg-blue-600 text-white text-xs font-bold px-5 py-2 rounded-full hover:bg-blue-500 transition-colors shadow-lg shadow-blue-900/20">
                            Get Ticket
                          </button>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}