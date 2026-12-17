# How a US paycheck is calculated, step by step

A $75,000 salary paid every two weeks, single filer, Texas (no state income tax). In 2026 the check is **$2,368.94**. In 2027 it is **$2,379.73**.

The steps are the same every year. Only the numbers in the tables change. This example uses the tables for 2026 and 2027; for a later year, take them from the newest Publication 15-T.

<picture>
  <source media="(prefers-color-scheme: light)" srcset="../images/paycheck-calculator-light.png">
  <img alt="Paycheck calculator: $75,000 in Texas, $2,368.94 every two weeks" src="../images/paycheck-calculator-dark.png" width="620">
</picture>

## 1. Gross pay for the period

$75,000 ÷ 26 paychecks = **$2,884.62**

## 2. Federal income tax

Payroll uses the percentage method from [IRS Publication 15-T](https://www.irs.gov/publications/p15t).

1. Turn the check back into a year: $2,884.62 × 26 = $75,000.12
2. Subtract $8,600, the amount for a single filer who left Step 2 of Form W-4 unchecked: $66,400.12
3. Find the row of the table and work out the tax for the year
4. Divide by 26

The 2026 and 2027 tables for a single filer (standard schedule):

| 2026: over | 2027: over | Rate on the part above |
|---|---|---|
| $7,500 | $8,000 | 10% |
| $19,900 | $20,800 | 12% |
| $57,900 | $60,025 | 22% |
| $113,200 | $117,125 | 24% |
| $209,275 | $216,325 | 32% |
| $263,725 | $272,550 | 35% |
| $648,100 | $669,375 | 37% |

For 2026: $5,800 + 22% × ($66,400.12 − $57,900) = $7,670.03 a year, or **$295.00** a check.

## 3. Social Security and Medicare

| Tax | Rate | This check |
|---|---|---|
| Social Security | 6.2%, up to $184,500 of pay in 2026 and $192,300 in 2027 | $178.85 |
| Medicare | 1.45%, no limit | $41.83 |

Above $200,000 in a year, the employer also withholds 0.9% for the Additional Medicare Tax.

## 4. State tax

Each state has its own method. Nine states don't tax wages: Alaska, Florida, Nevada, New Hampshire, South Dakota, Tennessee, Texas, Washington and Wyoming. For the others, try the [paycheck calculator for your state](https://usa-calculators.com/paycheck-calculator/).

## 5. Take-home pay

| | 2026 | 2027 |
|---|---|---|
| Gross pay | $2,884.62 | $2,884.62 |
| Federal income tax | −$295.00 | −$284.21 |
| Social Security | −$178.85 | −$178.85 |
| Medicare | −$41.83 | −$41.83 |
| **Take-home pay** | **$2,368.94** | **$2,379.73** |

The 2027 check is $10.79 bigger because the brackets moved up.

## The same in code

[paycheck.mjs](paycheck.mjs) does the calculation above in about 20 lines. Run it with Node 18 or newer:

```
node paycheck.mjs
```

It leaves out state tax, 401(k), health insurance, other W-4 entries and other filing statuses. The full calculator has all of them, and you can [add it to your own site](../docs/paycheck-and-tax.md#paycheck-calculator).

[All calculators](../README.md)
