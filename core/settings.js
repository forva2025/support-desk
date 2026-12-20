export const portDefault=4120
export const project={
  "id": "support_desk",
  "race": 0,
  "collection": "tickets",
  "base": 0,
  "denial": [
    "cases",
    "reply",
    {
      "id": "1",
      "visibility": "public",
      "body": "no",
      "sent": "2027-01-11T10:00Z"
    }
  ],
  "services": [
    "cases",
    "deadlines",
    "reporting"
  ],
  "delay": 500
}
export const edges={
  "cases": [
    "deadlines.start",
    "deadlines.stop"
  ],
  "deadlines": [
    "reporting.update",
    "reporting.replace"
  ],
  "reporting": []
}
export const workspace=process.env.LAB_WORKSPACE||'demo'
if(!/^[a-z][a-z0-9_]{0,30}$/.test(workspace))throw Error('Invalid workspace')
