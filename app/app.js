import cases from './cases.js'
import deadlines from './deadlines.js'
import reporting from './reporting.js'
export default {title:"Support desk",services:{cases,deadlines,reporting},tools:[["cases","resolveCase","Resolve ticket",{"id":"1","resolution":"Confirmed by customer"}],
  [
    "deadlines",
    "holiday",
    "Exclude business date",
    {
      "day": "2027-01-11",
      "reason": "Office closed"
    }
  ],
  [
    "deadlines",
    "policy",
    "Set response targets",
    {
      "priority": "30",
      "standard": "240"
    }
  ],
  [
    "deadlines",
    "rebuild",
    "Rebuild reporting facts",
    {}
  ]
],forms:[
  [
    "cases",
    "open",
    "Open ticket",
    {
      "subject": "Missing parcel",
      "tier": [
        "priority",
        "standard"
      ],
      "opened": "2027-01-08T16:45Z"
    }
  ],
  [
    "cases",
    "claim",
    "Claim ticket",
    {
      "id": "1",
      "agent": "Morgan",
      "version": "1"
    }
  ],
  [
    "cases",
    "reply",
    "Record message",
    {
      "id": "1",
      "visibility": [
        "public",
        "internal"
      ],
      "body": "Looking into it",
      "sent": "2027-01-11T09:10Z"
    }
  ],
  [
    "deadlines",
    "audit",
    "Simulate deadline check",
    {
      "at": "2027-01-11T09:30Z"
    }
  ]
]}
