"use client";

import { useState } from "react";
import Link from "next/link";
import { calculateCashflow, PropertyDetails, UserFinancials } from "@/lib/calculators";

export default function SimulatorPage() {
  const [user, setUser] = useState<UserFinancials>({ salary: 120000 });
  const [property, setProperty] = useState<PropertyDetails>({
    price: 800000,
    deposit: 160000,
    state: 'NSW',
    isFirstHomeBuyer: false,
    rentPerWeek: 750,
    strataPerQuarter: 1200,
    councilRatesPerYear: 1800,
    waterRatesPerYear: 1000,
    maintenancePercentage: 0.01,
    managementFeePercentage: 0.07,
    vacancyRatePercentage: 0.04,
    interestRatePercentage: 0.06,
  });

  const cashflow = calculateCashflow(property, user);

  return (
    <main className="min-h-screen bg-slate-50 p-4 pb-20">
      <div className="max-w-6xl mx-auto space-y-8 mt-12">
        <div className="flex justify-between items-center">
          <div className="space-y-2">
            <Link href="/" className="text-indigo-600 hover:text-indigo-800 font-semibold mb-4 inline-block">
              &larr; Back to Dashboard
            </Link>
            <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">
              Live Property Simulator
            </h1>
          </div>
          <button className="px-4 py-2 bg-indigo-600 text-white rounded-lg font-bold hover:bg-indigo-700 transition-colors shadow-sm">
            Save Scenario (Premium)
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Controls */}
          <div className="lg:col-span-5 space-y-6">
            
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 space-y-6">
              <h2 className="text-xl font-bold text-slate-800 border-b border-slate-100 pb-2">Your Profile</h2>
              <div className="space-y-2">
                <label className="font-semibold text-slate-700 text-sm">Salary (PAYG): ${user.salary.toLocaleString()}</label>
                <input 
                  type="range" min="45000" max="300000" step="5000" 
                  value={user.salary} onChange={(e) => setUser({ ...user, salary: Number(e.target.value) })}
                  className="w-full"
                />
              </div>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 space-y-6">
              <h2 className="text-xl font-bold text-slate-800 border-b border-slate-100 pb-2">Property Details</h2>
              
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="font-medium text-slate-700 text-sm">Price</label>
                    <input 
                      type="number" value={property.price} 
                      onChange={(e) => setProperty({ ...property, price: Number(e.target.value) })}
                      className="w-full p-2 border border-slate-300 rounded bg-slate-50"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="font-medium text-slate-700 text-sm">Deposit</label>
                    <input 
                      type="number" value={property.deposit} 
                      onChange={(e) => setProperty({ ...property, deposit: Number(e.target.value) })}
                      className="w-full p-2 border border-slate-300 rounded bg-slate-50"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <div className="flex justify-between">
                    <label className="font-medium text-slate-700 text-sm">Rent/Week</label>
                    <span className="text-sm font-bold text-slate-700">${property.rentPerWeek}</span>
                  </div>
                  <input 
                    type="range" min="300" max="1500" step="10" 
                    value={property.rentPerWeek} onChange={(e) => setProperty({ ...property, rentPerWeek: Number(e.target.value) })}
                    className="w-full"
                  />
                </div>

                <div className="space-y-1">
                  <div className="flex justify-between">
                    <label className="font-medium text-slate-700 text-sm">Interest Rate</label>
                    <span className="text-sm font-bold text-slate-700">{(property.interestRatePercentage * 100).toFixed(2)}%</span>
                  </div>
                  <input 
                    type="range" min="0.02" max="0.10" step="0.001" 
                    value={property.interestRatePercentage} onChange={(e) => setProperty({ ...property, interestRatePercentage: Number(e.target.value) })}
                    className="w-full"
                  />
                </div>

                <div className="space-y-1">
                  <div className="flex justify-between">
                    <label className="font-medium text-slate-700 text-sm">Strata/Quarter</label>
                    <span className="text-sm font-bold text-slate-700">${property.strataPerQuarter}</span>
                  </div>
                  <input 
                    type="range" min="0" max="3000" step="50" 
                    value={property.strataPerQuarter} onChange={(e) => setProperty({ ...property, strataPerQuarter: Number(e.target.value) })}
                    className="w-full"
                  />
                </div>
              </div>
            </div>

          </div>

          {/* Results */}
          <div className="lg:col-span-7 space-y-6">
            
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
                <div className="text-slate-500 text-sm font-medium mb-1">Weekly Cashflow (Pre-Tax)</div>
                <div className={`text-3xl font-black ${cashflow.preTaxCashflowYearly >= 0 ? 'text-green-600' : 'text-red-500'}`}>
                  {cashflow.preTaxCashflowYearly >= 0 ? '+' : '-'}${Math.abs(cashflow.preTaxCashflowYearly / 52).toFixed(0)}
                </div>
              </div>
              <div className="bg-slate-900 p-6 rounded-2xl shadow-md border border-slate-800">
                <div className="text-slate-400 text-sm font-medium mb-1">Weekly Cashflow (Post-Tax)</div>
                <div className={`text-3xl font-black ${cashflow.weeklyPostTax >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                  {cashflow.weeklyPostTax >= 0 ? '+' : '-'}${Math.abs(cashflow.weeklyPostTax).toFixed(0)}
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 space-y-6">
              <h2 className="text-xl font-bold text-slate-800 border-b border-slate-100 pb-2">Yearly Breakdown</h2>
              
              <div className="space-y-4">
                <div className="flex justify-between items-center text-slate-700">
                  <span>Gross Rent Income</span>
                  <span className="font-semibold text-green-600">+${cashflow.grossRentYearly.toLocaleString()}</span>
                </div>
                
                <div className="pl-4 space-y-2 border-l-2 border-slate-100 text-sm text-slate-600">
                  <div className="flex justify-between">
                    <span>Vacancy Loss ({(property.vacancyRatePercentage * 100).toFixed(0)}%)</span>
                    <span className="text-red-500">-${cashflow.breakdown.vacancy.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Interest Payments</span>
                    <span className="text-red-500">-${cashflow.breakdown.interest.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Strata</span>
                    <span className="text-red-500">-${cashflow.breakdown.strata.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Council & Water</span>
                    <span className="text-red-500">-${(cashflow.breakdown.council + cashflow.breakdown.water).toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Maintenance & Mgt</span>
                    <span className="text-red-500">-${(cashflow.breakdown.maintenance + cashflow.breakdown.management).toLocaleString()}</span>
                  </div>
                </div>

                <div className="flex justify-between items-center text-slate-800 font-bold pt-4 border-t border-slate-100">
                  <span>Pre-Tax Cashflow</span>
                  <span className={cashflow.preTaxCashflowYearly >= 0 ? 'text-green-600' : 'text-red-600'}>
                    {cashflow.preTaxCashflowYearly >= 0 ? '+' : ''}${cashflow.preTaxCashflowYearly.toLocaleString()}
                  </span>
                </div>

                <div className="flex justify-between items-center text-slate-700 bg-blue-50 p-3 rounded-lg border border-blue-100">
                  <span className="font-medium text-blue-800">Negative Gearing Tax Refund</span>
                  <span className="font-bold text-blue-600">+${cashflow.taxRefund.toLocaleString()}</span>
                </div>

                <div className="flex justify-between items-center text-slate-900 font-black text-xl pt-4 border-t border-slate-200">
                  <span>True Yearly Cost/Profit</span>
                  <span className={cashflow.postTaxCashflowYearly >= 0 ? 'text-green-600' : 'text-slate-900'}>
                    {cashflow.postTaxCashflowYearly >= 0 ? '+' : ''}${cashflow.postTaxCashflowYearly.toLocaleString()}
                  </span>
                </div>

              </div>
            </div>

          </div>
        </div>
      </div>
    </main>
  );
}
