// This file is deprecated.
// All AI Logic has been moved to backend/server.js to protect the API Key.
// See services/api.js for the getFinancialInsights() call.
export const analyzeFinances = async () => {
  console.warn("Client-side AI analysis is deprecated. Use api.getFinancialInsights instead.");
  return null;
};
