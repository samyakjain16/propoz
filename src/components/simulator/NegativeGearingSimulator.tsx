"use client";

import { useState } from "react";
import { calculateTaxRefund } from "@/lib/calculators";
import { motion, AnimatePresence } from "framer-motion";
import { Coins, CheckCircle2, AlertCircle, Droplets, Banknote, RefreshCw, Lock } from "lucide-react";
import Link from "next/link";

export function NegativeGearingSimulator() {
  const [stage, setStage] = useState<1 | 2>(1);
  const [quizAnswer, setQuizAnswer] = useState<boolean | null>(null);
  const [feedback, setFeedback] = useState<"correct" | "wrong" | null>(null);

  const [salary, setSalary] = useState(120000);
  const paperLoss = 15000;

  const taxRefund = calculateTaxRefund(-paperLoss, salary);
  const trueOutOfPocket = paperLoss - taxRefund;
  const effectiveSubsidy = (taxRefund / paperLoss) * 100;

  const handleQuizAnswer = (answer: boolean) => {
    setQuizAnswer(answer);
    if (answer === false) {
      setFeedback("correct");
    } else {
      setFeedback("wrong");
    }
  };

  return (
    <div className="text-slate-100">
      <AnimatePresence mode="wait">
        {stage === 1 ? (
          <motion.div 
            key="stage1"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            className="space-y-8"
          >
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <h2 className="text-2xl font-black text-white flex items-center space-x-3">
                <ShieldAlertIcon className="w-8 h-8 text-rose-400" />
                <span>The Gearing Myth</span>
              </h2>
              <div className="bg-slate-800 px-3 py-1 rounded-full text-xs font-bold text-slate-400 border border-slate-700">
                1 / 2
              </div>
            </div>

            <div className="bg-rose-900/20 border border-rose-500/20 p-6 rounded-2xl">
              <p className="text-xl leading-relaxed text-rose-100 font-medium">
                You hear your uncle say, "I love Negative Gearing! The ATO pays me to own this house, I'm making bank every week!" 
                <br/><br/>
                <strong className="text-white">True or False:</strong> Negative Gearing means you are making a positive cash profit on the property week-to-week.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => handleQuizAnswer(true)}
                className={`relative overflow-hidden p-6 rounded-2xl border-2 transition-all font-bold text-xl
                  ${quizAnswer === true 
                    ? feedback === "correct" 
                      ? "bg-emerald-900/40 border-emerald-500 text-emerald-100" 
                      : "bg-rose-900/40 border-rose-500 text-rose-100"
                    : "bg-slate-800/80 border-slate-700 text-slate-300 hover:bg-slate-700 hover:border-slate-500"
                  }
                `}
              >
                TRUE
                {quizAnswer === true && feedback === "wrong" && (
                  <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="absolute top-4 right-4">
                    <AlertCircle className="w-6 h-6 text-rose-400" />
                  </motion.div>
                )}
              </motion.button>
              
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => handleQuizAnswer(false)}
                className={`relative overflow-hidden p-6 rounded-2xl border-2 transition-all font-bold text-xl
                  ${quizAnswer === false 
                    ? feedback === "correct" 
                      ? "bg-emerald-900/40 border-emerald-500 text-emerald-100" 
                      : "bg-rose-900/40 border-rose-500 text-rose-100"
                    : "bg-slate-800/80 border-slate-700 text-slate-300 hover:bg-slate-700 hover:border-slate-500"
                  }
                `}
              >
                FALSE
                {quizAnswer === false && feedback === "correct" && (
                  <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="absolute top-4 right-4">
                    <CheckCircle2 className="w-6 h-6 text-emerald-400" />
                  </motion.div>
                )}
              </motion.button>
            </div>

            {feedback && (
              <motion.div 
                initial={{ opacity: 0, y: 10 }} 
                animate={{ opacity: 1, y: 0 }}
                className={`p-6 rounded-2xl border ${
                  feedback === "correct" 
                    ? "bg-emerald-950/30 border-emerald-500/30 text-emerald-200" 
                    : "bg-rose-950/30 border-rose-500/30 text-rose-200"
                }`}
              >
                {feedback === "correct" ? (
                  <div>
                    <h4 className="font-black text-2xl text-emerald-400 mb-2 flex items-center"><CheckCircle2 className="mr-2" /> Correct!</h4>
                    <p className="text-lg">Negative gearing literally means you are losing money on holding costs (Interest + Expenses {'>'} Rent). The ATO just gives you a tax refund on a portion of that loss, so it hurts less.</p>
                  </div>
                ) : (
                  <div>
                    <h4 className="font-black text-2xl text-rose-400 mb-2 flex items-center"><AlertCircle className="mr-2" /> Actually, it's False.</h4>
                    <p className="text-lg">"Negative" means you are losing money. Your expenses are higher than your rental income. The ATO refunds you a percentage of that loss based on your tax bracket, but you are still out of pocket.</p>
                  </div>
                )}
                
                <motion.button 
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setStage(2)}
                  className="mt-6 px-8 py-4 bg-white text-slate-900 rounded-xl font-black text-lg hover:bg-slate-200 transition-colors shadow-xl w-full sm:w-auto"
                >
                  See The Maths in Action
                </motion.button>
              </motion.div>
            )}
          </motion.div>
        ) : (
          <motion.div 
            key="stage2"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-10"
          >
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <h2 className="text-2xl font-black text-white flex items-center space-x-3">
                <Banknote className="w-8 h-8 text-rose-400" />
                <span>The Tax Refund Bucket</span>
              </h2>
              <div className="bg-slate-800 px-3 py-1 rounded-full text-xs font-bold text-slate-400 border border-slate-700">
                2 / 2
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              
              {/* Controls Column */}
              <div className="lg:col-span-5 space-y-8 bg-slate-800/50 p-6 rounded-3xl border border-slate-700/50">
                
                <div className="space-y-2 bg-slate-800 p-4 rounded-xl border border-slate-700">
                  <div className="text-slate-400 font-bold uppercase text-xs tracking-wider">Scenario Setup</div>
                  <div className="text-lg font-medium text-white">Your property has a paper loss of <strong className="text-rose-400">$15,000</strong> this year.</div>
                </div>

                {/* Salary Slider */}
                <div className="space-y-4">
                  <div className="flex justify-between items-end">
                    <label className="font-bold text-slate-300 text-sm uppercase tracking-wider">Your Day Job Salary</label>
                    <span className="text-2xl font-black text-white">${salary.toLocaleString()}</span>
                  </div>
                  <input 
                    type="range" 
                    min="45000" max="250000" step="5000" 
                    value={salary} 
                    onChange={(e) => setSalary(Number(e.target.value))}
                    className="w-full h-3 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-blue-500"
                  />
                  <div className="flex justify-between text-xs text-slate-500 font-bold">
                    <span>$45k</span><span>$250k</span>
                  </div>
                  
                  <div className="mt-4 pt-4 border-t border-slate-700 space-y-2">
                    <p className="text-sm font-medium text-slate-400">Notice how earning more money pushes you into a higher tax bracket, which means the ATO refunds a larger percentage of your property loss!</p>
                  </div>
                </div>

              </div>

              {/* Visualizer Column */}
              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-8">
                
                {/* The Bucket */}
                <div className="flex flex-col items-center justify-center space-y-4">
                  <h3 className="text-lg font-bold text-slate-300">The $15k Loss Bucket</h3>
                  <div className="h-64 w-full max-w-[200px] bg-slate-800 rounded-b-3xl rounded-t-lg border-x-4 border-b-4 border-slate-600 relative overflow-hidden flex flex-col justify-end shadow-2xl">
                    <div className="absolute inset-0 flex items-center justify-center z-20 pointer-events-none flex-col">
                      <Droplets className="w-8 h-8 text-blue-300 opacity-50 mb-2" />
                    </div>
                    
                    {/* Empty Space (Out of Pocket) */}
                    <motion.div 
                      layout
                      className="bg-rose-500/80 w-full flex items-center justify-center text-white font-black text-sm absolute top-0 z-10"
                      style={{ height: `${100 - effectiveSubsidy}%` }}
                    >
                      <span className="bg-rose-900/50 px-2 py-1 rounded">Out of Pocket</span>
                    </motion.div>

                    {/* Water Filling (Tax Refund) */}
                    <motion.div 
                      layout
                      className="bg-blue-500 w-full flex flex-col items-center justify-start pt-4 text-white font-black text-sm relative z-10"
                      style={{ height: `${effectiveSubsidy}%` }}
                    >
                      <div className="absolute inset-0 bg-blue-400 opacity-50 blur-md"></div>
                      <span className="relative z-10 bg-blue-900/50 px-2 py-1 rounded">ATO Refund</span>
                    </motion.div>
                  </div>
                </div>

                {/* Stats */}
                <div className="flex flex-col justify-center space-y-4">
                  <div className="bg-slate-800/80 border border-blue-500/30 p-5 rounded-2xl">
                    <div className="text-slate-400 font-bold text-sm uppercase tracking-widest mb-1 flex items-center">
                      <Droplets className="w-4 h-4 mr-2 text-blue-400" />
                      Tax Refund
                    </div>
                    <div className="text-3xl font-black text-blue-400">
                      +${taxRefund.toLocaleString()}
                    </div>
                    <div className="text-xs text-blue-400/70 mt-1 font-bold">
                      {effectiveSubsidy.toFixed(1)}% of the loss covered
                    </div>
                  </div>

                  <div className="bg-slate-800/80 border border-rose-500/30 p-5 rounded-2xl">
                    <div className="text-slate-400 font-bold text-sm uppercase tracking-widest mb-1 flex items-center">
                      <ShieldAlertIcon className="w-4 h-4 mr-2 text-rose-400" />
                      True Out-of-Pocket
                    </div>
                    <div className="text-3xl font-black text-rose-400">
                      -${trueOutOfPocket.toLocaleString()}
                    </div>
                    <div className="text-xs text-rose-400/70 mt-1 font-bold">
                      Only ${Math.round(trueOutOfPocket / 52)} per week!
                    </div>
                  </div>
                </div>

                <div className="col-span-1 sm:col-span-2 pt-8 mt-auto flex flex-col sm:flex-row gap-4 items-center justify-between border-t border-slate-800">
                  <button 
                    onClick={() => setStage(1)}
                    className="flex items-center text-slate-400 hover:text-white font-bold transition-colors"
                  >
                    <RefreshCw className="w-4 h-4 mr-2" /> Reset Challenge
                  </button>
                  
                  <button className="px-8 py-4 bg-slate-700 hover:bg-slate-600 text-slate-300 rounded-xl font-black text-lg transition-colors cursor-not-allowed w-full sm:w-auto flex items-center justify-center">
                    <Lock className="w-5 h-5 mr-2" /> Premium Required
                  </button>
                </div>
                
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// Quick helper to avoid importing another icon separately in this file
function ShieldAlertIcon(props: any) {
  return <ShieldAlert {...props} />;
}
