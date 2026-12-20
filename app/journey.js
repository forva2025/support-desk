export const steps=[["open",1050],["claim",1050],["reply",1050]]
export const verify=s=>s.cases.messages.length===1&&s.reporting.facts[0]?.status==="met"
