"use client";

import { useState } from "react";
import { calculateStampDuty, State } from "@/lib/calculators";

export function StampDutySimulator() {
  const [price, setPrice] = useState(800000);
  const [state, setState] = useState<State>("NSW");
  const [isFHB, setIsFHB] = useState(false);
  const totalSavings = 100000;

  const duty = calculateStampDuty(price, state, isFHB);
  const remainingDeposit = totalSavings - duty;
  const usableDepositPercentage = (remainingDeposit / price) * 100;

  return (
    <div className="space-y-8">
      {/* Controls */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-slate-50 p-6 rounded-xl border border-slate-200">
        <div className="space-y-2">
          <label className="font-semibold text-slate-700 block">Purchase Price: ${price.toLocaleString()}</label>
          <input 
            type="range" 
            min="300000" 
            max="1500000" 
            step="50000" 
            value={price} 
            onChange={(e) => setPrice(Number(e.target.value))}
            className="w-full"
          />
        </div>
        
        <div className="space-y-4">
          <div className="space-y-2">
            <label className="font-semibold text-slate-700 block">State</label>
            <select 
              value={state}
              onChange={(e) => setState(e.target.value as State)}
              className="w-full p-2 border border-slate-300 rounded-lg bg-white"
            >
              <option value="NSW">New South Wales</option>
              <option value="VIC">Victoria</option>
              <option value="QLD">Queensland</option>
            </select>
          </div>
          
          <label className="flex items-center space-x-2 cursor-pointer">
            <input 
              type="checkbox" 
              checked={isFHB} 
              onChange={(e) => setIsFHB(e.target.checked)}
              className="rounded text-indigo-600 focus:ring-indigo-500 w-5 h-5"
            />
            <span className="font-medium text-slate-700">First Home Buyer Concession</span>
          </label>
        </div>
      </div>

      {/* Visualizer */}
      <div className="space-y-4">
        <h3 className="font-bold text-xl text-slate-800">Your $100k Savings Stack</h3>
        
        {/* Visual Stack Representation */}
        <div className="h-16 w-full rounded-xl overflow-hidden flex shadow-inner">
          {remainingDeposit > 0 ? (
            <>
              <div 
                className="bg-green-500 h-full flex items-center justify-center text-white font-bold text-sm transition-all duration-300"
                style={{ width: `${(remainingDeposit / totalSavings) * 100}%` }}
              >
                ${remainingDeposit.toLocaleString()} (Actual Deposit)
              </div>
              <div 
                className="bg-red-500 h-full flex items-center justify-center text-white font-bold text-sm transition-all duration-300"
                style={{ width: `${(duty / totalSavings) * 100}%` }}
              >
                ${duty.toLocaleString()} (Stamp Duty)
              </div>
            </>
          ) : (
            <div className="bg-red-600 h-full w-full flex items-center justify-center text-white font-bold text-sm transition-all duration-300">
              Savings Wiped Out! Need ${Math.abs(remainingDeposit).toLocaleString()} more just to pay duty.
            </div>
          )}
        </div>
        
        {remainingDeposit > 0 && (
          <div className="bg-slate-100 p-4 rounded-lg text-center border border-slate-200">
            <div className="text-slate-600 mb-1">Your usable deposit percentage for this property:</div>
            <div className={`text-3xl font-black ${usableDepositPercentage >= 20 ? 'text-green-600' : 'text-orange-500'}`}>
              {usableDepositPercentage.toFixed(1)}%
            </div>
            {usableDepositPercentage < 20 && (
              <div className="text-sm text-orange-600 mt-2 font-medium">
                Warning: Under 20% deposit triggers Lenders Mortgage Insurance (LMI)
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
