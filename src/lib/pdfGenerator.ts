import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import {
  PropertyDetails,
  UserFinancials,
  calculateCashflow,
  calculateStampDuty,
  calculateLMI
} from '@/lib/calculators';

export function generateScenarioPDF(
  property: PropertyDetails,
  user: UserFinancials,
  scenarioName: string = "Property Investment Scenario"
) {
  const cashflow = calculateCashflow(property, user);
  const stampDuty = calculateStampDuty(property.price, property.state, property.isFirstHomeBuyer);
  const lmi = calculateLMI(property.price, property.deposit);
  const totalRequired = property.deposit + stampDuty + lmi;
  const doc = new jsPDF();

  // Header
  doc.setFontSize(22);
  doc.setTextColor(30, 58, 138); // Indigo-900
  doc.text("AU Property Pathfinder", 14, 20);
  
  doc.setFontSize(16);
  doc.setTextColor(71, 85, 105); // Slate-600
  doc.text(scenarioName, 14, 30);

  doc.setFontSize(10);
  doc.setTextColor(148, 163, 184); // Slate-400
  doc.text(`Generated on: ${new Date().toLocaleDateString('en-AU')}`, 14, 36);

  // Disclaimer
  doc.setFontSize(8);
  doc.setTextColor(220, 38, 38); // Red-600
  const disclaimer = "DISCLAIMER: This report is for educational purposes only and does not constitute financial advice. All calculations are estimates based on simplified 2026 rules. Please consult a licensed professional before making any financial decisions.";
  const splitDisclaimer = doc.splitTextToSize(disclaimer, 180);
  doc.text(splitDisclaimer, 14, 45);

  // Property Details Table
  autoTable(doc, {
    startY: 60,
    head: [['Property & Loan Details', 'Value']],
    body: [
      ['Purchase Price', `$${property.price.toLocaleString()}`],
      ['State', property.state],
      ['Deposit', `$${property.deposit.toLocaleString()} (${((property.deposit/property.price)*100).toFixed(1)}%)`],
      ['Interest Rate', `${property.interestRatePercentage}%`],
      ['Weekly Rent', `$${property.rentPerWeek}`],
    ],
    theme: 'grid',
    headStyles: { fillColor: [79, 70, 229] }, // Indigo-600
  });

  // Upfront Costs Table
  const finalY1 = (doc as any).lastAutoTable.finalY || 60;
  autoTable(doc, {
    startY: finalY1 + 10,
    head: [['Upfront Costs (Estimates)', 'Amount']],
    body: [
      ['Stamp Duty', `$${Math.round(stampDuty).toLocaleString()}`],
      ['LMI (if applicable)', `$${Math.round(lmi).toLocaleString()}`],
      ['Total Upfront Required', `$${Math.round(totalRequired).toLocaleString()}`],
    ],
    theme: 'grid',
    headStyles: { fillColor: [79, 70, 229] },
  });

  // Yearly Cashflow Table
  const finalY2 = (doc as any).lastAutoTable.finalY || 100;
  autoTable(doc, {
    startY: finalY2 + 10,
    head: [['Yearly Cashflow Breakdown', 'Amount']],
    body: [
      ['Gross Rental Income', `$${Math.round(cashflow.grossRentYearly).toLocaleString()}`],
      ['Interest Repayments', `-$${Math.round(cashflow.breakdown.interest).toLocaleString()}`],
      ['Other Expenses (Strata, Council, etc.)', `-$${Math.round(cashflow.breakdown.strata + cashflow.breakdown.council + cashflow.breakdown.water + cashflow.breakdown.maintenance + cashflow.breakdown.management).toLocaleString()}`],
      ['Pre-Tax Cashflow', `$${Math.round(cashflow.preTaxCashflowYearly).toLocaleString()}`],
      ['Estimated Tax Refund (Negative Gearing)', `$${Math.round(cashflow.taxRefund).toLocaleString()}`],
      ['Post-Tax Cashflow (True Out-of-Pocket)', `$${Math.round(cashflow.postTaxCashflowYearly).toLocaleString()}`],
    ],
    theme: 'grid',
    headStyles: { fillColor: [15, 118, 110] }, // Indigo-700
    foot: [['Weekly Post-Tax Impact', `$${Math.round(cashflow.weeklyPostTax).toLocaleString()} / week`]],
    footStyles: { fillColor: [241, 245, 249], textColor: [15, 23, 42], fontStyle: 'bold' }
  });

  // Save the PDF
  doc.save(`Property-Scenario-${new Date().toISOString().slice(0,10)}.pdf`);
}
