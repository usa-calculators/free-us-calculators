# Use the state data in Google Sheets, Python or JavaScript

The [data](../data/README.md) folder has four CSV files with one row for each state and DC. You can read them straight from GitHub.

The address of a file:

```
https://raw.githubusercontent.com/usa-calculators/free-us-calculators/main/data/minimum_wage.csv
```

Change the last part for the others: `overtime_rules.csv`, `final_paycheck_deadlines.csv`, `vacation_breaks_paydays.csv`.

## Google Sheets

Put this in an empty cell. The sheet loads the table and refreshes it from time to time.

```
=IMPORTDATA("https://raw.githubusercontent.com/usa-calculators/free-us-calculators/main/data/minimum_wage.csv")
```

## Excel

**Data → From Web**, paste the address, then **Load**.

## Python

```python
import pandas as pd

url = "https://raw.githubusercontent.com/usa-calculators/free-us-calculators/main/data/minimum_wage.csv"
wages = pd.read_csv(url)

# States with a raise on January 1, 2027
up = wages[wages["next_effective_date"] == "2027-01-01"]
print(up[["state", "minimum_wage_usd", "next_minimum_wage_usd"]])
```

## JavaScript

```js
const url = "https://raw.githubusercontent.com/usa-calculators/free-us-calculators/main/calculators.json";
const calculators = await (await fetch(url)).json();

// The code of every work and hours calculator
console.log(calculators.filter((c) => c.topic === "Work and hours").map((c) => c.code));
```

## Reading the columns

- Amounts are in US dollars, without the dollar sign.
- Dates are written as year-month-day.
- An empty cell means that the state has no such rule, or that the next rate is not set yet.
- `source_url` leads to the official page.

## License

[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/): use it for anything, and credit "USA Calculators, usa-calculators.com".

[All calculators](../README.md)
