import React from 'react';
import { motion } from 'framer-motion';
import { Users, ShieldCheck, Calendar, MessageSquare, FileText, MapPin, Trophy, Star, ChevronRight } from 'lucide-react';
import type { Variants } from 'framer-motion';

// --- Premium Spring Animations ---
const springReveal: Variants = {
  hidden: { opacity: 0, y: 40, filter: 'blur(4px)' },
  visible: { 
    opacity: 1, 
    y: 0, 
    filter: 'blur(0px)',
    transition: { type: "spring", stiffness: 80, damping: 20, mass: 1 } 
  }
};

const staggerList: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.12 } }
};

const uiCardPop: Variants = {
  hidden: { opacity: 0, scale: 0.95, y: 20 },
  visible: { opacity: 1, scale: 1, y: 0, transition: { type: "spring", stiffness: 100, damping: 15 } }
};

export default function AcademySection() {
  const steps = [
    { icon: Users, title: "Setup Profiles", desc: "Create dedicated digital sports identities for your children." },
    { icon: ShieldCheck, title: "Discover & Verify", desc: "Browse verified local academies with authentic reviews and facility galleries." },
    { icon: Calendar, title: "Book & Enroll", desc: "Schedule a trial demo class instantly and enroll seamlessly via the app." },
    { icon: MessageSquare, title: "Track Progress", desc: "Monitor daily attendance and chat directly with academy coaches." },
    { icon: FileText, title: "Celebrate Wins", desc: "Receive digital certificates and performance milestones directly to your phone." }
  ];

  return (
    <section className="py-32 bg-[#fafafa] text-slate-900 px-6 relative overflow-hidden">
      
      {/* Subtle Background Pattern */}
      <div className="absolute inset-0 opacity-[0.03] bg-[radial-gradient(#000_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* --- Header --- */}
        <motion.div 
          initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={springReveal} 
          className="text-center max-w-3xl mx-auto mb-20 space-y-6"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 border border-slate-200">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span className="text-xs font-bold text-slate-600 uppercase tracking-widest">For Parents & Academies</span>
          </div>
          <h2 className="text-4xl lg:text-6xl font-black tracking-tight text-slate-900">
            Empowering the <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-500 to-green-600">
              Parent's Journey.
            </span>
          </h2>
          <p className="text-slate-500 text-lg leading-relaxed max-w-2xl mx-auto">
            Say goodbye to offline chaos and WhatsApp groups. Experience a verified, transparent, and fully digital bridge between parents and sports academies.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          
          {/* --- LEFT COLUMN: Interactive Feature List --- */}
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerList} className="space-y-4">
            {steps.map((step, idx) => {
              const Icon = step.icon;
              return (
                <motion.div 
                  key={idx} 
                  variants={springReveal} 
                  className="flex gap-6 items-start p-5 rounded-2xl hover:bg-white hover:shadow-[0_8px_30px_rgba(0,0,0,0.04)] transition-all duration-300 group cursor-default border border-transparent hover:border-slate-100"
                >
                  <div className="w-14 h-14 rounded-2xl bg-slate-100 flex items-center justify-center flex-shrink-0 group-hover:bg-emerald-50 group-hover:scale-110 transition-all duration-300 shadow-sm border border-slate-200 group-hover:border-emerald-200">
                    <Icon className="w-6 h-6 text-slate-600 group-hover:text-emerald-600 transition-colors" />
                  </div>
                  <div className="flex-1 pt-1">
                    <h4 className="text-xl font-bold mb-2 text-slate-900 group-hover:text-emerald-700 transition-colors">{step.title}</h4>
                    <p className="text-slate-500 leading-relaxed text-sm">{step.desc}</p>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>

          {/* --- RIGHT COLUMN: Premium Micro-UI Mockup --- */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }} 
            whileInView={{ opacity: 1, x: 0 }} 
            viewport={{ once: true }} 
            transition={{ duration: 1, ease: "easeOut" }} 
            className="relative"
          >
            {/* Soft backdrop glow for the UI card */}
            <div className="absolute inset-0 bg-gradient-to-tr from-emerald-200 to-green-100 blur-3xl opacity-50 rounded-[3rem] -z-10" />

            {/* Main App Mockup Container */}
            <div className="bg-white w-full max-w-md mx-auto aspect-[4/5] rounded-[2.5rem] shadow-[0_20px_50px_rgba(0,0,0,0.1)] border border-slate-100 overflow-hidden flex flex-col relative">
              
              {/* Mockup Header (Academy Cover) */}
              <div className="h-48 bg-slate-900 relative p-6 flex flex-col justify-end overflow-hidden">
                 <div className="absolute top-0 right-0 p-4 opacity-20"><Trophy className="w-32 h-32 text-white" /></div>
                 <div className="relative z-10">
                   <div className="flex items-center gap-2 mb-2">
                     <span className="bg-emerald-500 text-white text-[10px] font-bold px-2 py-1 rounded-md uppercase tracking-wider">Verified</span>
                     <div className="flex items-center gap-1 text-yellow-400 text-xs font-bold bg-black/40 backdrop-blur-md px-2 py-1 rounded-md"><Star className="w-3 h-3 fill-yellow-400" /> 4.9</div>
                   </div>
                   <h3 className="text-2xl font-black text-white">Champions Cricket Academy</h3>
                   <p className="text-slate-300 text-sm mt-1 flex items-center gap-1"><MapPin className="w-4 h-4" /> Sector 15, Ghaziabad</p>
                 </div>
              </div>

              {/* Mockup Body (Staggered internal cards) */}
              <motion.div 
                initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerList} 
                className="flex-1 bg-slate-50 px-5 pb-5 pt-6 space-y-4 relative"
              >
                 
                 {/* Internal UI Card 1: Enrollment/Fee */}
                 <motion.div variants={uiCardPop} className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100 flex justify-between items-center -mt-12 relative z-20">
                    <div>
                       <div className="text-xs text-slate-400 font-bold uppercase tracking-wider mb-1">Monthly Fee</div>
                       <div className="text-2xl font-black text-slate-900">₹5,000<span className="text-sm font-medium text-slate-400">/mo</span></div>
                    </div>
                    <button className="bg-slate-900 hover:bg-emerald-600 text-white font-bold px-6 py-3 rounded-xl text-sm transition-colors flex items-center gap-2 shadow-md">
                      Enroll <ChevronRight className="w-4 h-4" />
                    </button>
                 </motion.div>
                 
                 {/* Internal UI Card 2: Coach Update */}
                 <motion.div variants={uiCardPop} className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100 space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="text-sm font-bold text-slate-900">Recent Coach Update</div>
                      <span className="text-[10px] font-bold text-slate-400 bg-slate-100 px-2 py-1 rounded-md">2h ago</span>
                    </div>
                    <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 flex gap-3 items-start">
                       <div className="w-8 h-8 rounded-full bg-slate-200 flex-shrink-0"></div>
                       <p className="text-sm text-slate-600 leading-relaxed">Great session today! Focus was on straight drives. Aryan is showing excellent progress in footwork. 🏏</p>
                    </div>
                 </motion.div>

                 {/* Internal UI Card 3: Milestone */}
                 <motion.div variants={uiCardPop} className="bg-gradient-to-r from-amber-50 to-yellow-50 p-5 rounded-2xl shadow-sm border border-amber-100 flex items-center gap-4 group cursor-default">
                    <div className="bg-white p-3 rounded-xl shadow-sm group-hover:scale-110 transition-transform"><Trophy className="w-6 h-6 text-amber-500" /></div>
                    <div>
                       <div className="text-xs font-bold text-amber-600 uppercase tracking-wider mb-1">Milestone Achieved</div>
                       <div className="text-sm font-bold text-slate-900">Best Bowler of the Month</div>
                    </div>
                 </motion.div>

              </motion.div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}