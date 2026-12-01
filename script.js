/**
 * Enterprise Value Realization & ROI Calculator
 * Models annual hard-dollar savings, net ROI multiple, and payback period
 * for Executive QBR readouts.
 */

const accountMetrics = {
  accountName: "Acme Logistics Group",
  annualContractValue: 65000,       // Annual SaaS spend ($)
  activeTeams: 12,                  // Operational hubs or teams deployed
  hoursSavedPerTeamWeekly: 4.5,     // Verified workflow hours saved per week
  blendedHourlyRate: 55,            // Fully burdened operational labor rate ($)
  annualIncidentCostAvoided: 48000  // Direct error/downtime/compliance savings ($)
};

function calculateQbrRoi(metrics) {
  const weeksPerYear = 50;
  const totalHoursSaved = metrics.activeTeams * metrics.hoursSavedPerTeamWeekly * weeksPerYear;
  const laborSavings = totalHoursSaved * metrics.blendedHourlyRate;
  const totalGrossValue = laborSavings + metrics.annualIncidentCostAvoided;
  const netValue = totalGrossValue - metrics.annualContractValue;
  const roiMultiple = (totalGrossValue / metrics.annualContractValue).toFixed(2);
  const paybackMonths = ((metrics.annualContractValue / totalGrossValue) * 12).toFixed(1);

  return {
    account: metrics.accountName,
    totalHoursSaved: `${totalHoursSaved.toLocaleString()} hrs/yr`,
    laborSavings: `$${laborSavings.toLocaleString()}`,
    incidentSavings: `$${metrics.annualIncidentCostAvoided.toLocaleString()}`,
    totalGrossValue: `$${totalGrossValue.toLocaleString()}`,
    netValueCreated: `$${netValue.toLocaleString()}`,
    roiMultiple: `${roiMultiple}x`,
    paybackPeriod: `${paybackMonths} months`
  };
}

console.table(calculateQbrRoi(accountMetrics));