import React from 'react';
import { motion } from 'framer-motion';
import { Activity, Trophy, Users, ChevronRight, Timer, Swords, BarChart3 } from 'lucide-react';
import type { Variants } from 'framer-motion';

// --- Premium Spring & Blur Animations ---
const blurReveal: Variants = {
  hidden: { opacity: 0, y: 20, filter: 'blur(8px)' },
  visible: { 
    opacity: 1, 
    y: 0, 
    filter: 'blur(0px)', 
    transition: { type: "spring", bounce: 0.3, duration: 0.9 } 
  }
};

const staggerCards: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
};

export default function SportsVerseSection() {
  return (
    <section className="py-24 bg-[#050505] relative px-6 border-t border-slate-900 overflow-hidden">
      
      {/* Subtle top-down gradient to blend with the previous section */}
      <div className="absolute top-0 inset-x-0 h-40 bg-gradient-to-b from-slate-900/20 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto space-y-16 relative z-10">
        
        {/* --- Header Section --- */}
        <motion.div 
          initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }} variants={blurReveal}
          className="flex flex-col items-center text-center max-w-3xl mx-auto space-y-5"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900 border border-slate-800">
            <Activity className="w-4 h-4 text-green-500" />
            <span className="text-xs font-bold text-slate-300 uppercase tracking-widest">The Sports Verse</span>
          </div>
          <h2 className="text-4xl lg:text-5xl font-black text-white tracking-tight">
            Pro-Level Experience for <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-emerald-600">Grassroots Players.</span>
          </h2>
          <p className="text-slate-400 text-lg leading-relaxed max-w-2xl">
            We are democratizing sports technology. Build your digital legacy, manage  Live matches with scoring events, and let our intelligent engine automate your tournaments.
          </p>
        </motion.div>

        {/* --- Bento Grid --- */}
        <motion.div 
          initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerCards}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          
          {/* CARD 1: Live Scoring (Spans 2 Columns) */}
          <motion.div 
            variants={blurReveal} 
            className="md:col-span-2 bg-[#0a0a0a] rounded-3xl p-8 border border-slate-800/60 hover:border-slate-700 transition-colors duration-500 relative overflow-hidden group flex flex-col justify-between"
          >
            <div className="relative z-10 max-w-lg space-y-4 mb-8">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-red-500/10 flex items-center justify-center border border-red-500/20">
                  <Activity className="w-5 h-5 text-red-500 group-hover:scale-110 transition-transform duration-300" />
                </div>
                <h3 className="text-2xl font-bold text-white">Live Scoring Management</h3>
              </div>
              <p className="text-slate-400 leading-relaxed">
                Experience the thrill of the pros. Track goals, substitutions, and fouls in real-time. Every match event is instantly broadcasted to your associated team members and fans.
              </p>
            </div>

            {/* Micro-UI: Detailed Live Scoreboard */}
            <div className="mt-auto bg-[#111] border border-slate-800 rounded-2xl p-5 shadow-2xl group-hover:-translate-y-1 transition-transform duration-500">
              {/* Score Header */}
              <div className="flex justify-between items-center pb-4 border-b border-slate-800/50">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-blue-700 rounded-full shadow-inner"></div>
                  <span className="font-bold text-white">Mumbai Warriors</span>
                </div>
                <div className="flex flex-col items-center">
                  <span className="text-red-500 text-xs font-bold flex items-center gap-1 animate-pulse"><Timer className="w-3 h-3"/> 72:45</span>
                  <span className="text-3xl font-black text-white tracking-wider">2 - 1</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="font-bold text-white">FC Titans</span>
                  <div className="w-8 h-8 bg-gradient-to-br from-orange-500 to-red-600 rounded-full shadow-inner"></div>
                </div>
              </div>
              {/* Contextual Timeline Mock */}
              <div className="pt-4 space-y-3">
                <div className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Match Timeline</div>
                <div className="flex items-center gap-3 text-sm">
                  <span className="text-slate-400 font-mono text-xs">68'</span>
                  <div className="w-2 h-2 rounded-full bg-yellow-400"></div>
                  <span className="text-slate-300">Yellow Card - <span className="text-white font-medium">A. Khan</span> (Titans)</span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <span className="text-slate-400 font-mono text-xs">42'</span>
                  <div className="w-2 h-2 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.5)]"></div>
                  <span className="text-slate-300">Goal - <span className="text-white font-medium">M. Silva</span> (Warriors)</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* CARD 2: Tournament Management */}
          <motion.div 
            variants={blurReveal} 
            className="bg-[#0a0a0a] rounded-3xl p-8 border border-slate-800/60 hover:border-slate-700 transition-colors duration-500 group flex flex-col"
          >
            <div className="w-10 h-10 rounded-xl bg-green-500/10 flex items-center justify-center border border-green-500/20 mb-6">
              <Trophy className="w-5 h-5 text-green-500 group-hover:scale-110 transition-transform duration-300" />
            </div>
            <h3 className="text-xl font-bold mb-3 text-white">Tournament Engine</h3>
            <p className="text-slate-400 text-sm mb-8 leading-relaxed">
              Create leagues, generate automated fixtures, and let our engine handle the standings based on match results.
            </p>
            
            {/* Micro-UI: Auto-updating Standings */}
            <div className="mt-auto bg-[#111] rounded-2xl p-4 border border-slate-800 group-hover:-translate-y-1 transition-transform duration-500">
              <div className="flex justify-between items-center text-xs text-slate-500 pb-3 border-b border-slate-800 font-bold uppercase tracking-wider">
                <span>Club</span>
                <div className="flex gap-3"><span>P</span><span>GD</span><span>Pts</span></div>
              </div>
              <div className="space-y-3 pt-3">
                <div className="flex justify-between items-center text-sm">
                  <span className="font-bold text-green-400 flex items-center gap-2">
                    <span className="text-xs text-slate-600">1</span> Warriors
                  </span>
                  <div className="flex gap-3 text-slate-300 font-mono text-xs"><span className="w-3 text-center">5</span><span className="w-4 text-center">+8</span><span className="w-4 text-center font-bold text-white">12</span></div>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span className="font-bold text-white flex items-center gap-2">
                    <span className="text-xs text-slate-600">2</span> Spartans
                  </span>
                  <div className="flex gap-3 text-slate-300 font-mono text-xs"><span className="w-3 text-center">5</span><span className="w-4 text-center">+3</span><span className="w-4 text-center font-bold text-white">9</span></div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* CARD 3: Player Profiles & Analytics (Spans 3 Columns) */}
          <motion.div 
            variants={blurReveal} 
            className="md:col-span-3 bg-gradient-to-b from-[#0a0a0a] to-black rounded-3xl p-8 border border-slate-800/60 hover:border-slate-700 transition-colors duration-500 group flex flex-col md:flex-row items-center justify-between gap-10"
          >
            <div className="flex-1 space-y-5 max-w-2xl">
              <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center border border-blue-500/20">
                <Users className="w-5 h-5 text-blue-400 group-hover:scale-110 transition-transform duration-300" />
              </div>
              <h3 className="text-2xl lg:text-3xl font-bold text-white">Your Digital Sports Identity</h3>
              <p className="text-slate-400 leading-relaxed text-lg">
                Join multiple teams, scout local talent, and unlock premium insights. Our platform tracks your personal statistics across all matches to generate dynamic player ratings.
              </p>
              <button className="flex items-center gap-2 text-white font-bold group/btn mt-4">
                Explore Analytics 
                <ChevronRight className="w-4 h-4 text-green-500 group-hover/btn:translate-x-1 transition-transform" />
              </button>
            </div>

            {/* Micro-UI: Player Stat Graph */}
            <div className="w-full md:w-72 bg-[#111] border border-slate-800 rounded-2xl p-5 shadow-2xl group-hover:-translate-y-1 transition-transform duration-500">
              <div className="flex items-center gap-3 mb-5">
                <BarChart3 className="w-5 h-5 text-slate-400" />
                <span className="text-sm font-bold text-white">Season Stats</span>
              </div>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-xs font-bold text-slate-400 mb-1"><span>Goals Scored</span><span className="text-white">14</span></div>
                  <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
                    <motion.div initial={{ width: 0 }} whileInView={{ width: '75%' }} transition={{ duration: 1, delay: 0.2 }} className="h-full bg-green-500 rounded-full" />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-xs font-bold text-slate-400 mb-1"><span>Assists</span><span className="text-white">8</span></div>
                  <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
                    <motion.div initial={{ width: 0 }} whileInView={{ width: '45%' }} transition={{ duration: 1, delay: 0.4 }} className="h-full bg-blue-400 rounded-full" />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-xs font-bold text-slate-400 mb-1"><span>Match Rating</span><span className="text-white">8.2</span></div>
                  <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
                    <motion.div initial={{ width: 0 }} whileInView={{ width: '82%' }} transition={{ duration: 1, delay: 0.6 }} className="h-full bg-red-500 rounded-full" />
                  </div>
                </div>
              </div>
            </div>
            
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}