# Open data: US pay rules by state

These tables have one row for each state and DC. They live on usa-calculators.com and change when the rules change, so the address always gives the current version.

| Table | File |
|---|---|
| Minimum wage and tipped wage | [minimum-wage-by-state.csv](https://usa-calculators.com/minimum-wage/minimum-wage-by-state.csv) |
| Overtime rules: weekly, daily, double time | [overtime-rules-by-state.csv](https://usa-calculators.com/overtime-calculator/overtime-rules-by-state.csv) |
| Final paycheck deadlines | [final-paycheck-laws-by-state.csv](https://usa-calculators.com/guides/final-paycheck-laws-by-state/final-paycheck-laws-by-state.csv) |
| Unused vacation payout | [pto-payout-laws-by-state.csv](https://usa-calculators.com/guides/pto-payout-laws-by-state/pto-payout-laws-by-state.csv) |
| Meal and rest breaks | [meal-and-rest-break-laws-by-state.csv](https://usa-calculators.com/guides/meal-and-rest-break-laws-by-state/meal-and-rest-break-laws-by-state.csv) |
| Hourly wage needed for a one-bedroom rent, against the median and minimum wage | [wage-needed-for-rent-by-state.csv](https://usa-calculators.com/hourly-to-salary-calculator/wage-needed-for-rent-by-state.csv) |
| Take-home pay at several salaries | [take-home-by-state.csv](https://usa-calculators.com/paycheck-calculator/take-home-by-state.csv) |
| State income tax | [state-income-tax-by-state.csv](https://usa-calculators.com/income-tax-calculator/state-income-tax-by-state.csv) |
| Car sales tax and fees | [car-sales-tax-by-state.csv](https://usa-calculators.com/car-sales-tax-by-state.csv) |

## Google Sheets

Put this in an empty cell. The sheet loads the table and refreshes it from time to time.

```
=IMPORTDATA("https://usa-calculators.com/minimum-wage/minimum-wage-by-state.csv")
```

## Excel

**Data → From Web**, paste the address of a file, then **Load**. To get the newest numbers later, press **Refresh All**.

## License

[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/): use the tables for anything, and credit "USA Calculators, usa-calculators.com".

[All calculators](../README.md)
