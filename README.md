# Free US paycheck, tax and work-hours calculators for any website

Copy-paste code for 48 calculators from [usa-calculators.com](https://usa-calculators.com/), plus a React component, working examples and open data on pay rules in all 50 states and DC.

- Free for blogs, newsrooms, schools, HR pages and company sites. No sign-up and no API key.
- Always the current rules. When a tax rate or a minimum wage changes, the calculator on your page changes too. You don't update anything.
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
<iframe src="https://usa-calculators.com/widget/paycheck-calculator/?by=0" title="Paycheck Calculator" width="100%" height="1600" loading="lazy" style="display:block;margin:0 auto;border:0;width:100%;max-width:760px;color-scheme:light dark"></iframe>
<p style="max-width:760px;margin:4px auto 24px;text-align:center;font:12px/1.5 system-ui,sans-serif;color:#767676">Calculated with <a href="https://usa-calculators.com/paycheck-calculator/" style="color:inherit;font-weight:600;text-decoration:underline">usa-calculators.com</a></p>
```

Step-by-step help for WordPress, Wix, Squarespace, Webflow, Ghost and React: [How to add a calculator](docs/how-to-add.md).

On WordPress? Here is [a guide with fixes for common problems](docs/wordpress.md). Other questions are answered in the [FAQ](docs/faq.md).

## Guides

- [How a US paycheck is calculated, step by step](guides/how-a-paycheck-is-calculated.md), with an example and working code
- [Overtime rules that differ by state](guides/overtime-rules-by-state.md)
- [Pay rules of every state as data, also for Google Sheets and Excel](docs/data.md)
- [WordPress](docs/wordpress.md) · [Wix, Squarespace, Shopify and other site builders](docs/site-builders.md)
- [Light, dark or automatic look](docs/light-and-dark.md) · [All settings](docs/settings.md)

## Which calculator fits your site

| Your site is about | Good choices |
|---|---|
| Payroll, HR, hiring | [Paycheck](docs/paycheck-and-tax.md#paycheck-calculator), [gross-up](docs/paycheck-and-tax.md#gross-up-calculator), [overtime](docs/work-and-hours.md#overtime-calculator), [PTO payout](docs/paycheck-and-tax.md#pto-payout-calculator) |
| Personal finance | [paycheck change](docs/paycheck-and-tax.md#paycheck-change-calculator), [bonus tax](docs/paycheck-and-tax.md#bonus-tax-calculator), [raise](docs/work-and-hours.md#raise-calculator) |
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
| [Paycheck Calculator](docs/paycheck-and-tax.md#paycheck-calculator) | Take-home pay after federal, FICA and state taxes |
| [Income Tax Calculator](docs/paycheck-and-tax.md#income-tax-calculator) | Federal and state income tax for the year |
| [Bonus Tax Calculator](docs/paycheck-and-tax.md#bonus-tax-calculator) | How much of a bonus is withheld, by state |
| [Paycheck Change Calculator](docs/paycheck-and-tax.md#paycheck-change-calculator) | How a paycheck changes from this year to the next, by state |
| [W-4 Withholding Calculator](docs/paycheck-and-tax.md#w-4-withholding-calculator) | Fill out Form W-4 so withholding matches your tax |
| [Gross-Up Calculator](docs/paycheck-and-tax.md#gross-up-calculator) | Gross pay needed for a target net amount |
| [Severance Pay Tax Calculator](docs/paycheck-and-tax.md#severance-pay-tax-calculator) | Tax withheld from severance pay, by state |
| [PTO Payout Calculator](docs/paycheck-and-tax.md#pto-payout-calculator) | Unused vacation payout after tax, by state |
| [No Tax on Overtime Calculator](docs/paycheck-and-tax.md#no-tax-on-overtime-calculator) | The federal overtime deduction, 2025–2028 |
| [No Tax on Tips Calculator](docs/paycheck-and-tax.md#no-tax-on-tips-calculator) | The federal tips deduction, 2025–2028 |
| [1099 Tax Calculator](docs/paycheck-and-tax.md#1099-tax-calculator) | Self-employment tax and what to set aside |
| [Uber Driver Tax Calculator](docs/paycheck-and-tax.md#uber-driver-tax-calculator) | Rideshare and delivery taxes with mileage |
| [DoorDash Tax Calculator](docs/paycheck-and-tax.md#doordash-tax-calculator) | Dasher taxes: miles, tips and quarterly dates |
| [Quarterly Estimated Tax Calculator](docs/paycheck-and-tax.md#quarterly-estimated-tax-calculator) | Estimated tax payments and due dates |
| [Underpayment Penalty Calculator](docs/paycheck-and-tax.md#underpayment-penalty-calculator) | IRS penalty for late or missed quarterly payments |
| [Tax Refund Calculator](docs/paycheck-and-tax.md#tax-refund-calculator) | Your refund or what you owe at filing |

### Work and hours calculators

[Get the code for these](docs/work-and-hours.md)

| Calculator | What it shows |
|---|---|
| [Overtime Calculator](docs/work-and-hours.md#overtime-calculator) | Overtime pay with federal and state rules |
| [Minimum Wage by State](docs/work-and-hours.md#minimum-wage-by-state) | Current minimum wage in every state and the next increase |
| [Time Card Calculator](docs/work-and-hours.md#time-card-calculator) | Weekly hours with lunch breaks and overtime |
| [Hours Calculator](docs/work-and-hours.md#hours-calculator) | Hours and minutes between two times |
| [Hourly to Salary Calculator](docs/work-and-hours.md#hourly-to-salary-calculator) | Hourly wage to yearly, monthly and weekly pay |
| [Time and a Half Calculator](docs/work-and-hours.md#time-and-a-half-calculator) | 1.5× pay rate and overtime earnings |
| [Minutes to Decimal Hours Converter](docs/work-and-hours.md#minutes-to-decimal-hours-converter) | Minutes to decimal hours for payroll |
| [Military Time Converter](docs/work-and-hours.md#military-time-converter) | 24-hour time to 12-hour AM/PM and back |
| [PTO Calculator](docs/work-and-hours.md#pto-calculator) | Paid time off accrual per pay period |
| [PTO Hours to Days Calculator](docs/work-and-hours.md#pto-hours-to-days-calculator) | PTO hours to days for any shift |
| [PTO Optimizer](docs/work-and-hours.md#pto-optimizer) | The best days to take off this year |
| [Payroll Calendar](docs/work-and-hours.md#payroll-calendar) | Your paydays by month |
| [Raise Calculator](docs/work-and-hours.md#raise-calculator) | A raise in dollars, percent and take-home |
| [Job Offer Comparison Calculator](docs/work-and-hours.md#job-offer-comparison-calculator) | Two job offers after tax, by state |
| [Unemployment Calculator](docs/work-and-hours.md#unemployment-calculator) | Weekly unemployment pay in any state |
| [Paid Family and Maternity Leave Calculator](docs/work-and-hours.md#paid-family-and-maternity-leave-calculator) | Paid leave for a birth, family or illness, by state |

### Car and driving calculators

[Get the code for these](docs/cars-and-driving.md)

| Calculator | What it shows |
|---|---|
| [Car Sales Tax Calculator](docs/cars-and-driving.md#car-sales-tax-calculator) | Sales tax and fees on a car, by state |
| [Tax, Title and License Calculator](docs/cars-and-driving.md#tax-title-and-license-calculator) | Tax, title and registration on a car, by state |
| [Car Payment Calculator](docs/cars-and-driving.md#car-payment-calculator) | Monthly car payment with tax and fees included |
| [Car Loan Interest Deduction Calculator](docs/cars-and-driving.md#car-loan-interest-deduction-calculator) | The federal car loan interest deduction, 2025–2028 |
| [Mileage Reimbursement Calculator](docs/cars-and-driving.md#mileage-reimbursement-calculator) | IRS mileage rates: business, medical, charity |
| [Gas Cost Calculator](docs/cars-and-driving.md#gas-cost-calculator) | Fuel cost of a trip and cost per mile |
| [Massachusetts Car Excise Tax Calculator](docs/cars-and-driving.md#massachusetts-car-excise-tax-calculator) | Massachusetts motor vehicle excise bill |
| [Maine Car Excise Tax Calculator](docs/cars-and-driving.md#maine-car-excise-tax-calculator) | Maine motor vehicle excise tax by year |
| [Connecticut Car Tax Calculator](docs/cars-and-driving.md#connecticut-car-tax-calculator) | Connecticut car property tax by town |

### Trump Account calculators

[Get the code for these](docs/trump-accounts.md)

| Calculator | What it shows |
|---|---|
| [Trump Account Calculator](docs/trump-accounts.md#trump-account-calculator) | A child's Trump Account at 18 and later |
| [Dell $250 ZIP Code Check](docs/trump-accounts.md#dell-250-zip-code-check) | Whether a ZIP code qualifies for the Dell $250 and the Shotwell SpaceX share |
| [Trump Account Employer Finder](docs/trump-accounts.md#trump-account-employer-finder) | Search of employers that add money to Trump Accounts |
| [Trump Account Gift Finder](docs/trump-accounts.md#trump-account-gift-finder) | Which gifts a child can get, by birth year, state and ZIP code |
| [SpaceX Shares Calculator](docs/trump-accounts.md#spacex-shares-calculator) | What gifted SpaceX shares could be worth at 18 |
| [Trump Account vs 529 Calculator](docs/trump-accounts.md#trump-account-vs-529-calculator) | Trump Account, 529, Roth IRA and UTMA side by side |
| [Trump Account at 18 Calculator](docs/trump-accounts.md#trump-account-at-18-calculator) | What is left after tax when the money comes out |

The newest list is always on the [embed page](https://usa-calculators.com/embed/). Six calculators also come in [versions for a single state](docs/states.md), such as a paycheck calculator for Texas.

Building a tool or a plugin? [calculators.json](calculators.json) has the name, address, height and code of every calculator.

## Open data

[Tables by state](docs/data.md): minimum wage, overtime, final paycheck deadlines, vacation payout, breaks, taxes. They are kept current on our site, and the addresses stay the same.

## Where the numbers come from

The calculators use IRS, Social Security Administration, Department of Labor and state sources. See [how we calculate](https://usa-calculators.com/methodology/) and our [accuracy checks](https://usa-calculators.com/accuracy/). The results are estimates for planning, not tax or legal advice.

## Conditions

Keep the line under the calculator that names it and links to USA Calculators, and don't change the calculator or present it as your own. You may add `rel="nofollow"` to the link.

The code in this repository is under the [MIT license](LICENSE). The data is under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

Found a mistake or missing a calculator? Open an issue or [write to us](https://usa-calculators.com/contact/).
