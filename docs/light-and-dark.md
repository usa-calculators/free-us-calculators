# Light, dark or automatic

Every calculator comes in a light and a dark look. You choose with the address in the code.

| Look | Address ends with | What readers see |
|---|---|---|
| Automatic | nothing to add | Light or dark, the same as their device |
| Light | `?t=light` | Always light |
| Dark | `?t=dark` | Always dark |

<picture>
  <source media="(prefers-color-scheme: light)" srcset="../images/paycheck-calculator-light.png">
  <img alt="The paycheck calculator in the look of your device" src="../images/paycheck-calculator-dark.png" width="620">
</picture>

The picture above works like the automatic look: it changes with your device.

## Automatic

```html
<iframe src="https://usa-calculators.com/widget/paycheck-calculator/?by=0" title="Paycheck Calculator" width="100%" height="1600" loading="lazy" style="display:block;margin:0 auto;border:0;width:100%;max-width:760px;color-scheme:light dark"></iframe>
<p style="max-width:760px;margin:4px auto 24px;text-align:center;font:12px/1.5 system-ui,sans-serif;color:#767676">Calculated with <a href="https://usa-calculators.com/paycheck-calculator/" style="color:inherit;font-weight:600;text-decoration:underline">usa-calculators.com</a></p>
```

## Always light

Choose this when your site has only a light design.

```html
<iframe src="https://usa-calculators.com/widget/paycheck-calculator/?t=light&amp;by=0" title="Paycheck Calculator" width="100%" height="1600" loading="lazy" style="display:block;margin:0 auto;border:0;width:100%;max-width:760px;color-scheme:light"></iframe>
<p style="max-width:760px;margin:4px auto 24px;text-align:center;font:12px/1.5 system-ui,sans-serif;color:#767676">Calculated with <a href="https://usa-calculators.com/paycheck-calculator/" style="color:inherit;font-weight:600;text-decoration:underline">usa-calculators.com</a></p>
```

## Always dark

```html
<iframe src="https://usa-calculators.com/widget/paycheck-calculator/?t=dark&amp;by=0" title="Paycheck Calculator" width="100%" height="1600" loading="lazy" style="display:block;margin:0 auto;border:0;width:100%;max-width:760px;color-scheme:dark"></iframe>
<p style="max-width:760px;margin:4px auto 24px;text-align:center;font:12px/1.5 system-ui,sans-serif;color:#767676">Calculated with <a href="https://usa-calculators.com/paycheck-calculator/" style="color:inherit;font-weight:600;text-decoration:underline">usa-calculators.com</a></p>
```

## With other settings

Join them with `&`. Put `t` last or first, the order doesn't matter:

```
https://usa-calculators.com/widget/paycheck-calculator/ohio/?salary=75000&t=dark
```

## Your site has its own light and dark switch

Change the address when a reader presses your switch:

```js
function setCalculatorLook(look) { // "light" or "dark"
  document.querySelectorAll('iframe[src^="https://usa-calculators.com/widget/"]').forEach((frame) => {
    const url = new URL(frame.src);
    url.searchParams.set("t", look);
    frame.src = url.href;
  });
}
```

The calculator loads again after the change, so numbers that the reader typed go back to the starting ones. Call the function when the page opens too, so that the first look is right.

[All calculators](../README.md) · [All settings](settings.md)
