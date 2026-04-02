"use client";

import { useState } from "react";
import { calculateTaxRefund } from "@/lib/calculators";

export function NegativeGearingSimulator() {
  const [salary, setSalary] = useState(120000);
  const paperLoss = 15000; // Fixed $15k loss for the challenge

  const taxRefund = calculateTaxRefund(-paperLoss, salary);
  const trueOutOfPocket = paperLoss - taxRefund;
  const effectiveSubsidy = (taxRefund / paperLoss) * 100;

  return (
    <div className="space-y-8">
      {/* Controls */}
      <div className="bg-slate-50 p-6 rounded-xl border border-slate-200">
        <div className="space-y-2">
          <label className="font-semibold text-slate-700 block">Your Salary (PAYG): ${salary.toLocaleString()}</label>
          <input 
            type="range" 
            min="45000" 
            max="250000" 
            step="5000" 
            value={salary} 
            onChange={(e) => setSalary(Number(e.target.value))}
            className="w-full"
          />
          <div className="flex justify-between text-xs text-slate-500 font-medium px-1 pt-1">
            <span>$45k (30% bracket)</span>
            <span>$135k (37% bracket)</span>
            <span>$190k+ (45% bracket)</span>
          </div>
        </div>
      </div>

      {/* Visualizer */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="space-y-4">
          <h3 className="font-bold text-xl text-slate-800">The Cashflow Bucket</h3>
          <div className="h-64 w-full bg-slate-100 rounded-xl border-2 border-dashed border-slate-300 relative overflow-hidden flex flex-col justify-end">
            <div className="absolute inset-0 flex items-center justify-center z-10 flex-col pointer-events-none">
              <span className="text-slate-800 font-bold bg-white/80 px-3 py-1 rounded-full text-sm">
                Total Paper Loss: ${paperLoss.toLocaleString()}
              </span>
            </div>
            
            {/* The Refund "Filling" */}
            <div 
              className="bg-blue-400 w-full transition-all duration-500 ease-out flex items-center justify-center text-white font-bold"
              style={{ height: `${effectiveSubsidy}%` }}
            >
              Tax Refund
            </div>
            {/* The Out of Pocket "Empty Space" represented as red */}
            <div 
              className="bg-red-500 w-full transition-all duration-500 ease-out flex items-center justify-center text-white font-bold"
              style={{ height: `${100 - effectiveSubsidy}%` }}
            >
              True Out Of Pocket
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-center space-y-6">
          <div className="bg-blue-50 p-5 rounded-xl border border-blue-100">
            <div className="text-blue-800 font-medium mb-1">ATO Tax Refund (approx.)</div>
            <div className="text-4xl font-black text-blue-600">+${taxRefund.toLocaleString()}</div>
            <div className="text-sm text-blue-600/80 mt-2">
              Based on your marginal tax rate + 2% Medicare levy.
            </div>
          </div>

          <div className="bg-red-50 p-5 rounded-xl border border-red-100">
            <div className="text-red-800 font-medium mb-1">True Out-of-Pocket Loss</div>
            <div className="text-4xl font-black text-red-600">-${trueOutOfPocket.toLocaleString()}</div>
            <div className="text-sm text-red-600/80 mt-2">
              That's just ${Math.round(trueOutOfPocket / 52)} per week to hold the property!
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
