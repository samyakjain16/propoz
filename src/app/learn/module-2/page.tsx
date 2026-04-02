import Link from "next/link";
import { NegativeGearingSimulator } from "@/components/simulator/NegativeGearingSimulator";

export default function Module2Page() {
  return (
    <main className="min-h-screen bg-slate-50 p-4 pb-20">
      <div className="max-w-4xl mx-auto space-y-8 mt-12">
        <div className="space-y-4">
          <Link href="/learn/module-1" className="text-indigo-600 hover:text-indigo-800 font-semibold mb-4 inline-block">
            &larr; Back to Module 1
          </Link>
          <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight">
            Module 2: The Tax Shield
          </h1>
          <p className="text-xl text-slate-600">
            Negative gearing sounds scary ("I'm losing money!"), but the ATO subsidizes your loss. By claiming property losses against your salary, your actual out-of-pocket cost is much lower.
          </p>
        </div>

        <div className="bg-white p-8 rounded-2xl shadow-xl border border-slate-100">
          <h2 className="text-2xl font-bold text-slate-800 mb-6">Interactive Challenge</h2>
          <p className="text-slate-600 mb-8">
            Your property makes a $15,000 paper loss this year (Interest + Strata > Rent). Adjust your salary below to see how your tax bracket changes your "refund", reducing your actual out-of-pocket loss.
          </p>

          <NegativeGearingSimulator />
        </div>

        <div className="flex justify-between items-center pt-8 border-t border-slate-200">
          <div className="text-slate-500">More modules unlock with Premium!</div>
          <button disabled className="px-6 py-3 bg-slate-200 text-slate-400 rounded-xl font-bold cursor-not-allowed">
            Premium Required &rarr;
          </button>
        </div>
      </div>
    </main>
  );
}
