# How to add a paycheck or tax calculator to WordPress

You don't need a plugin. The calculator goes into a post or a page as a block of HTML.

## Block editor

1. Open the post and click **+** where the calculator should appear.
2. Search for **Custom HTML** and add the block.
3. Paste the code of the calculator:

```html
<iframe src="https://usa-calculators.com/widget/paycheck-calculator/" title="Paycheck Calculator" width="100%" height="1800" loading="lazy" style="border:0;width:100%;max-width:760px"></iframe>
<p>Paycheck Calculator by <a href="https://usa-calculators.com/paycheck-calculator/">USA Calculators</a></p>
```

4. Click **Preview** in the block to see it, then update the post.

Codes for the other calculators: [paycheck and tax](paycheck-and-tax.md), [work and hours](work-and-hours.md), [cars](cars-and-driving.md), [Trump Accounts](trump-accounts.md). For one state, such as Texas, see [states](states.md).

## Classic editor

Switch from **Visual** to **Text**, paste the code, and save while you are still in **Text**.

## Elementor and other page builders

Use the **HTML** widget (Elementor) or the block named "Code", "HTML" or "Embed" in your builder.

## If the calculator disappears after you save

- **Your role doesn't allow HTML.** WordPress removes iframes when an author or contributor saves a post. An administrator or editor can paste the code instead.
- **You are on WordPress.com.** Some plans remove iframes from posts. Check whether your plan allows custom code.
- **A security plugin blocks frames.** Add `usa-calculators.com` to its allowed sites.

## The sidebar

Go to **Appearance → Widgets**, add a **Custom HTML** block and paste the code. The calculators fit a column of 320 pixels or more. Short ones work best there, such as [time and a half](work-and-hours.md#time-and-a-half-calculator) or [gross-up](paycheck-and-tax.md#gross-up-calculator).

[All calculators](../README.md) · [Other site builders](how-to-add.md)
