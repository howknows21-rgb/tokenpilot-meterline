# Metrics

## North Star
**Qualified optimization reports generated per month**: completed reports from workloads with at least $1,000/month estimated spend or at least $100/month estimated savings. This is closer to Meterline's commercial intent than daily active users. The product is naturally episodic: an engineer may use it when spend changes, a model launches or a contract is renewed, not every day.

## Input metrics
1. Workload-start-to-report completion rate: measures whether visitors understand the form and receive value.
2. High-spend report share: measures whether distribution reaches the target segment.
3. Report-to-qualified-call conversion: measures whether the lead handoff is useful rather than merely collecting emails.

## Instrument first
Track anonymous session ID, referral source, form start, line count, AI intake attempted/succeeded/failed, inferred field edits, report generated, current spend band, savings band, report share click, email submit, call CTA click and lead qualification outcome. Avoid storing raw prompts or sensitive customer data in analytics. Add consent and retention policies before collecting identifiable analytics.

## Direction-change threshold
If fewer than 10% of workload starts produce completed reports after 200 starts, prioritize simplifying token assumptions and intake UX before adding features. If more than 70% of reports show under $50/month savings, revisit acquisition targeting and model-tier recommendations rather than exaggerating savings. If users distrust recommendations despite good completion, prioritize transparent benchmark evidence and evaluation guidance.
