import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-slate-50 p-4">
      <div className="max-w-3xl w-full text-center space-y-8">
        <h1 className="text-5xl font-extrabold text-slate-900 tracking-tight">
          AU Property Pathfinder
        </h1>
        <p className="text-xl text-slate-600">
          Learn by Challenge. Gamified property investing scenarios with real 2026 rules.
        </p>
        
        <div className="bg-white p-8 rounded-2xl shadow-xl border border-slate-100 max-w-xl mx-auto space-y-6">
          <h2 className="text-2xl font-bold text-slate-800">The Cost of Ignorance</h2>
          <p className="text-slate-600 text-left">
            Did you know a $800,000 property in NSW could cost you over <span className="font-bold text-red-500">$31,000</span> in stamp duty? Or that negative gearing could save you thousands in tax if structured correctly?
          </p>
          
          <div className="pt-4 flex flex-col space-y-3">
            <Link 
              href="/learn/module-1" 
              className="w-full py-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-bold text-lg transition-all"
            >
              Start Module 1: The Entry Ticket
            </Link>
            <Link 
              href="/simulator" 
              className="w-full py-4 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl font-bold text-lg transition-all"
            >
              Jump to Live Simulator
            </Link>
          </div>
        </div>

        <div className="text-sm text-slate-400 mt-8">
          Educational purposes only. Not financial advice. Assumes 2026 tax rates.
        </div>
      </div>
    </main>
  );
}
