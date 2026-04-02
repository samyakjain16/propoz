import Link from "next/link";
import { StampDutySimulator } from "@/components/simulator/StampDutySimulator";

export default function Module1Page() {
  return (
    <main className="min-h-screen bg-slate-50 p-4 pb-20">
      <div className="max-w-4xl mx-auto space-y-8 mt-12">
        <div className="space-y-4">
          <Link href="/" className="text-indigo-600 hover:text-indigo-800 font-semibold mb-4 inline-block">
            &larr; Back to Dashboard
          </Link>
          <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight">
            Module 1: The Entry Ticket
          </h1>
          <p className="text-xl text-slate-600">
            Before you can collect rent, you have to buy the ticket. Stamp duty is the biggest hidden cost in property investing. Let's see how much it eats into your deposit.
          </p>
        </div>

        <div className="bg-white p-8 rounded-2xl shadow-xl border border-slate-100">
          <h2 className="text-2xl font-bold text-slate-800 mb-6">Interactive Challenge</h2>
          <p className="text-slate-600 mb-8">
            You have saved $100,000 for a deposit. Play with the slider below to set a property purchase price. Watch how your actual usable deposit shrinks as stamp duty is deducted.
          </p>

          <StampDutySimulator />
        </div>

        <div className="flex justify-between items-center pt-8 border-t border-slate-200">
          <div className="text-slate-500">Pass the challenge above to unlock Module 2</div>
          <button disabled className="px-6 py-3 bg-slate-200 text-slate-400 rounded-xl font-bold cursor-not-allowed">
            Next Module &rarr;
          </button>
        </div>
      </div>
    </main>
  );
}
