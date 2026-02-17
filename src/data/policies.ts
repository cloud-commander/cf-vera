export interface Policy {
  id: string;
  title: string;
  content: string;
  category: "HR" | "Finance" | "Operations";
}

export const POLICIES: Record<string, Policy> = {
  "hybrid-working": {
    id: "hybrid-working",
    title: "Hybrid Working & Flexibility",
    category: "HR",
    content: `# 📄 Vera Financial Group: Hybrid Working & Flexibility Policy

**Document ID:** VERA-HR-003  
**Version:** 2026.1.0  
**Last Updated:** February 11, 2026  
**Policy Owner:** People & Culture Team  
**Classification:** Internal Use Only  
**Language:** British English (UK Standards)

---

## 1. Vision: A Modern Approach to Professional Life

At Vera Financial Group ("Vera"), we believe that the highest levels of productivity, creativity, and commitment are achieved when people are empowered to choose the environment that best suits their specific tasks. We have moved decisively away from legacy "9-to-5" office-bound culture toward a model of **Radical Trust and High Accountability**.

This Hybrid Working Policy defines how we use our physical and digital offices to deliver exceptional value to our clients while supporting the autonomy of our team. We view flexibility as a competitive advantage.

---

## 2. The Vera Hybrid Model (The 3:2 Framework)

### 2.1 The Core Ratio

Vera operates a **3:2 Hybrid Model** as the default requirement for all permanent staff.

- **3 Days per Week: Office-Based.** This time is prioritised for high-collaboration activities, team stand-ups, mentorship sessions, client meetings, and cross-functional workshops.
- **2 Days per Week: Remote-Based.** This time is prioritised for "Deep Work," complex analysis, coding, report writing, and strategic thinking.

### 2.2 Team "Anchor Days" & Synchronisation

To avoid a "Ghost Office" scenario where staff are present but their colleagues are not, teams are required to:

- Agree on **two Anchor Days** per week where the entire team is physically present in the office.
- The third office day is at the individual's discretion, providing flexibility for personal schedules.
- Managers are responsible for ensuring that Anchor Days are used for meaningful interaction, not just "sitting behind a screen."

---

## 3. Working Hours & Availability Standards

### 3.1 Core Hours (10:00 – 16:00)

To facilitate seamless collaboration across our distributed workforce and varied time zones, Vera observes **Core Hours**.

- All staff must be reachable via Vera-approved channels (Teams, Slack, Email) during this window.
- You may flex your start and end times around these hours (e.g., 08:00–16:00 or 10:00–18:00) to accommodate school runs, gym sessions, or personal commitments.

### 3.2 "No-Meeting" Wednesday Afternoons (The Deep Work Block)

Vera is committed to protecting "Thinking Time." From **13:00 onwards every Wednesday**, internal meetings are strictly prohibited.

- This block is dedicated to uninterrupted deep work.
- No Slack huddles, no Team calls, no "quick catch-ups."
- Protect this time for your most complex projects.

### 3.3 Flexi-Friday (Early Weekend Release)

On the first Friday of every month, we operate a "Results over Hours" policy. If your weekly objectives are complete and there are no urgent client or peer deliverables, the firm facilitates a finish at **14:00**.

---

## 4. Working from Abroad ("Workation" Policy)

We recognise that our international team values global mobility. Employees with over 12 months of service may apply to work from a location outside of their primary country of employment for up to **10 working days per year**.

**The Workation Rules:**

1.  **Timezone Continuity:** You must remain available during UK Core Hours (GMT/BST).
2.  **Infrastructure Security:** You must have a dedicated, private workspace.
3.  **The ZTNA Requirement:** You must connect exclusively via the **Cloudflare WARP client**. Use of unmanaged VPNs or public Wi-Fi without ZTNA is a disciplinary offence.
4.  **Tax Residency:** You are responsible for ensuring your stay does not trigger local tax liabilities.

---

## 5. Technology, Security & The "Cloudflare Edge"

Our hybrid model is powered by Cloudflare's Global ZTNA infrastructure. This ensures that security is invisible and high-performing.

### 5.1 The WARP Mandate (Device Posture)

The Cloudflare WARP client is the gateway to the Vera network.

- **Always-On:** WARP must be active on all Vera-issued laptops and mobile devices.
- **Security Gates:** Access to applications (e.g., Salesforce, GitHub, The People Portal) is automatically revoked if your device posture fails.
- **Failed Posture Examples:** Outdated OS, disabled Firewall, or unencrypted storage.

### 5.2 The "Digital First" Meeting Standard

To ensure parity of experience for all staff:

- If even **one** person is joining a meeting remotely, the entire meeting is "Digital First."
- In-office participants should join from their individual devices/headsets. This ensures everyone's audio is clear and everyone is visible on screen, preventing the "meeting room isolation" effect.

---

## 6. Wellbeing & The Home Workspace

### 6.1 The "Right to Disconnect"

Hybrid working can blur the lines between home and work. Vera encourages a healthy boundary:

- No expectation to respond to communications outside of your chosen working hours.
- Managers should lead by example and avoid sending non-urgent messages in the evening or at weekends.

### 6.2 Workspace Support & Subsidy

- **£350 Home Office Subsidy** for ergonomic furniture.
- **£25/month** connectivity allowance toward broadband and utility costs.

---

## 7. Performance & High Accountability

At Vera, we measure "Outcomes over Attendance."

- Performance is tracked through **Objectives and Key Results (OKRs)**.
- If an employee consistently fails to meet objectives or is unavailable during Core Hours, their hybrid working arrangement may be reviewed.

---

## 8. Appendix A: Hybrid Working Matrix

| Feature            | Standard           | Notes                          |
| :----------------- | :----------------- | :----------------------------- |
| Office Requirement | 3 Days / Week      | Includes 2 Team Anchor Days    |
| Remote Allowance   | 2 Days / Week      | Focus on deep work             |
| Core Hours         | 10:00 - 16:00      | Mandatory availability         |
| Focus Block        | Wed Afternoons     | No internal meetings           |
| Flexi-Friday       | 1st Friday / Month | 14:00 finish                   |
| Workation          | 10 Days / Year     | MD approval required           |
| Connectivity Pay   | £25 / Month        | Contribution to home utilities |
| Security           | ZTNA (WARP)        | Non-negotiable requirement     |

---

## 9. Appendix B: Frequently Asked Questions (FAQ)

**Q: Can I work 5 days from home?**  
A: No, our culture is built on the belief that in-person collaboration matters. 3:2 is our default model.

**Q: What if my internet fails?**  
A: Travel to the office or a managed co-working space.

**Q: Does "Workation" count as holiday?**  
A: No, it is a normal working period from a different location.

---

## 10. Appendix C: Detailed 'Office Mandatory' Roles

Certain roles require 5-day office attendance due to regulatory or technical constraints:

- **Treasury Operations:** High-security trade execution and physical key management.
- **On-site Engineering:** Hardware and hub maintenance in our data suites.
- **Executive Support:** Dedicated office support for the CEO/CFO and high-capacity client hosting.
- **Reception & Facilities:** Physical hub management and front-of-house security.

---

## 11. Appendix D: Guidelines for Managing Hybrid Teams

1.  **Set Clear Expectations:** Document Anchor Days on the team calendar.
2.  **Focus on Output:** Use OKRs to measure progress rather than active status indicators.
3.  **Host Weekly Stand-ups:** Facilitate a team-wide sync every Monday morning (Digital First).
4.  **Prioritise Mental Health:** Monitor for signs of isolation or burnout in remote workers.
5.  **Utilise ZTNA Reports:** Review security posture trends via the Cloudflare dashboard.
6.  **Avoid Proximity Bias:** Ensure remote workers are given equal opportunities for high-profile projects.

---

## 12. Appendix E: International 'Workation' Approved Destinations

The following regions have pre-vetted compliance and security clearance:

- **European Union:** All member states (e.g., France, Germany, Spain, Italy).
- **North America:** USA and Canada.
- **Oceania:** Australia and New Zealand.
- **Asia-Pacific:** Singapore, Japan, and South Korea.
  _Note: Travel to 'High Risk' jurisdictions listed by Vera Security is strictly prohibited._

---

## 13. Appendix F: Connectivity & Utility Methodology

The £25 monthly allowance is calculated based on:

- **Broadband Contribution:** Average UK high-speed fibre cost (£15/mo portion).
- **Utility Contribution:** Estimated increase in heating/lighting for 8 days/month (£10/mo portion).
  _Re-indexed annually against April CPI data._

---

## 14. Detailed Digital Collaboration Suite

| Tool            | Purpose                             | Status     |
| :-------------- | :---------------------------------- | :--------- |
| Microsoft Teams | Video Conferencing & Real-time Chat | Primary    |
| GitHub          | Code Repository & Documentation     | Mandatory  |
| Vera Portal     | HR, Expenses, and ZTNA Status       | Mandatory  |
| Slack           | Casual Team Discovery & Huddles     | Optional   |
| Miro            | Collaborative Whiteboarding         | Encouraged |

---

## 15. The 'Digital First' Hardware Standard

Vera provides the following kit to all hybrid staff:

- **Jabra Evolve2 Headset:** Noise-cancelling for clear audio.
- **Logitech C922 Webcam:** 1080p video for remote parity.
- **Dell 27" 4K Monitor:** Second screen for dual-monitor productivity.
- **Vera Security Token:** Physical YubiKey for hardware-backed ZTNA authentication.

---

## 16. Manager's Checklist for Remote 1-on-1s

1.  **Video Protocol:** Both parties should have cameras ON.
2.  **Objective Review:** Check in on OKR progress and any blockers.
3.  **Wellbeing Check:** Ask about home setup and work-life balance.
4.  **Personal Development:** Dedicate time to career growth conversations.
5.  **In-person Sync:** Confirm the dates for the next in-office Anchor Day.

---

## 17. FAQs for Specific Family Situations

**Q: Can I look after my children while working from home?**  
A: Working from home is not a substitute for childcare. We expect you to have dedicated arrangements in place during Core Hours, though we offer flexibility around the edges of the day.

**Q: I have caring responsibilities for an elderly parent; how can Vera help?**  
A: please refer to VERA-HR-001 (Leave & Absence) regarding "Carer's Emergency Leave" and discuss a potentially more flexible individual schedule with HR.

---

## 18. Appendix G: Workspace Ergonomic Standards

| Equipment       | Standard             | Key Requirements                                           |
| :-------------- | :------------------- | :--------------------------------------------------------- |
| **Chair**       | EN 1335 / BIFMA G1   | Adjustable lumbar support, seat depth, and armrest height. |
| **Desk**        | Minimum 120cm Width  | Large enough for dual monitors; sit-stand encouraged.      |
| **Monitor Arm** | VESA Compatible      | Must allow the top edge to be at eye level.                |
| **Keyboard**    | Low-profile or Split | Designed to maintain a neutral wrist position.             |
| **Lighting**    | Minimum 500 Lux      | Indirect lighting to reduce screen glare.                  |
| **Footrest**    | Adjustable           | For those whose feet do not reach the floor comfortably.   |

---

## 19. Mandatory DSE Assessments

All employees must complete a Display Screen Equipment (DSE) assessment every 12 months.

- **Software:** "Vera-Ergo" portal module.
- **Follow-up:** High-risk scores trigger an Occupational Health referral.
- **Funding:** Any corrective equipment identified (e.g., vertical mouse) is fully funded by Vera.

---

## 20. Version Control & Ownership

| Version  | Date        | Change Summary                      | Author     |
| :------- | :---------- | :---------------------------------- | :--------- |
| 2024.1.0 | 05-Jan-2024 | Initial policy launch.              | Sarah Chen |
| 2025.1.0 | 12-Feb-2025 | Aura Pay integration.               | Sarah Chen |
| 2026.1.0 | 11-Feb-2026 | Full rebrand to Vera; ZTNA mandate. | Emma Walsh |

**Policy Owner:** People & Culture (Policy Unit)  
**Security Lead:** Marcus Thorne, CISO

---

## 21. Closing Statement

Vera Financial Group remains committed to being an employer of choice in the digital age. We believe that by providing the best tools, the most secure network, and the highest degree of flexibility, we enable our people to do their best work.

---

**End of Document VERA-HR-003**
`,
  },
  "benefits-mobility": {
    id: "benefits-mobility",
    title: "Benefits & Mobility",
    category: "HR",
    content: `# 📄 Vera Financial Group: Benefits & Mobility Policy

**Document ID:** VERA-HR-004  
**Version:** 2026.1.0  
**Last Updated:** February 11, 2026  
**Policy Owner:** Rewards & Benefits Manager  
**Classification:** Internal Use Only  
**Language:** British English (UK Standards)

---

## 1. Introduction & Strategic Vision

Vera Financial Group ("Vera") recognises that the physical, mental, and financial wellbeing of our employees is the bedrock of our collective success. As a premier wealth management and financial technology firm, our benefits package is designed to be comprehensive, inclusive, and forward-looking.

This policy details the extensive suite of benefits available to Vera staff, ranging from top-tier private medical insurance to our industry-leading sustainable mobility schemes. We believe in remunerating our team with rewards that enhance their quality of life both inside and outside the workplace.

---

## 2. Health & Wellbeing Provisions

### 2.1 Private Medical Insurance (PMI)

Vera provides comprehensive PMI through our partner, **Bupa**. Enrollment is automatic upon completion of your 3-month probation period.

- **Vera Core Cover (Analysts/Associates):** Includes full outpatient and inpatient care, mental health support, and diagnostic testing at any UK-based Bupa facility.
- **Vera Executive Cover (VP and Above):** Extends cover to include dental and optical insurance (£500 annual dental cap, £250 optical allowance).
- **Family Extension:** Employees can add dependants (spouses, partners, and children up to age 24) to their plan at Vera's high-volume group discount rate via monthly salary sacrifice.
- **Virtual GP:** All staff have 24/7 access to the Bupa Digital GP app for video consultations.

### 2.2 Mental Health Flourishing Programme

Vera takes a proactive approach to mental health, moving beyond simple reactive support.

- **Employee Assistance Programme (EAP):** A 24/7 confidential helpline operated by Workplace Options for counselling, legal advice, and financial guidance.
- **Mental Health First Aiders (MHFAs):** We maintain a network of over 15 MHFAs across our London and Edinburgh offices, trained to provide peer-level support and crisis guidance.
- **Meditation Subscription:** Vera fully reimburses the costs of **Headspace** or **Calm** premium subscriptions to support daily mindfulness and focus.
- **Therapy Access:** For those requiring specialised support, Vera provides up to 10 sessions of private therapy per year via our PMI partner, with no referral required for mental health concerns.

### 2.3 Annual Health & Wellness Assessments

Staff over 40 (or those with specific medical concerns) are eligible for a **Premier Health Assessment** at any Nuffield Health centre every 24 months. Vera covers 100% of the cost. The assessment includes:

- Comprehensive cardiovascular screening.
- Blood biochemistry analysis (35+ metrics).
- Posture and musculoskeletal review.
- Stress and lifestyle coaching session.

---

## 3. Sustainable Mobility & Transportation

In line with our Net Zero goals, Vera's mobility policy is designed to transition our fleet and commuters away from fossil fuels.

### 3.1 Company Car Strategy (Electric Only)

Traditional Petrol or Diesel company cars are no longer part of our catalogue.

- **The Vera EV Salary Sacrifice Scheme:** Open to all permanent staff after 12 months of service.
- **The Zenith Partnership:** We lease brand-new Electric Vehicles (EVs) through our partner, Zenith. The monthly cost is deducted from your gross salary before tax and NI, resulting in savings of 30-40%.
- **Selection:** Choose from a wide range including Tesla (Model 3/Y), Polestar 2/4, Audi e-tron, BMW i4, and Hyundai IONIQ 5/6.
- **Smart Charger Subsidy:** Vera will contribute up to **£500** toward the installation of an Ohme or Rolec smart charging point at your primary residence.
- **Office Charging:** Charging points are provided free of charge for employees at our London and Edinburgh office hubs.

### 3.2 Grade-Specific Mobility Allowances

For employees who choose not to take a lease vehicle, Vera provides a monthly mobility allowance to support varied transportation needs:

- **Analyst / Associate:** £325 per month.
- **VP / Director:** £650 per month.
- **Managing Director:** £1,000 per month.
  _Note: This is paid via payroll and is subject to standard PAYE taxation._

### 3.3 Cycle to Work Scheme

Vera participates in the national Cycle to Work scheme, allowing you to purchase a bicycle and safety gear tax-free.

- **Loan Cap:** Up to **£3,000** (reflecting the higher cost of premium electric bikes).
- **The Process:** Apply via the Vera Benefits Portal; receive a voucher to spend at registered retailers.
- **Facilities:** Our offices feature secure underground bike parking, lockers, and individual shower suites with towel service.

---

## 4. Financial Security & Future Planning

### 4.1 Pension Matching (The 10% Commitment)

Vera is committed to your long-term financial health.

- **Vera Contribution:** We match your pension contribution up to **10%** of your base salary.
- **Salary Exchange:** All contributions are made via "Salary Exchange" (Salary Sacrifice).
- **The Aviva Portal:** Manage your funds, choose ESG-specialist portfolios, and track your retirement goal.

### 4.2 Life Assurance & Bereavement Support

In the event of your death while employed by Vera, your nominated beneficiaries will receive a tax-free lump sum equivalent to **4x your basic salary**.

- Beneficiaries must be updated annually on the People Portal.

### 4.3 Group Income Protection (GIP)

Should you be unable to work for more than 26 weeks due to long-term illness or injury, our GIP plan provides **60% of your basic salary** for up to 5 years.

---

## 5. Lifestyle, Perks & Community

### 5.1 Gym & Fitness Subsidy

Vera provides a direct fitness subsidy of **£45 per month**. This can be used for gym memberships, yoga studios, spin classes, or local sports club subscriptions.

### 5.2 Charitable Giving & Matched Funding

Vera supports your charitable interests through our "Vera Gives" programme:

- **Payroll Giving (GAYE):** Donate to any UK charity directly from your pre-tax salary.
- **Matched Giving:** Vera will match employee fundraising efforts (marathons, bake sales, etc.) up to **£500 per person per year**.
- **Volunteering Days:** Every employee is entitled to **2 paid Volunteer Days** per year for a charity of their choice.

### 5.3 Concierge & Lifestyle Services

Available to VP level and above, Vera provides a corporate concierge service to assist with travel bookings and event tickets.

---

## 6. Benefit Windows & Eligibility Matrix

| Benefit        | Eligibility          | Window               |
| :------------- | :------------------- | :------------------- |
| PMI (Bupa)     | Post-Probation (3mo) | Any Life Event / Jan |
| Pension        | From Day 1           | Any Time             |
| EV Car Scheme  | 12mo+ Service        | Jan & July           |
| Cycle to Work  | From Day 1           | Any Time             |
| Gym Subsidy    | From Day 1           | Any Time             |
| Life Assurance | From Day 1           | N/A                  |
| Study Leave    | Manager Approval     | Course Dependent     |

---

## 7. Appendix A: Bupa Coverage Tiers in Detail

### 7.1 The Foundation Tier

- Full Hospital Cover.
- Cancer Cover (Full).
- Diagnostic Tests (Full).
- Outpatient Limit: £1,000 per year.
- Mental Health: 10 sessions.

### 7.2 The Executive Tier

- Everything in Foundation.
- Inpatient & Outpatient Dental (£500).
- Optical: Eye test + £250 toward frames/lenses.
- Worldwide Travel Insurance (Business & Leisure).
- No excess on claims.

---

## 8. Appendix B: Frequently Asked Questions (FAQ)

**Q: Can I opt-out of the pension?**  
A: Yes, though we strongly advise against it due to the loss of the 10% Vera match.

**Q: What happens to my EV car if I leave Vera?**  
A: You can choose to buy out the lease, transfer it to another employer (if they use Zenith), or return the car.

**Q: Can I use the gym subsidy for a personal trainer?**  
A: Yes, as long as you provide an official invoice from a registered PT.

**Q: Does Bupa cover pre-existing conditions?**  
A: Vera uses "Medical History Disregarded" (MHD) underwriting for staff transitioning from other corporate plans.

---

## 9. Appendix C: Detailed Breakdown of the EV Tax Benefit

The EV Salary Sacrifice scheme at Vera provides significant savings because:

1.  **Lower Income Tax:** The lease cost is taken from your salary _before_ tax is calculated.
2.  **Lower National Insurance:** You pay less NI on your reduced gross salary.
3.  **Benefit-in-Kind (BiK):** EVs currently attract a very low BiK rate (e.g., 2% for 2024/25), saving thousands compared to a diesel vehicle.

**Example (Analyst on £60k):**

- Personal Lease: £550/month (from net pay).
- Vera EV Scheme: £600/month (gross sacrifice).
- **Actual reduction in net pay: £360/month.**
- **Net Saving: £190 per month.**

---

## 10. Appendix D: Gym & Fitness Approved Provider List

Vera recognises memberships at the following national chains for subsidy:

- Nuffield Health
- Virgin Active
- David Lloyd
- PureGym / The Gym Group
- F45 Training
- Barry's Bootcamp
- Yoga Haven
- Local community sports clubs (subject to HR review)

---

## 11. Appendix E: Matched Funding Submissions Process

To claim matched funding:

1.  Set up your fundraising page (JustGiving, etc.).
2.  Complete the **Vera Matched Giving Form** on the portal.
3.  Upload evidence of the final total.
4.  Vera will pay the matching amount (up to £500) directly to the charity via our partner, CAF.

---

## 12. Appendix F: Study & Professional Qualification Support (FCA Aligned)

Vera supports employees pursuing the following recognised qualifications:

- CFA (Chartered Financial Analyst) - Levels 1, 2, and 3.
- CISI Investment Advice Diploma.
- ACCA / CIMA / ACA (Accountancy).
- CISSP / CISM (Cybersecurity).

**Support Includes:**

- 100% of exam fees (first attempt).
- 100% of study materials.
- 5 paid study days per year.
- Performance bonus upon completion (£500–£1,500).

---

## 13. Summary Table of Seniority-Linked Benefits

| Benefit                | Associate  | VP         | Managing Director |
| :--------------------- | :--------- | :--------- | :---------------- |
| **Bupa Tier**          | Foundation | Executive  | Executive         |
| **Mobility Allowance** | £325 / mo  | £650 / mo  | £1,000 / mo       |
| **Concierge**          | No         | Yes        | Yes               |
| **Health Check**       | Every 24mo | Every 12mo | Every 12mo        |
| **Annual Leave**       | 28-33 Days | 30-35 Days | 35 Days           |

---

## 14. Detailed Table of Life Assurance Claimants

Employees must maintain a **"Notice of Wish"** form on the People Portal. This form advises the Trustees of the Pension Scheme who you would like the 4x salary benefit paid to.

- Beneficiaries can be spouses, children, charities, or other individuals.
- The Trustees have final discretion but will always prioritising your written wishes.

---

## 15. Closing Statement & Version History

**Approved by:** James Okoye, Managing Director  
**Rewards Lead:** Emma Walsh, Benefits Manager

---

**End of Document VERA-HR-004**
`,
  },
  "compensation-bonus": {
    id: "compensation-bonus",
    title: "Compensation & Bonus",
    category: "Finance",
    content: `# 📄 Vera Financial Group: Compensation & Bonus Policy

**Document ID:** VERA-HR-005  
**Version:** 2026.1.0  
**Last Updated:** February 11, 2026  
**Policy Owner:** Remuneration Committee  
**Classification:** Internal Use Only  
**Language:** British English (UK Standards)

---

## 1. Philosophy of Remuneration

The Vera Compensation Philosophy is designed to support the firm's strategic objectives by attracting, motivating, and retaining the highest calibre of financial and technical talent. We operate a "Pay for Performance" model that rewards individual results, team collaboration, and strict adherence to the **Vera Code of Professional Conduct**.

Vera aims to provide total compensation packages that are positioned in the **top quartile** of the UK financial sector. We believe in transparent communication regarding pay and the criteria for reward.

---

## 2. Salary Structure & Management

### 2.1 Benchmarking & Location weightings

Salaries are benchmarked annually against peer firms in London and Edinburgh.

- **London Weighting:** A geo-specific weighting is applied to salaries for staff based in our London hub to account for the higher cost of living.
- **Tech Benchmarking:** For technical roles (Engineering, AI, Cybersecurity), we also benchmark against the broader UK "Big Tech" and "FinTech" sectors.

### 2.2 The Annual Review Cycle

Vera conducts two formal compensation reviews:

1.  **Interim Review (July):** Primarily a progress tracking session. Salary increases in July are restricted to promotions or market-alignment adjustments.
2.  **Year-End Review (January):** The primary window for base salary adjustments (linked to RPI/CPI inflation and individual performance) and discretionary bonus allocations.

### 2.3 Pay Equity & Transparency

Vera is a signatory to the **UK Women in Finance Charter**. We perform regular audits to ensure there are no gender or ethnicity pay gaps. Our salary bands for each grade are published internally on the Vera People Portal.

---

## 3. Discretionary Bonus Scheme

The Vera Bonus Pool is non-formulaic and as such is entirely discretionary. The total pool size is determined by the Board of Directors and the Remuneration Committee based on the firm's overall P&L, capital stability, and regulatory compliance record.

### 3.1 Allocation Pillars (The 40-30-30 Model)

Individual bonus awards are calculated using a weighted assessment of:

- **Individual Contribution (40%):** Performance against specific OKRs, technical excellence, and the "Vera Values" behavioural score.
- **Team/Department Performance (30%):** The collective success of your business unit.
- **Firm-wide Performance (30%):** Vera's overall achievements, including the successful integration of Aura Pay.

### 3.2 "Spot" Recognition Awards (President's Awards)

For contributions that go "above and beyond" on a specific project, managers may nominate staff for a **Spot Bonus**.

- **Value:** Typically £500, £1,000, or £1,500.
- **Criteria:** Exceptional commitment, innovation, or leadership in a high-pressure situation.
- **Timing:** Processed in the next monthly payroll.

---

## 4. Compliance & Regulatory Standards (FCA & PRA)

As a regulated Wealth Management firm, Vera adheres to the **FCA Dual-Regulated Firms Remuneration Code (SYSC 19D)**.

### 4.1 Material Risk Takers (MRTs)

Staff whose professional activities have a material impact on the firm's risk profile are subject to additional controls:

- **Deferral:** 40%–60% of any bonus over £50,000 will be deferred over a 3-year period.
- **Instruments:** A portion (at least 50%) is typically made in firm equity.

### 4.2 Malus & Clawback Provisions

Vera reserves the right to reduce (malus) or recover (clawback) bonus awards for up to **7 years** post-award in the event of:

- Reasonable evidence of employee misbehaviour or material error.
- The firm or relevant business unit suffering a material downturn in financial performance.
- Significant failures of risk management or compliance.
- Censure by the FCA or PRA.

---

## 5. Allowances & Special Compensation

### 5.1 Mobility Allowance

As detailed in VERA-HR-004, eligible staff receive a monthly mobility allowance (e.g., £650 for VP level) to support their travel and commute. This is a cash allowance and is fully taxable.

### 5.2 Relocation & International Secondment

Vera provides significant support for staff moving at the firm's request:

- **Domestic (UK):** Full removal costs + £2,000 disturbance allowance.
- **International:** Coverage of visas, flights, tax advisory, and temporary housing.

---

## 6. Equity & Long-Term Incentives (LTIP)

Senior leadership (Director and above) may be invited to participate in the **Vera LTIP Programme**.

- **Award Type:** Restricted Stock Units (RSUs) or Performance-linked Share Units.
- **Vesting:** Typical 4-year vesting schedule with a one-year "cliff."

---

## 7. Payroll Operations & Deductions

- **Payment Date:** **25th of the Month.** If the 25th falls on a weekend, payment is made on the preceding working day.
- **Method:** BACS transfer to a UK-regulated bank account.
- **Deductions:** All payments are made gross. Vera deducts Income Tax and National Insurance (Class 1) as required by HMRC.

---

## 8. Appendix A: Grade Salary Bands (Illustrative - London)

| Grade                    | Base Salary Range   | Target Bonus %        | Notes                     |
| :----------------------- | :------------------ | :-------------------- | :------------------------ |
| **Graduate / Analyst**   | £55,000 – £75,000   | 10% – 25%             | Includes London Weighting |
| **Associate**            | £80,000 – £110,000  | 20% – 40%             |                           |
| **VP / Lead Engineer**   | £115,000 – £165,000 | 30% – 60%             |                           |
| **Director / Principal** | £175,000 – £250,000 | 50% – 100%+           |                           |
| **Managing Director**    | £275,000+           | Subject to Discretion |                           |

---

## 9. Appendix B: Frequently Asked Questions (FAQ)

**Q: Is my bonus guaranteed if I meet all my OKRs?**  
A: No. All bonuses are discretionary and depend on firm performance and pool availability.

**Q: Can I negotiate my salary outside of the January window?**  
A: Typically no, unless there is a significant change in responsibilities or a promotion.

**Q: How does the London Weighting work?**  
A: It is a fixed percentage (typically 15%) added to the base salary band compared to the Regional (Edinburgh) band.

---

## 10. Appendix C: Detailed FCA MRT Process

The identification of Material Risk Takers (MRTs) is an annual exercise conducted by the Remuneration Committee.

1.  **Qualitative Criteria:** Includes all Directors, Heads of Control Functions, and anyone managing a significant business unit.
2.  **Quantitative Criteria:** Anyone whose total remuneration exceeds £440,000 per year or falls within the top 0.3% of the firm's highest earners.
3.  **Governance:** The list is submitted to the FCA on an annual basis.

---

## 11. Appendix D: The 'Vera Values' Behavioural Scoring Matrix

Performance is not just about _what_ you achieved, but _how_ you achieved it.

- **Score 1:** Exceeds expectations; lives and breathes Vera values (Innovation, Integrity, Inclusion).
- **Score 2:** Consistently demonstrates Vera values in daily work.
- **Score 3:** Generally meets behavioural standards but has room for development.
- **Score 4:** Behaviour has been inconsistent; improvement required.
  _Note: A score of 4 in Behaviour typically disqualifies an employee from the discretionary bonus pool._

---

## 12. Appendix E: Treatment of Bonuses during Notice Periods

- **Resignation:** If you have resigned and are serving your notice period on the payout date, you are **not** eligible for a bonus.
- **Redundancy:** In cases of redundancy, pro-rata bonuses may be considered at the firm's discretion based on time served.
- **Gross Misconduct:** Forfeiture of all pending and deferred awards.

---

## 13. Appendix F: Salary Sacrifice & National Insurance Impact

Vera uses salary sacrifice for Pensions and the EV Car Scheme.

- **Employee Impact:** Your "Refence Salary" for life assurance and PMI remains at the pre-sacrifice level.
- **NI Savings:** By reducing your gross salary, you pay less Class 1 National Insurance.
- **Firm Impact:** Vera also saves on Employer NI, which is reinvested into the Benefits fund.

---

## 14. Detailed Payment Schedule (2026)

| Month        | Cut-off Date | Payment Date | Notes            |
| :----------- | :----------- | :----------- | :--------------- |
| January      | 15th Jan     | 23rd Jan     | Early pay (Fri)  |
| **February** | **17th Feb** | **25th Feb** | **Bonus Payout** |
| March        | 16th Mar     | 25th Mar     | Mid-week         |
| April        | 15th Apr     | 24th Apr     | Early pay (Fri)  |

---

## 15. Appendix G: The Aura Pay Remuneration Harmonisation Project

Following the acquisition of Aura Pay, Vera initiated a 24-month harmonisation project to ensure all staff are on a single, equitable compensation framework.

- **Step 1 (Immediate):** Alignment of benefit providers (PMI, Pension).
- **Step 2 (Months 6-12):** Alignment of job grades and salary bands.
- **Step 3 (Months 12-24):** Migration to the Vera Discretionary Bonus model.

**Protection of Pay:** During this period, legacy "Aura Pay" basic salaries were protected. Any adjustments required to reach the Vera minimum for a specific grade were applied as "Market Alignment" increases in January 2026.

---

## 16. Detailed Sub-clauses for MRT Identification

### 16.1 Qualitative Identifiers

- All members of the Management Board.
- The CEO, CFO, and COO.
- The Head of Risk, Compliance, and Internal Audit.
- Anyone with the authority to approve trades over £10m.

### 16.2 Quantitative Thresholds

- Any employee whose total remuneration in the preceding year was equal to or greater than £440,000.
- Any employee who is in the top 0.3% of the highest earners in the firm's UK operations.

---

## 17. Governance & Reporting

The Compensation & Bonus Policy is reviewed annually by the **Remuneration Committee (RemCo)**. The RemCo is comprised of non-executive directors and is advised by external compensation consultants.

- **Annual Remuneration Report:** Published in the Vera Annual Report and Accounts.
- **Regulatory Disclosure:** Provided to the FCA under Pillar 3 disclosure requirements.

---

## 18. Historical Performance Context

| Year       | Average Bonus (% of Base) | Firm Performance Multiplier | Context                         |
| :--------- | :------------------------ | :-------------------------- | :------------------------------ |
| 2023       | 18%                       | 1.0x                        | Macro-economic headwinds        |
| 2024       | 24%                       | 1.2x                        | Digital transformation success  |
| 2025       | 32%                       | 1.5x                        | Successful Aura Pay integration |
| 2026 (Est) | 35%+                      | TBC                         | Post-integration growth         |

---

## 19. Bonus Clawback Trigger investigation Process

1.  **Notification:** Internal Audit or Compliance identifies a potential trigger event.
2.  **Formation:** A Special Investigation Committee (SIC) is formed, chaired by the Lead Independent Director.
3.  **review:** The SIC reviews data from the relevant period, including trade logs, communication records, and audit findings.
4.  **Outcome:** The SIC makes a recommendation to the RemCo for malus or clawback.
5.  **Execution:** Finance executes the recovery via payroll or legal proceedings.

---

## 20. Definitions Guide

- **Base Salary:** Fixed monthly payment before any bonuses or allowances.
- **Total Cash:** Base Salary + Annual Bonus + Mobility Allowance.
- **Total Reward:** Total Cash + Value of Pension contributions + Value of PMI.
- **Reference Salary:** The salary used for calculating percentage-based benefits (e.g., 4x salary life assurance).

---

## 21. Closing Statement & Version History

**Approved by:** James Okoye, Managing Director  
**Remuneration Lead:** Sarah Chen, People Director

---

**End of Document VERA-HR-005**
`,
  },
  "expenses-policy": {
    id: "expenses-policy",
    title: "Expenses Policy",
    category: "Finance",
    content: `# 📄 Vera Financial Group: Business Travel & Expenses Policy

**Document ID:** VERA-HR-002  
**Version:** 2026.1.0  
**Last Updated:** February 11, 2026  
**Policy Owner:** Finance & Operations  
**Classification:** Internal Use Only  
**Language:** British English (UK Standards)

---

## 1. Objective & Core Organisational Values

The Vera Business Travel & Expenses Policy is designed to ensure that employees are never out of pocket while conducting legitimate business for the firm. However, as a forward-thinking financial institution, we also use this policy to drive our **Environmental, Social, and Governance (ESG)** goals.

We aim to balance professional comfort with fiscal and environmental responsibility. This policy strictly adheres to HMRC guidelines and the UK Bribery Act 2010.

Our organisational philosophy is built on three pillars:

1.  **Trust:** We trust our employees to spend the firm's money as if it were their own.
2.  **Sustainability:** We prioritise lower-carbon travel options (Train over Plane).
3.  **Efficiency:** We use digital processing to minimise administrative burden.

---

## 2. General Principles & Submission Guidelines

### 2.1 The "Reasonableness" Test

An expense is deemed reimbursable if it is:

- **Necessary:** Incurred for a clear business purpose.
- **Reasonable:** Not excessive or lavish. We operate in a premium sector, but we avoid ostentation.
- **Actual:** The cost must have been truly incurred (no "rounding up").

### 2.2 Submission Deadlines & Windows

All claims must be submitted via the **Vera Expense Hub** within **30 days** of the date on the receipt.

- Claims over 60 days old will be rejected.
- Final claims for the financial year must be submitted by 5th April to allow for tax reconciliation.

### 2.3 Documentation & VAT Requirements

We operate a strict "No Receipt, No Reimbursement" rule.

- Digital scans or high-resolution photos of **itemised receipts** are mandatory.
- Credit card slips (total only) are **not** sufficient for VAT reclamation.
- For foreign currency expenses, the rate provided by the Vera Expense Hub (OANDA feed or similar institutional rate) will be used.

---

## 3. Business Travel & Mobility

### 3.1 The "Train First" Mandate

In line with our Net Zero 2030 commitment, Vera requires all employees to travel by rail for any journey within the UK or to Western Europe where the journey time is **under 5 hours**.

- **Class of Travel:** Standard Class is the default.
- **First Class:** Permitted only if the fare is lower than Standard at the time of booking (evidence must be attached to the claim).
- **Booking:** Must be through the Vera Travel Portal to ensure firm-level discounts and carbon tracking.

### 3.2 Air Travel & Carbon Offsetting

Air travel is permitted for international journeys where rail is not viable.

- **Economy:** Required for all flights under 6 hours.
- **Premium Economy:** Permitted for flights over 6 hours.
- **Business Class:** Permitted for overnight flights over 10 hours (e.g., London to Singapore) with MD approval.
- **Private Aviation:** Strictly prohibited without written authorisation from the CEO.

### 3.3 Mileage & Personal Vehicle Reimbursement

We actively incentivise the transition to Electric Vehicles (EVs). Rates are per mile.

| Vehicle Type              | Rate (First 10,000 miles) | Rate (After 10k miles) |
| ------------------------- | ------------------------- | ---------------------- |
| **Electric Vehicle (EV)** | **8p + 5p Bonus = 13p**   | 13p                    |
| **Petrol / Diesel (ICE)** | 45p                       | 25p                    |
| **Hybrid (PHEV)**         | 25p                       | 20p                    |
| **Bicycle**               | 20p                       | 20p                    |
| **Motorcycle**            | 24p                       | 24p                    |

---

## 4. Subsistence, Meals & Accommodation

### 4.1 Daily Subsistence Caps (Maximums)

These caps are inclusive of VAT and service charges.

| Category             | Hub Cities (London/NYC/HK) | Regional UK / Other |
| -------------------- | -------------------------- | ------------------- |
| Breakfast            | £20                        | £15                 |
| **Lunch**            | **£30**                    | **£20**             |
| **Dinner**           | **£60**                    | **£40**             |
| **Incidental (24h)** | £10                        | £5                  |

### 4.2 Alcohol Policy

Vera does not reimburse alcohol for individual subsistence. Alcohol is only permitted as part of Section 6 (Client Entertainment), provided it is consumed responsibly and in moderation.

### 4.3 Accommodation Standards

Hotels must be booked via the Vera Travel Portal. We prioritising hotels with verified sustainability credentials.

- **London:** Max £250/night.
- **Regional UK:** Max £150/night.
- **International:** Market-dependent (check Portal for caps).
- **Airbnb:** Permitted for stays >5 days where cost-effective, with manager approval.

---

## 5. Home Office & Hybrid Support

### 5.1 Ergonomic Workspace Subsidy

Vera provides a one-time allowance of up to **£350** for ergonomic furniture.

- Must show ergonomic certification.
- Includes chairs, desks, and riser-stands.
- Equipment remains the property of Vera.

### 5.2 Digital Connectivity Allowance

Hybrid employees (3:2 model) receive a **£25 per month** contribution via payroll toward broadband and utility costs. This is treated as a non-taxable reimbursement for business use.

---

## 6. Client Entertainment & Gifts

### 6.1 Entertainment Limits

Client entertainment must have a clear business objective and be proportional.

- **Limit:** **£125 per head** (inc. drinks and service).
- **Ratio:** Max 1:1 Vera staff to client attendance.
- **FCA Compliance:** Must not influence or be perceived to influence professional judgement.

### 6.2 Corporate Gifts

- **Giving:** Permitted up to £50. Must be Vera-branded where possible.
- **Receiving:** Any gift >£50 must be declared in the **Gift Register**. Cash and vouchers are strictly prohibited.

---

## 7. Professional Memberships & Subscriptions

Vera encourages continuous professional development.

- **Professional Fees:** Vera will pay the annual membership fee for **one** relevant professional body (e.g., CFA, ACCA, CISI) per year.
- **Publications:** Subscriptions to the _Financial Times_ and _The Economist_ are provided firm-wide via the Vera Library portal.

---

## 8. Relocation & M&A Transition

### 8.1 Relocation Support

For staff relocating between London and Edinburgh at Vera's request:

- **Lump Sum:** £2,000 for incidental costs.
- **Service:** Full coverage of removal costs and legal fees (up to £3,000).

### 8.2 Aura Pay Integration Clauses

Expenses incurred by former Aura Pay staff during the transition period will be honoured according to their legacy policy until 31st March 2026.

---

## 9. Appendix A: Non-Reimbursable Items

The following items are strictly personal and will be rejected:

1.  Traffic, parking, or speeding fines (including Congestion Charge penalties).
2.  Commuting (Home to assigned Base Office).
3.  Personal grooming (haircuts, laundry for stays <5 days).
4.  Minibar or in-room movies.
5.  Insurance (covered by Vera's Group Policy).
6.  Pet sitting or childcare.
7.  Gift cards or vouchers (due to tax complexity).
8.  Spouse or partner travel and meal costs.
9.  Interest or late fees on personal credit cards.
10. Excess baggage for personal items.

---

## 10. Appendix B: Expense Approval Flow

1.  **Drafting:** Employee uploads digital receipts to Expense Hub.
2.  **Assignment:** Employee assigns a Project Code (e.g., TECH-RAG-2026).
3.  **Review:** Line Manager reviews against the Reasonableness Test (Section 2.1).
4.  **Audit:** Central Finance Team checks VAT compliance and sustainability mandate.
5.  **Payment:** Reimbursed via BACS in the next payroll cycle.

---

## 11. Appendix C: Frequently Asked Questions (FAQ)

**Q: Can I use my own car for a 200-mile trip?**  
A: Only if rail is not viable. You must provide a "Rail vs. Road" comparison showing cost and carbon impact.

**Q: What if I lose a receipt?**  
A: For items <£10, you may "Self-Certify" once per quarter. For larger items, a duplicate must be sought from the vendor.

**Q: Is the £25 broadband allowance taxable?**  
A: No, this is currently treated as a non-taxable reimbursement for business use.

---

## 12. Detailed Table of Regional Hub Caps

| City Hub      | Hotel Cap | Dinner Cap | Notes                     |
| :------------ | :-------- | :--------- | :------------------------ |
| London (City) | £250      | £60        | Premium weighting applies |
| Edinburgh     | £180      | £45        | Hub status recognised     |
| Manchester    | £150      | £40        | Regional Standard         |
| New York      | $350      | $85        | Subject to USD conversion |
| Hong Kong     | HK$2800   | HK$650     | Subject to HKD conversion |

---

## 13. Carbon Calculation Methodology

Vera uses the **Defra Greenhouse Gas Reporting** factors to calculate travel emissions.

- **Rail:** 0.035 kg CO2e per passenger km.
- **Flight (Short-haul):** 0.158 kg CO2e per passenger km.
- **EV Car:** 0.052 kg CO2e per km (grid average).
- **ICE Car (Petrol):** 0.171 kg CO2e per km.

---

## 14. Emergency Travel Assistance

In the event of an emergency while on business travel, contact:

- **Vera Security Desk:** +44 (0) 20 7123 4567
- **Travel Insurance Partner (AXA):** +44 (0) 1273 123 456
- **Local Hub HR:** accessible via the ChatWidget on the Vera Portal.

---

## 15. Closing Statement & Version History

**Revision History:**

- v2024.1: Initial Meridian Draft.
- v2025.1: Inclusion of Aura Pay M&A clauses.
- v2026.1: Full Rebrand to Vera; Enhancement of EV incentives.

**Approved by:** James Okoye, Managing Director  
**Finance Lead:** Fiona Walsh, CFO

---

**End of Document VERA-HR-002**
`,
  },
  "leave-policy": {
    id: "leave-policy",
    title: "Leave Policy",
    category: "HR",
    content: `# 📄 Vera Financial Group: Leave & Absence Policy

**Document ID:** VERA-HR-001  
**Version:** 2026.1.0  
**Last Updated:** February 11, 2026  
**Policy Owner:** People & Culture Director  
**Classification:** Internal Use Only  
**Language:** British English (UK Standards)

---

## 1. Introduction & Organisational Philosophy

At Vera Financial Group ("Vera"), we recognise that our most valuable asset is our people. A cornerstone of our organisational culture is the belief that high-performance work must be balanced with adequate rest, recovery, and support for personal and family life. This policy sets out the comprehensive framework for all types of leave at Vera, ensuring transparency, fairness, and support that exceeds standard UK statutory requirements.

This policy applies to all permanent and fixed-term employees of Vera Financial Group. It is designed to empower our team to manage their professional and personal lives effectively, fostering a culture of high trust and mutual respect. We expect all managers to lead with empathy and ensure that their team members feel supported when requesting time away from the office.

---

## 2. Annual Leave (Holiday Entitlement)

### 2.1 Baseline Entitlement

Vera provides a market-leading baseline of **28 days** of paid annual leave per calendar year. This is in addition to the standard **8 UK Bank Holidays**:

- New Year's Day
- Good Friday
- Easter Monday
- Early May Bank Holiday
- Spring Bank Holiday
- Summer Bank Holiday
- Christmas Day
- Boxing Day

The holiday year runs from **1st January to 31st December**. For part-time employees, the allowance is calculated on a pro-rata basis. For new joiners, the allowance is pro-rated for the first year based on your commencement date.

### 2.2 Loyalty & Service Awards

We reward your long-term commitment to Vera. For every two years of continuous service, your annual leave entitlement increases by **1 additional day**, as follows:

- **0–2 Years:** 28 Days
- **2–4 Years:** 29 Days
- **4–6 Years:** 30 Days
- **6–8 Years:** 31 Days
- **8–10 Years:** 32 Days
- **10+ Years:** 33 Days (Maximum Allowance)

Service is calculated from the date of join, including any time spent at acquired entities (e.g., Aura Pay) where TUPE protections or contractual recognition of service apply.

### 2.3 Leave "Buy & Sell" Programme

Twice a year—during our "Flexible Benefits Windows" in January and July—employees may adjust their leave balance:

- **Buying Leave:** You can purchase up to **5 additional days** per year. The cost is deducted from your gross salary via salary sacrifice.
- **Selling Leave:** You can sell back up to **3 days** per year, provided you maintain at least 20 base days (the statutory minimum). Payments are processed through payroll and are subject to tax and NI.

### 2.4 Carry-Over & Usage Management

Vera expects all staff to use their full allowance each year to maintain wellbeing. However, if business needs prevent this:

- Up to **5 days** may be carried over into the following year.
- Carried-over days **must** be taken by **31st March**.
- Any carried-over leave not used by this date will be forfeited. No financial compensation is offered for unused leave, except on termination of employment.

---

## 3. Enhanced Parental Support & Family Life

Vera aims to be the most family-friendly firm in the UK financial sector. Our enhanced pay structures significantly exceed government minimums.

### 3.1 Enhanced Maternity & Adoption Leave

For employees with at least 26 weeks of continuous service by the "qualifying week":

1. **The "Full Pay" Period (Weeks 1–26):** 100% of basic salary. This ensures zero financial dip during the first six months.
2. **The "Statutory" Period (Weeks 27–39):** Paid at the current SMP or SAP rate.
3. **The "Additional" Period (Weeks 40–52):** Unpaid, but maintaining all contractual benefits except salary.

**The Vera "Family Returner" Bonus:** To support the transition back to work, employees returning from maternity/adoption leave receive a one-time bonus equivalent to **one month’s basic salary**. This is paid upon completion of 3 months of active duty post-return.

### 3.2 Paternity & Co-Parent Leave

Supporting partners is critical to family wellbeing. Vera provides:

- **4 Weeks Full Pay:** Partners receive four weeks of fully paid leave, which can be taken in a single block or two blocks of two weeks within the first 6 months.
- **Appointment Leave:** Up to **5 paid days** to attend antenatal or adoption-related appointments.

### 3.3 Shared Parental Leave (SPL)

Vera fully supports the SPL framework. If an employee chooses to share their leave, Vera will match the enhanced pay structure (up to 26 weeks full pay) for the portion of leave taken by the Vera employee.

---

## 4. Family & Personal Welfare Leave

### 4.1 Compassionate & Bereavement Leave

Life is unpredictable. Vera provides up to **10 days of fully paid leave** for the loss of an immediate family member.

- Immediate family: Partner, parent, child, or sibling.
- Managers have discretion to grant up to 2 days for non-immediate family or friends.

### 4.2 Carer’s Emergency Leave

We recognise the pressures on those with caring responsibilities. Vera provides **5 days of paid "Emergency Carer Leave"** per year for unexpected disruptions to dependants' care (e.g., school closures, sudden illness of an elderly parent).

### 4.3 Fertility & IVF Support

Vera provides **5 days of paid leave per cycle** (up to 3 cycles per year) for employees undergoing fertility treatment. This covers appointments, procedures, and initial recovery time.

---

## 5. Sick Leave & Occupational Support

### 5.1 Occupational Sick Pay (OSP)

- **Under 2 Years Service:** 1 month Full Pay, followed by 1 month Half Pay.
- **2–5 Years Service:** 3 months Full Pay, followed by 3 months Half Pay.
- **Over 5 Years Service:** 6 months Full Pay.

### 5.2 Mental Health "Unplug" Days

Vera provides **2 additional paid days** per year specifically for mental wellbeing. These "Unplug Days" are no-questions-asked and are intended to prevent burnout.

---

## 6. Sabbaticals, Study & Public Duties

### 6.1 Unpaid Sabbatical

After 5 years of service, employees may apply for an unpaid sabbatical of between **1 and 3 months**. Approval is subject to business continuity.

### 6.2 Professional Development Leave

Employees pursuing relevant qualifications (CFA, ACCA, etc.) are entitled to **5 paid study days** per year.

### 6.3 Jury Service & Public Duties

Vera supports employees fulfilling their civic responsibilities.

- **Jury Service:** Vera will top up the court's loss-of-earnings allowance to ensure you receive your full basic salary for the duration of the service.
- **Public Duties:** Staff serving as School Governors, Magistrates, or in other recognised public roles may request up to **5 days of paid leave** per year for these duties.

### 6.4 Reserve Forces Leave

Vera is a supporter of the Armed Forces Covenant. Employees who are members of the Reserve Forces are entitled to **10 days of additional paid leave** per year to attend their annual training camp.

---

## 7. Religious Observance & Cultural Leave

We celebrate the diversity of our workforce.

- **Flexible Holidays:** Employees may "swap" standard UK Bank Holidays for other religious festivals (e.g., Eid, Diwali, Hanukkah) with prior manager approval.
- **Vera Unity Day:** Every employee is entitled to **1 additional day** of leave per year to celebrate a cultural or personal milestone of their choice.

---

## 8. Appendix A: Leave Matrix & Process

| Leave Category    | Duration      | Pay Level                | Notes                         |
| :---------------- | :------------ | :----------------------- | :---------------------------- |
| Annual Leave      | 28-33 Days    | 100%                     | Pro-rata for part-time        |
| Maternity         | 52 Weeks      | 26 wks full / 13 wks SMP | Enhanced for 26wk+ service    |
| Paternity         | 4 Weeks       | 100%                     | Can be split in 2 blocks      |
| Compassionate     | Up to 10 Days | 100%                     | Immediate family              |
| Carer's Emergency | 5 Days        | 100%                     | Per annum (non-accrual)       |
| Mental Health Day | 2 Days        | 100%                     | "Unplug" days                 |
| Study Leave       | 5 Days        | 100%                     | Linked to prof. qualification |
| Sabbatical        | 1-3 Months    | Unpaid                   | Min 5 years service           |
| Jury Service      | Duration      | Full (Top-up)            | Evidence required             |
| Reserve Forces    | 10 Days       | 100%                     | Annual training camp          |
| Unity Day         | 1 Day         | 100%                     | Personal/Cultural milestone   |

---

## 9. Appendix B: Frequently Asked Questions (FAQ)

**Q: Can I take half-day holidays?**  
A: Yes, annual leave can be booked in half-day increments via the portal.

**Q: What happens if I fall ill during my holiday?**  
A: If you provide a medical certificate, the days will be reclassified as sick leave and your holiday allowance will be credited back.

**Q: Can I use my "Unplug Day" on a Friday?**  
A: Yes, as long as it is agreed with your manager and does not disrupt critical client delivery.

**Q: Does Vera offer "Duvet Days"?**  
A: Our Mental Health "Unplug Days" serve a similar purpose, providing no-questions-asked time for rest.

**Q: Can I carry over more than 5 days if I was on sick leave?**  
A: Yes, statutory carry-over rules apply if you were unable to take leave due to long-term sickness or maternity.

---

## 10. Appendix C: Dispute Resolution & Appeals

### 10.1 The Appeals Process

Should a request for leave be rejected by a Line Manager, the employee has the right to appeal the decision under the following circumstances:

- The rejection significantly impacts the employee's wellbeing or family commitments.
- The rejection appears to contravene the principles of fairness and equity.
- New information or personal circumstances have come to light.

**Process:**

1. **Stage 1 (Informal):** Discussion with the Line Manager to seek a compromise or alternative dates.
2. **Stage 2 (Formal Appeal):** Submission of a written appeal to the relevant Department Head.
3. **Stage 3 (Final Review):** Review by the People & Culture Director.

### 10.2 Mediation Services

For complex family-related leave disputes (e.g., Shared Parental Leave splits), Vera provides access to an external mediation service to ensure a neutral resolution.

---

## 11. Appendix D: TUPE & Rebranded Service Recognition

### 11.1 Continuity of Service

Vera Financial Group respects the continuity of service for all staff joining via merger or acquisition (e.g., the Aura Pay integration).

- Your "Vera Service Date" will match your original commencement date at the acquired company.
- All loyalty-linked leave awards (Section 2.2) will be calculated based on this original date.

### 11.2 Contractual Harmonisation

As part of our commitment to "One Vera," staff from acquired entities will be invited to harmonise their legacy contracts to the Vera standard. During this period, legacy leave entitlements will be protected until the transition is complete.

---

## 12. Appendix E: Data Protection & Privacy (UK GDPR)

### 12.1 Health Data Management

Vera treats all health-related data (Fit Notes, Mental Health Unplug Day records) as "Special Category Data" under the UK GDPR.

- Access is restricted to HR professionals and the employee’s immediate manager.
- Information is stored securely on the Vera People Portal with encryption at rest and in transit.

### 12.2 Monitoring & Transparency

Aggregate leave data (e.g., "Maternity return rates") is used for organisational reporting but is always anonymised to protect individual privacy.

---

## 13. Appendix F: Impact on Remuneration & Benefits

### 13.1 Pension Contributions

Vera continues to make full employer pension contributions during:

- Annual Leave
- The first 26 weeks of Maternity/Adoption Leave (Full Pay period)
- Paid Paternity Leave
- Paid Sick Leave

### 13.2 Bonus Accrual

Time spent on Annual Leave and the first 26 weeks of Maternity/Adoption Leave is considered "active service" for the purposes of the Vera Discretionary Bonus Scheme.

---

## 14. Appendix G: Manager's Checklist for Leave Requests

To ensure consistency across the firm, managers should use the following checklist when reviewing leave:

1.  **Departmental Coverage:** Is there sufficient cover for critical client deliverables?
2.  **Equity:** Have other team members been granted leave during the same period?
3.  **Wellbeing:** Has the employee taken a significant break in the last 4 months?
4.  **Policy Compliance:** Does the request align with the advance notice requirements (Section 7.1)?
5.  **Documentation:** For medical or public duty leave, has the required evidence been uploaded?

---

## 15. Glossary of Terms

| Term                 | Definition                                                                      |
| :------------------- | :------------------------------------------------------------------------------ |
| **UK Bank Holidays** | Public holidays in the United Kingdom.                                          |
| **SMP / SAP**        | Statutory Maternity Pay / Statutory Adoption Pay.                               |
| **Salary Sacrifice** | An agreement to give up part of your salary in exchange for a non-cash benefit. |
| **TUPE**             | Transfer of Undertakings (Protection of Employment) Regulations.                |
| **NI**               | National Insurance.                                                             |
| **OKR**              | Objectives and Key Results.                                                     |
| **CFA / ACCA**       | Chartered Financial Analyst / Association of Chartered Certified Accountants.   |
| **FCA**              | Financial Conduct Authority.                                                    |
| **RPI / CPI**        | Retail Price Index / Consumer Price Index (Inflation measures).                 |

---

## 16. Detailed Sickness Notification Process

### 16.1 Day 1 Notification

Employees must notify their manager by **09:30** on the first day of absence. Notification should be via the People Portal or a direct phone call. Text messages are only acceptable as a secondary notification.

### 16.2 Progress Updates

For absences lasting more than 3 days, employees are expected to provide an update to their manager every 48 hours to assist with workload management.

### 16.3 The Return-to-Work Interview

Following any sickness absence, a brief "Return-to-Work" interview will be conducted. This is not a disciplinary measure but a supportive check-in to ensure the employee is truly fit for duty and to discuss any required adjustments.

---

## 17. Sabbatical Application Guidelines

### 17.1 Eligibility Criteria

- Minimum 5 years of continuous service.
- Latest performance rating must be "Meets Expectations" or higher.
- No active disciplinary warnings.

### 17.2 Notice Period

Applications for a sabbatical must be submitted at least **6 months** in advance to allow for long-term resource planning.

---

## 18. Closing Statement & Version History

This document is a living framework. It is reviewed annually by the Remuneration Committee and the People & Culture Board to ensure it remains the best in its class.

**Revision History:**

- v2024.1: Initial Meridian Draft.
- v2025.1: Inclusion of Aura Pay M&A clauses.
- v2026.1: Full Rebrand to Vera; Enhancement of Parental Pay to 26 Weeks.

**Approved by:** Sarah Chen, People & Culture Director  
**Authorised by:** James Okoye, Managing Director

---

**End of Document VERA-HR-001**
`,
  },
};
