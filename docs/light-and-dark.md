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
<iframe src="https://usa-calculators.com/widget/paycheck-calculator/" title="Paycheck Calculator" width="100%" height="1850" loading="lazy" style="border:0;width:100%;max-width:760px"></iframe>
<p>Paycheck Calculator by <a href="https://usa-calculators.com/paycheck-calculator/">USA Calculators</a></p>
```

## Always light

Choose this when your site has only a light design.

```html
<iframe src="https://usa-calculators.com/widget/paycheck-calculator/?t=light" title="Paycheck Calculator" width="100%" height="1850" loading="lazy" style="border:0;width:100%;max-width:760px"></iframe>
<p>Paycheck Calculator by <a href="https://usa-calculators.com/paycheck-calculator/">USA Calculators</a></p>
```

## Always dark

```html
<iframe src="https://usa-calculators.com/widget/paycheck-calculator/?t=dark" title="Paycheck Calculator" width="100%" height="1850" loading="lazy" style="border:0;width:100%;max-width:760px"></iframe>
<p>Paycheck Calculator by <a href="https://usa-calculators.com/paycheck-calculator/">USA Calculators</a></p>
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
