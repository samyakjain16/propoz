# Content Freshness Policy

Rules for handling data that changes over time. The goal: readers learn correct concepts even if exact numbers shift.

## Volatility Categories

### Static (rarely changes)
Concepts, definitions, and structural rules that are stable across years.

**Examples**: What is negative gearing, how does an offset account work, difference between freehold and leasehold, the settlement process, what a conveyancer does.

**Policy**: No special handling needed. No `// VERIFIED` comments required.

### Semi-Volatile (changes with budgets, typically annually)
Numbers, thresholds, and rates set by government policy. Usually change with state/federal budgets.

**Examples**: FHOG amounts, stamp duty rate tables, stamp duty concession thresholds, land tax thresholds, income tax brackets, CGT discount percentage, FHSSS contribution caps.

**Policy**:
- Add `// VERIFIED: [YYYY-MM-DD] via [source URL]` inline comment
- Review after relevant budget events (see schedule below)
- In explanations, use "as of [financial year]" for key thresholds
- Design questions around the *concept* (what stamp duty is, how it's calculated) not just the *number*

### Volatile (changes frequently/unpredictably)
Market-driven data that shifts monthly or more often.

**Examples**: Interest rates, median property prices, vacancy rates, auction clearance rates, rental yields by suburb.

**Policy**:
- **Avoid hard-coding volatile numbers in questions where possible**
- If a question needs a specific number (e.g., interest rate for a slider), use a round/approximate figure and add:
  ```typescript
  // NOTE: Approximate figure for educational purposes. Actual rates vary.
  // VERIFIED: [YYYY-MM-DD] via [source]
  ```
- In explanations, always qualify: "at current rates (approximately X%)" or "rates change — check with your lender"
- For median prices, use round numbers ($500k, $750k) rather than exact figures ($498,250)

## Verification Schedule

### July (after new financial year starts — July 1)
- [ ] Income tax brackets and rates (ATO)
- [ ] CGT discount rules (any changes announced in budget)
- [ ] FHSSS contribution caps (indexed annually)
- [ ] Superannuation contribution caps
- [ ] Medicare levy thresholds

### May-June (state/federal budget season)
- [ ] FHOG amounts per state (any changes announced)
- [ ] Stamp duty rate tables per state (any changes announced)
- [ ] Stamp duty concession thresholds per state
- [ ] Land tax thresholds per state
- [ ] Any new grants or concessions announced
- [ ] Foreign buyer surcharge rates

### Quarterly (or when RBA meets)
- [ ] Cash rate (rba.gov.au)
- [ ] Average mortgage rates (if any questions reference specific rates)
- [ ] Median property prices (if any questions use specific city medians)

### As Needed
- [ ] When a state announces mid-year policy changes
- [ ] When federal legislation passes affecting property (e.g., negative gearing changes, CGT changes)
- [ ] When the user reports a number seems wrong

## Inline Comment Format

```typescript
// VERIFIED: 2026-04-05 via revenue.nsw.gov.au — NSW stamp duty rates FY2025-26
{
  id: "m3-l1-q2",
  type: "build-stack",
  xp: 25,
  // VERIFIED: 2026-04-05 via revenue.nsw.gov.au
  scenario: "You're buying a $600,000 property in NSW...",
  // ...
}
```

Use a single `// VERIFIED` comment per question (above the object or on the first volatile field), not on every line.

## Designing for Longevity

When structuring questions, prefer approaches that stay accurate longer:

| Approach | Longevity | Example |
|----------|-----------|---------|
| Teach the concept | High | "Stamp duty is calculated as a % of property price, with tiered rates" |
| Use relative comparisons | Medium | "QLD generally has higher FHOG than NSW" (order may change but concept holds) |
| Use specific current numbers | Low | "$30,000 FHOG in QLD" (changes with next budget) |

**Best practice**: Lead with the concept, use specific numbers to illustrate, and note the financial year in the explanation.

**Example explanation pattern**:
> "In the 2025-26 financial year, NSW offers stamp duty exemptions for first home buyers purchasing properties under $800,000. The threshold changes periodically — check revenue.nsw.gov.au for current limits. The key principle: first home buyers in every state get some form of stamp duty relief, but the thresholds and amounts vary significantly."
