# How to add a calculator to your site

1. Pick a calculator in the [list](../README.md#calculators) and copy its code.
2. Paste the code where the calculator should appear.
3. Save the page and look at it on your phone and on your computer.

You can also choose the calculator, the state and the colors on the [embed page](https://usa-calculators.com/embed/) and copy the finished code there, with a live preview. All codes on one page: [embed code reference](https://usa-calculators.com/embed/docs/).

## Where to paste it

| Site builder | What to do |
|---|---|
| WordPress | Add a "Custom HTML" block and paste the code. [Full guide](wordpress.md) |
| Squarespace | Add a Code block, paste the code and turn off "Display Source" |
| Wix | Add → Embed code → Embed HTML, then paste the code |
| Webflow | Drag in an Embed element and paste the code |
| Ghost | Insert an HTML card and paste the code |
| Shopify, Blogger, Google Sites, Notion | See [site builders](site-builders.md) |
| Your own HTML | Paste the code into the page. See [examples/basic.html](../examples/basic.html) |
| React | Use [components/UsaCalculator.jsx](../components/UsaCalculator.jsx) |

## Let the height adjust by itself

The calculators get taller or shorter when a reader opens a section. Add `data-usacalc` to the iframe and this script once per page, and the frame follows:

```html
<script>
addEventListener("message",function(e){if(e.origin!=="https://usa-calculators.com"||!e.data||e.data.type!=="usacalc:height")return;var h=Math.min(6000,Math.max(300,Number(e.data.h)||0));document.querySelectorAll("iframe[data-usacalc]").forEach(function(f){if(f.contentWindow===e.source)f.style.height=h+"px"})});
</script>
```

Some editors remove scripts. The code in the lists works without one: the heights are set for a phone, so on a wide screen there is some empty space below the calculator. You can lower the number in `height`.

## Light or dark

The calculator follows the reader's device. To keep one look, add `?t=light` or `?t=dark` to the address:

```
https://usa-calculators.com/widget/paycheck-calculator/?t=dark
```

More about this, including sites with their own switch: [light, dark or automatic](light-and-dark.md).

## Start with your own example

Open the calculator on [usa-calculators.com](https://usa-calculators.com/), type your numbers and press "Embed" in its corner. The code you get opens with the same numbers. Readers can still change them.

## If something looks wrong

- **The code shows up as text.** You pasted it into a normal text block. Use the HTML block from the table above.
- **The frame is empty.** The site builder may block iframes from other sites. Look for "allowed domains" in its settings and add `usa-calculators.com`.
- **There is a scroll bar inside the calculator.** Raise the number in `height`, or add the script above.
- **Anything else:** [write to us](https://usa-calculators.com/contact/) or open an issue here.

[Back to the list](../README.md)
