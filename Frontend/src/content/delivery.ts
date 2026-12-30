import { GLOBAL_MARKETS } from "./site";

// Example workflows and evaluation criteria, not client performance claims.
export const pilots: Record<string, [string, string, string]> = {
  healthcare: [
    "Appointment intake",
    "Let a patient pick a slot, collect the required intake fields and route incomplete records to reception. Test a reschedule against the same patient record.",
    "Time from check-in to a complete intake record",
  ],
  fintech: [
    "Payment reconciliation",
    "Match a settlement file to transactions by reference and amount. Send unmatched entries to a reviewer and retain the reason for each correction.",
    "Unmatched payments at the end of each day",
  ],
  education: [
    "Course enrolment",
    "Connect an application to the student record, confirm the selected course and grant access. Check that a transfer updates both class lists.",
    "Approved students still waiting for course access",
  ],
  ecommerce: [
    "Checkout recovery",
    "Reserve stock at checkout and confirm the order on payment. Replay a delayed payment notification to check that it cannot create a second shipment.",
    "Paid orders missing a fulfilment record",
  ],
  retail: [
    "Store replenishment",
    "Combine till sales with stock counts for one branch. Flag items below their reorder point and let the manager request a transfer from a nearby store.",
    "Hours that popular items stay out of stock",
  ],
  logistics: [
    "Delivery exceptions",
    "Track dispatch, failed attempts and proof of delivery on one route. Give dispatchers a queue for missed stops and notify customers when a new slot is confirmed.",
    "Time from a failed attempt to a confirmed next step",
  ],
  "real-estate": [
    "Site visit booking",
    "Match buyer enquiries to available units, assign an agent and schedule a visit. If a unit is reserved, flag upcoming visits for follow-up.",
    "Enquiries that reach a confirmed site visit",
  ],
  manufacturing: [
    "Production planning",
    "Check material availability against a work order before releasing it to the floor. Route shortages to procurement and update the shift plan when parts arrive.",
    "Work orders delayed by missing materials",
  ],
  saas: [
    "Workspace onboarding",
    "Create a workspace, invite a colleague and assign permissions. Check that switching plans changes feature access without exposing another workspace’s data.",
    "Time until a second team member becomes active",
  ],
  hospitality: [
    "Room availability",
    "Connect direct bookings to the front desk calendar. Test a cancellation and a room change to see whether availability updates across booking channels.",
    "Reservations requiring a manual calendar correction",
  ],
  entertainment: [
    "Event admission",
    "Issue a ticket after payment and validate it at the gate. Test a duplicate scan and a refunded ticket before opening sales to a larger audience.",
    "Check-in delays and disputed scans per event",
  ],
  "professional-services": [
    "Client onboarding",
    "Turn a signed proposal into a project with owners, milestones and a client document checklist. Flag missing approvals before billable work begins.",
    "Days from proposal acceptance to kickoff",
  ],
};

export const handoffs = {
  IN: "Bring the operations lead and a branch manager to an IST planning call. Map one approval from the current spreadsheet into an ERP prototype, then review it with the people who enter the data.",
  US: "Share a backlog in the US afternoon. The Indore team can prepare a test build and a short recording for your next morning. Agree on a separate review slot for Pacific or Eastern time.",
  GB: "Use the UK morning for a joint review before presenting work to your client. Agree on agency branding, preview access and who signs off a release under your name.",
  AU: "Use the Australian afternoon to review a mobile build on real devices. Share crash reports and reproduction steps so the Indore team can investigate before the next Australian morning.",
  CA: "Start with a clickable prototype and a small release plan. Collect feedback from teams across Canadian time zones in one decision log and nominate an owner for the next build.",
  AE: "Review a sales enquiry with both marketing and operations during shared business hours. Trace it from the campaign to a CRM owner and agree on English and Arabic interface needs before design.",
};

export const marketPath = (code: string) =>
  "/partnerships/" + code.toLowerCase();

export function marketLanguages(base: string) {
  return {
    ...Object.fromEntries(
      GLOBAL_MARKETS.map(({ code }) => ["en-" + code, base + marketPath(code)]),
    ),
    "x-default": base + "/partnerships",
  };
}
