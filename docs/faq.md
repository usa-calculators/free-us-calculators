# Questions and answers

## Is there a free paycheck calculator I can put on my website?

Yes. Copy this code into the HTML of your page. It covers federal tax, Social Security, Medicare and state tax in all 50 states and DC.

```html
<iframe src="https://usa-calculators.com/widget/paycheck-calculator/?by=0" title="Paycheck Calculator" width="100%" height="1600" loading="lazy" style="display:block;margin:0 auto;border:0;width:100%;max-width:760px;color-scheme:light dark"></iframe>
<p style="max-width:760px;margin:4px auto 24px;text-align:center;font:12px/1.5 system-ui,sans-serif;color:#767676">Calculated with <a href="https://usa-calculators.com/paycheck-calculator/" style="color:inherit;font-weight:600;text-decoration:underline">usa-calculators.com</a></p>
```

## Can I use the calculators on a commercial site?

Yes. Blogs, newsrooms, payroll companies, car dealers and staffing agencies can all use them for free. Keep the line under the calculator that links to USA Calculators.

## Do I need an account or an API key?

No. Copy the code and paste it.

## Can I show only one state?

Yes, for six calculators: paycheck, income tax, bonus tax, overtime, minimum wage and car sales tax. The unemployment and paid leave calculators have versions for some states so far. See [states](states.md).

## Who updates the tax rates?

We do. The calculator on your page loads from usa-calculators.com, so it changes when the rules change. You don't replace the code every year.

## What happens to the numbers my readers type?

They stay in the reader's browser. Salaries and other inputs are not sent to us or to you.

## Are there ads inside?

No. The frame holds only the calculator; one short line under it names the source.

## Will it slow down my page?

The code has `loading="lazy"`, so the calculator loads when a reader scrolls close to it.

## Will it work on phones?

Yes. The width follows your page, from about 320 pixels up.

## Can I change the colors?

You can choose light, dark, or the reader's own setting. See [light, dark or automatic](light-and-dark.md).

## Can the calculator open with my example?

Yes. Enter your numbers on [usa-calculators.com](https://usa-calculators.com/), press "Embed" in the corner of the calculator and copy the code from there.

## How do I know the results are right?

Federal withholding uses the percentage method in IRS Publication 15-T. State withholding follows each state's published formulas. Our [accuracy page](https://usa-calculators.com/accuracy/) compares the results with the states' own methods, line by line. The results are estimates, not tax advice.

## May I host the calculators on my own server?

No, please use the code. A copy would stop getting the new rates. The [data files](data.md) are different: you can download and reuse them under CC BY 4.0.

[All calculators](../README.md)
