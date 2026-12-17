# Free US paycheck, tax and work-hours calculators for any website

Copy-paste code for 40 calculators from [USA Calculators](https://usa-calculators.com/), plus a React component, working examples and open data on pay rules in all 50 states and DC.

- Free for blogs, newsrooms, schools, HR pages and company sites. No sign-up and no API key.
- Rules for 2026 and 2027. When a tax rate or a minimum wage changes, the calculator on your page changes too.
- Only the calculator appears in the frame: no ads and no menus.
- Light, dark or automatic look.
- Nothing a reader types leaves their browser.

<picture>
  <source media="(prefers-color-scheme: light)" srcset="images/paycheck-calculator-light.png">
  <img alt="Paycheck calculator: a $75,000 salary in Texas and the take-home pay" src="images/paycheck-calculator-dark.png" width="620">
</picture>

## Quick start

Paste this into an HTML block on your page:

```html
<iframe src="https://usa-calculators.com/widget/paycheck-calculator/" title="Paycheck Calculator" width="100%" height="1900" loading="lazy" style="border:0;width:100%;max-width:760px"></iframe>
<p>Paycheck Calculator by <a href="https://usa-calculators.com/paycheck-calculator/">USA Calculators</a></p>
```

Step-by-step help for WordPress, Wix, Squarespace, Webflow, Ghost and React: [How to add a calculator](docs/how-to-add.md).

On WordPress? Here is [a guide with fixes for common problems](docs/wordpress.md). Other questions are answered in the [FAQ](docs/faq.md).

## Guides

- [How a US paycheck is calculated, step by step](guides/how-a-paycheck-is-calculated.md), with the 2026 and 2027 tables and working code
- [Minimum wage in 2027: 16 states go up on January 1](guides/minimum-wage-2027.md)
- [Overtime rules that differ by state](guides/overtime-rules-by-state.md)
- [Use the state data in Google Sheets, Python or JavaScript](guides/use-the-data.md)
- [WordPress](docs/wordpress.md) · [Wix, Squarespace, Shopify and other site builders](docs/site-builders.md)
- [Light, dark or automatic look](docs/light-and-dark.md) · [All settings](docs/settings.md) · [What changed](CHANGELOG.md)

## Which calculator fits your site

| Your site is about | Good choices |
|---|---|
| Payroll, HR, hiring | [Paycheck](docs/paycheck-and-tax.md#paycheck-calculator), [gross-up](docs/paycheck-and-tax.md#gross-up-calculator), [overtime](docs/work-and-hours.md#overtime-calculator), [PTO payout](docs/paycheck-and-tax.md#pto-payout-calculator) |
| Personal finance | [2027 paycheck change](docs/paycheck-and-tax.md#2027-paycheck-change-calculator), [bonus tax](docs/paycheck-and-tax.md#bonus-tax-calculator), [raise](docs/work-and-hours.md#raise-calculator) |
| Gig work and freelancing | [1099 tax](docs/paycheck-and-tax.md#1099-tax-calculator), [DoorDash](docs/paycheck-and-tax.md#doordash-tax-calculator), [Uber](docs/paycheck-and-tax.md#uber-driver-tax-calculator), [quarterly tax](docs/paycheck-and-tax.md#quarterly-estimated-tax-calculator) |
| Nannies, cleaners, hourly staff | [Time card](docs/work-and-hours.md#time-card-calculator), [hours](docs/work-and-hours.md#hours-calculator), [time and a half](docs/work-and-hours.md#time-and-a-half-calculator) |
| Cars and dealerships | [Car sales tax](docs/cars-and-driving.md#car-sales-tax-calculator), [title and registration](docs/cars-and-driving.md#tax-title-and-license-calculator), [car payment](docs/cars-and-driving.md#car-payment-calculator) |
| Parents and children's savings | [Trump Accounts](docs/trump-accounts.md) |
| Local news | Any of the [versions for your state](docs/states.md) |

## Calculators

### Paycheck and tax calculators

[Get the code for these](docs/paycheck-and-tax.md)

| Calculator | What it shows |
|---|---|
| [Paycheck Calculator](https://usa-calculators.com/paycheck-calculator/) | Take-home pay after federal, FICA and state taxes |
| [Income Tax Calculator](https://usa-calculators.com/income-tax-calculator/) | Federal and state income tax for the year |
| [Bonus Tax Calculator](https://usa-calculators.com/bonus-tax-calculator/) | How much of a bonus is withheld, by state |
| [2027 Paycheck Change Calculator](https://usa-calculators.com/guides/paycheck-changes/) | How a paycheck changes from 2026 to 2027, by state |
| [W-4 Withholding Calculator](https://usa-calculators.com/w4-calculator/) | Fill out Form W-4 so withholding matches your tax |
| [Gross-Up Calculator](https://usa-calculators.com/gross-up-calculator/) | Gross pay needed for a target net amount |
| [Severance Pay Tax Calculator](https://usa-calculators.com/severance-pay-tax-calculator/) | Tax withheld from severance pay, by state |
| [PTO Payout Calculator](https://usa-calculators.com/pto-payout-calculator/) | Unused vacation payout after tax, with state payout rules |
| [No Tax on Overtime Calculator](https://usa-calculators.com/no-tax-on-overtime-calculator/) | The federal overtime deduction, 2025–2028 |
| [No Tax on Tips Calculator](https://usa-calculators.com/no-tax-on-tips-calculator/) | The federal tips deduction, 2025–2028 |
| [1099 Tax Calculator](https://usa-calculators.com/1099-tax-calculator/) | Self-employment tax and what to set aside |
| [Uber Driver Tax Calculator](https://usa-calculators.com/uber-driver-tax-calculator/) | Rideshare and delivery driver taxes with the mileage deduction |
| [DoorDash Tax Calculator](https://usa-calculators.com/doordash-tax-calculator/) | DoorDash Dasher taxes: miles, tips and quarterly payments |
| [Quarterly Estimated Tax Calculator](https://usa-calculators.com/quarterly-tax-calculator/) | Estimated tax payments and due dates |
| [Underpayment Penalty Calculator](https://usa-calculators.com/underpayment-penalty-calculator/) | IRS penalty for late or missed quarterly payments |

### Work and hours calculators

[Get the code for these](docs/work-and-hours.md)

| Calculator | What it shows |
|---|---|
| [Overtime Calculator](https://usa-calculators.com/overtime-calculator/) | Overtime pay with federal and state rules |
| [Minimum Wage by State 2026–2027](https://usa-calculators.com/minimum-wage/) | Minimum wage by state, 2026 and 2027 |
| [Time Card Calculator](https://usa-calculators.com/time-card-calculator/) | Weekly hours with lunch breaks and overtime |
| [Hours Calculator](https://usa-calculators.com/hours-calculator/) | Hours and minutes between two times |
| [Hourly to Salary Calculator](https://usa-calculators.com/hourly-to-salary-calculator/) | Hourly wage to yearly, monthly and weekly pay |
| [Time and a Half Calculator](https://usa-calculators.com/time-and-a-half-calculator/) | 1.5× pay rate and overtime earnings |
| [Minutes to Decimal Hours Converter](https://usa-calculators.com/minutes-to-decimal/) | Minutes to decimal hours for payroll |
| [Military Time Converter](https://usa-calculators.com/military-time/) | 24-hour time to 12-hour AM/PM and back |
| [PTO Calculator](https://usa-calculators.com/pto-calculator/) | Paid time off accrual per pay period |
| [Payroll Calendar 2027](https://usa-calculators.com/payroll-calendar/) | Paydays for weekly, biweekly and semi-monthly pay |
| [Raise Calculator](https://usa-calculators.com/raise-calculator/) | A raise in dollars, percent and take-home |

### Car and driving calculators

[Get the code for these](docs/cars-and-driving.md)

| Calculator | What it shows |
|---|---|
| [Car Sales Tax Calculator](https://usa-calculators.com/car-sales-tax-calculator/) | Sales tax and fees on a car, by state |
| [Tax, Title and License Calculator](https://usa-calculators.com/tax-title-and-license-calculator/) | Tax, title and registration on a car, by state |
| [Car Payment Calculator](https://usa-calculators.com/car-payment-calculator/) | Monthly car payment with tax and fees included |
| [Car Loan Interest Deduction Calculator](https://usa-calculators.com/car-loan-interest-deduction-calculator/) | The federal car loan interest deduction, 2025–2028 |
| [Mileage Reimbursement Calculator](https://usa-calculators.com/mileage-reimbursement-calculator/) | IRS standard mileage rates for business, medical and charity |
| [Gas Cost Calculator](https://usa-calculators.com/gas-cost-calculator/) | Fuel cost of a trip and cost per mile |
| [Massachusetts Car Excise Tax Calculator](https://usa-calculators.com/massachusetts-car-excise-tax-calculator/) | Massachusetts motor vehicle excise bill |
| [Maine Car Excise Tax Calculator](https://usa-calculators.com/maine-car-excise-tax-calculator/) | Maine motor vehicle excise tax by year |
| [Connecticut Car Tax Calculator](https://usa-calculators.com/connecticut-car-tax-calculator/) | Connecticut car property tax by town |

### Trump Account calculators

[Get the code for these](docs/trump-accounts.md)

| Calculator | What it shows |
|---|---|
| [Trump Account Calculator](https://usa-calculators.com/trump-account/calculator/) | A child's Trump Account at 18 and later |
| [Trump Account Gift Finder](https://usa-calculators.com/trump-account/gifts/) | Which gifts a child can get, by birth year and state |
| [SpaceX Shares Calculator](https://usa-calculators.com/trump-account/spacex-shares/) | What gifted SpaceX shares could be worth at 18 |
| [Trump Account vs 529 Calculator](https://usa-calculators.com/trump-account/vs-529/) | Trump Account, 529, Roth IRA and UTMA side by side |
| [Trump Account at 18 Calculator](https://usa-calculators.com/trump-account/at-18/) | What is left after tax when the money comes out |

Six of them also come in [versions for a single state](docs/states.md), such as a paycheck calculator for Texas.

Building a tool or a plugin? [calculators.json](calculators.json) has the name, address, height and code of every calculator.

## Open data

The [data](data/) folder has four CSV files with one row per state: minimum wage, overtime rules, final paycheck deadlines, and vacation payout, breaks and paydays. Each row has a link to its source.

## Ready for 2027

Rules for January 2027 are already in the calculators: the new federal tables, the Social Security limit of $192,300 and the 2027 minimum wages. If a calculator is already on your page, you don't have to change anything.

## Where the numbers come from

The calculators use IRS, Social Security Administration, Department of Labor and state sources. See [how we calculate](https://usa-calculators.com/methodology/) and our [accuracy checks](https://usa-calculators.com/accuracy/). The results are estimates for planning, not tax or legal advice.

## Conditions

Keep the line under the calculator that names it and links to USA Calculators (`rel="nofollow"` is fine), and don't change the calculator or present it as your own.

The code in this repository is under the [MIT license](LICENSE). The data is under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

Found a mistake or missing a calculator? Open an issue or [write to us](https://usa-calculators.com/contact/).
