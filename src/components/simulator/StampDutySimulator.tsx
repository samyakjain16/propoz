"use client";

import { useState } from "react";
import { calculateStampDuty, State } from "@/lib/calculators";
import { motion, AnimatePresence } from "framer-motion";
import { Coins, CheckCircle2, AlertCircle, TrendingDown, RefreshCw, HandCoins } from "lucide-react";
import Link from "next/link";

export function StampDutySimulator() {
  const [stage, setStage] = useState<1 | 2>(1);
  const [selectedState, setSelectedState] = useState<State | null>(null);
  const [feedback, setFeedback] = useState<"correct" | "wrong" | null>(null);

  const [price, setPrice] = useState(800000);
  const [simState, setSimState] = useState<State>("NSW");
  const [isFHB, setIsFHB] = useState(false);
  const totalSavings = 100000;

  const duty = calculateStampDuty(price, simState, isFHB);
  const remainingDeposit = totalSavings - duty;
  const usableDepositPercentage = (remainingDeposit / price) * 100;

  const handleQuizAnswer = (state: State) => {
    setSelectedState(state);
    if (state === "QLD") {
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
                <Coins className="w-8 h-8 text-amber-400" />
                <span>The $100k Challenge</span>
              </h2>
              <div className="bg-slate-800 px-3 py-1 rounded-full text-xs font-bold text-slate-400 border border-slate-700">
                1 / 2
              </div>
            </div>

            <div className="bg-indigo-900/30 border border-indigo-500/20 p-6 rounded-2xl">
              <p className="text-xl leading-relaxed text-indigo-100 font-medium">
                You’ve hustled hard and saved <strong className="text-white">$100,000</strong>. You want to buy an <strong className="text-white">$800,000</strong> property as an investor (not a first home buyer). 
                <br/><br/>
                Which state will charge you the <strong className="text-emerald-400">LEAST</strong> amount of stamp duty, leaving you with the biggest deposit?
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-8">
              {(["NSW", "VIC", "QLD"] as State[]).map((s) => (
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  key={s}
                  onClick={() => handleQuizAnswer(s)}
                  className={`relative overflow-hidden p-6 rounded-2xl border-2 transition-all text-left font-bold text-xl
                    ${selectedState === s 
                      ? feedback === "correct" 
                        ? "bg-emerald-900/40 border-emerald-500 text-emerald-100" 
                        : "bg-rose-900/40 border-rose-500 text-rose-100"
                      : "bg-slate-800/80 border-slate-700 text-slate-300 hover:bg-slate-700 hover:border-slate-500"
                    }
                  `}
                >
                  {s === "NSW" && "New South Wales"}
                  {s === "VIC" && "Victoria"}
                  {s === "QLD" && "Queensland"}

                  {selectedState === s && feedback === "correct" && (
                    <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="absolute top-2 right-2">
                      <CheckCircle2 className="w-6 h-6 text-emerald-400" />
                    </motion.div>
                  )}
                  {selectedState === s && feedback === "wrong" && (
                    <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="absolute top-2 right-2">
                      <AlertCircle className="w-6 h-6 text-rose-400" />
                    </motion.div>
                  )}
                </motion.button>
              ))}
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
                    <p className="text-lg">Queensland has the cheapest stamp duty for this scenario (~$28k vs NSW's ~$31k or VIC's brutal ~$43k). Every dollar saved in duty is a dollar you can use for your deposit.</p>
                  </div>
                ) : (
                  <div>
                    <h4 className="font-black text-2xl text-rose-400 mb-2 flex items-center"><AlertCircle className="mr-2" /> Not quite...</h4>
                    <p className="text-lg">Stamp duty varies wildly by state! Queensland is actually the cheapest for an $800k investor property, while Victoria is the most expensive.</p>
                  </div>
                )}
                
                <motion.button 
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setStage(2)}
                  className="mt-6 px-8 py-4 bg-white text-slate-900 rounded-xl font-black text-lg hover:bg-slate-200 transition-colors shadow-xl w-full sm:w-auto"
                >
                  Try the Interactive Simulator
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
                <HandCoins className="w-8 h-8 text-indigo-400" />
                <span>The Duty Calculator</span>
              </h2>
              <div className="bg-slate-800 px-3 py-1 rounded-full text-xs font-bold text-slate-400 border border-slate-700">
                2 / 2
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              
              {/* Controls Column */}
              <div className="lg:col-span-5 space-y-8 bg-slate-800/50 p-6 rounded-3xl border border-slate-700/50">
                
                {/* Price Slider */}
                <div className="space-y-4">
                  <div className="flex justify-between items-end">
                    <label className="font-bold text-slate-300 text-sm uppercase tracking-wider">Purchase Price</label>
                    <span className="text-2xl font-black text-white">${price.toLocaleString()}</span>
                  </div>
                  <input 
                    type="range" 
                    min="300000" max="2000000" step="50000" 
                    value={price} 
                    onChange={(e) => setPrice(Number(e.target.value))}
                    className="w-full h-3 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-indigo-500"
                  />
                  <div className="flex justify-between text-xs text-slate-500 font-bold">
                    <span>$300k</span><span>$2m</span>
                  </div>
                </div>

                {/* State Buttons */}
                <div className="space-y-3">
                  <label className="font-bold text-slate-300 text-sm uppercase tracking-wider">State</label>
                  <div className="grid grid-cols-3 gap-2">
                    {(["NSW", "VIC", "QLD"] as State[]).map(s => (
                      <button
                        key={s}
                        onClick={() => setSimState(s)}
                        className={`py-3 rounded-xl font-bold text-sm transition-all ${
                          simState === s 
                            ? "bg-indigo-600 text-white border-2 border-indigo-400 shadow-[0_0_15px_rgba(79,70,229,0.5)]" 
                            : "bg-slate-800 text-slate-400 border-2 border-slate-700 hover:border-slate-500"
                        }`}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>

                {/* FHB Toggle */}
                <div className="pt-4 border-t border-slate-700">
                  <label className="flex items-center justify-between cursor-pointer group">
                    <div className="space-y-1">
                      <span className="font-bold text-slate-200 block group-hover:text-white transition-colors">First Home Buyer?</span>
                      <span className="text-xs text-slate-500 block">Unlocks state concessions</span>
                    </div>
                    <div className={`relative inline-flex h-7 w-14 items-center rounded-full transition-colors ${isFHB ? 'bg-indigo-500' : 'bg-slate-700'}`}>
                      <input 
                        type="checkbox" 
                        checked={isFHB} 
                        onChange={(e) => setIsFHB(e.target.checked)}
                        className="sr-only"
                      />
                      <motion.span 
                        layout
                        className="inline-block h-5 w-5 transform rounded-full bg-white transition-transform"
                        animate={{ x: isFHB ? 30 : 4 }}
                      />
                    </div>
                  </label>
                </div>

              </div>

              {/* Visualizer Column */}
              <div className="lg:col-span-7 flex flex-col justify-center space-y-6">
                
                <h3 className="text-xl font-bold text-slate-300">Your $100k Savings Visualized</h3>
                
                {/* Visual Stack */}
                <div className="h-20 w-full rounded-2xl overflow-hidden flex shadow-2xl relative border border-slate-700">
                  <div className="absolute inset-0 flex items-center justify-center font-bold text-white z-20 pointer-events-none drop-shadow-md">
                    Total Savings: $100,000
                  </div>
                  
                  {remainingDeposit > 0 ? (
                    <>
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: `${(remainingDeposit / totalSavings) * 100}%` }}
                        transition={{ type: "spring", stiffness: 50 }}
                        className="h-full bg-emerald-500 relative z-10 flex items-center justify-start pl-4"
                      >
                        <span className="font-black text-emerald-900/50 hidden sm:block">Usable Deposit</span>
                      </motion.div>
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: `${(duty / totalSavings) * 100}%` }}
                        transition={{ type: "spring", stiffness: 50 }}
                        className="h-full bg-rose-500 relative z-10 flex items-center justify-end pr-4"
                      >
                        <span className="font-black text-rose-900/50 hidden sm:block">Duty Tax</span>
                      </motion.div>
                    </>
                  ) : (
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: "100%" }}
                      className="h-full bg-rose-600 flex items-center justify-center font-black"
                    >
                      SAVINGS WIPED OUT!
                    </motion.div>
                  )}
                </div>

                {/* Stat Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
                  <div className="bg-slate-800/80 border border-rose-500/30 p-5 rounded-2xl text-center">
                    <div className="text-slate-400 font-bold text-sm uppercase tracking-widest mb-2 flex items-center justify-center">
                      <TrendingDown className="w-4 h-4 mr-2 text-rose-400" />
                      Stamp Duty
                    </div>
                    <div className="text-3xl sm:text-4xl font-black text-rose-400">
                      ${duty.toLocaleString()}
                    </div>
                  </div>
                  
                  <div className="bg-slate-800/80 border border-emerald-500/30 p-5 rounded-2xl text-center">
                    <div className="text-slate-400 font-bold text-sm uppercase tracking-widest mb-2 flex items-center justify-center">
                      <Coins className="w-4 h-4 mr-2 text-emerald-400" />
                      Usable Deposit
                    </div>
                    <div className="text-3xl sm:text-4xl font-black text-emerald-400">
                      {remainingDeposit > 0 ? `$${remainingDeposit.toLocaleString()}` : "$0"}
                    </div>
                    <div className={`mt-2 font-bold text-sm ${usableDepositPercentage >= 20 ? 'text-emerald-500' : 'text-orange-400'}`}>
                      {remainingDeposit > 0 ? `${usableDepositPercentage.toFixed(1)}% of price` : 'Need more savings'}
                    </div>
                  </div>
                </div>

                {usableDepositPercentage < 20 && remainingDeposit > 0 && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                    className="bg-orange-500/10 border border-orange-500/30 text-orange-200 p-4 rounded-xl text-sm font-medium flex items-start"
                  >
                    <AlertCircle className="w-5 h-5 mr-3 shrink-0 text-orange-400" />
                    <p>Since your usable deposit is under 20%, you'll also need to pay <strong>Lenders Mortgage Insurance (LMI)</strong>. Stamp duty just pushed you further away from the 20% goal!</p>
                  </motion.div>
                )}

                <div className="pt-8 mt-auto flex flex-col sm:flex-row gap-4 items-center justify-between border-t border-slate-800">
                  <button 
                    onClick={() => setStage(1)}
                    className="flex items-center text-slate-400 hover:text-white font-bold transition-colors"
                  >
                    <RefreshCw className="w-4 h-4 mr-2" /> Reset Challenge
                  </button>
                  <Link href="/learn/module-2">
                    <button className="px-8 py-4 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl font-black text-lg transition-colors shadow-[0_0_20px_rgba(99,102,241,0.4)] hover:shadow-[0_0_30px_rgba(99,102,241,0.6)] w-full sm:w-auto">
                      Unlock Module 2 &rarr;
                    </button>
                  </Link>
                </div>
                
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
