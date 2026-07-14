import React from 'react';
import { motion } from 'framer-motion';
import { BrainCircuit, Sparkles } from 'lucide-react';

export const AIThinkingAnimation = ({ text = "AI is analyzing the lead..." }: { text?: string }) => {
  return (
    <div className="flex flex-col items-center justify-center py-20 px-4 text-center">
      <div className="relative mb-8">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.5, 1, 0.5],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute inset-0 bg-indigo-500 rounded-full blur-xl opacity-20"
        />
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
          className="relative bg-white p-6 rounded-full shadow-lg border border-indigo-100 z-10"
        >
          <BrainCircuit className="w-16 h-16 text-indigo-600" />
        </motion.div>
        
        {/* Orbiting sparkles */}
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
          className="absolute inset-[-20px] z-20"
        >
          <Sparkles className="w-6 h-6 text-yellow-400 absolute top-0 right-0" />
          <Sparkles className="w-4 h-4 text-indigo-400 absolute bottom-0 left-0" />
        </motion.div>
      </div>
      
      <motion.h3 
        animate={{ opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        className="text-2xl font-bold text-slate-800 mb-2"
      >
        {text}
      </motion.h3>
      <p className="text-slate-500 max-w-md mx-auto">
        This usually takes about 15-20 seconds. We're generating a comprehensive premium sales dossier tailored to your business profile.
      </p>
    </div>
  );
};
