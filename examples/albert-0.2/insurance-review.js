function insuranceReview() {
  const independent=tripBlindChecks();
  const litigation=litigationChecks();
  if (independent.some(t=>!t.pass) || litigation.checks.some(t=>!t.pass)) throw Error("Insurance checks failed");
  const {checks,graph,flags}=tripChecks();
  const finance=financeChecks();
  const {register,...example}=finance.example;
  const operations=operationChecks();
  const cross=insuranceCrossChecks();
  return {remittance:cashChecks(),retainers:fundsChecks(),operations:{...operations,cross},insurance:{relationships:insuranceTerms,checks,flags,independent},
    "insurance-graph":graph,litigation,finance:{...finance,example}};
}