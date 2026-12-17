# Settings

Settings go at the end of the frame address, after `?`. Join several with `&`. Readers can still change every field.

```
https://usa-calculators.com/widget/paycheck-calculator/?state=ohio&salary=75000
```

## For every calculator

| Setting | Values | Without it |
|---|---|---|
| `t` | `light`, `dark` | Follows the reader's device. See [light and dark](light-and-dark.md) |

## Paycheck calculator

| Setting | Values | Example |
|---|---|---|
| `state` | State name with hyphens, see [the list](states.md#state-names-for-the-address) | `state=new-york` |
| `payType` | `salary`, `hourly` | `payType=hourly` |
| `salary` | Dollars a year | `salary=75000` |
| `rate` | Dollars an hour | `rate=25` |
| `hours` | Hours a week | `hours=40` |
| `period` | `weekly`, `biweekly`, `semimonthly`, `monthly` | `period=weekly` |
| `status` | `single`, `mfj` (married filing jointly), `hoh` (head of household) | `status=mfj` |
| `year` | A tax year from the switch in the calculator. Without it, the calculator picks the year itself | `year=2027` |

An hourly worker in Texas:

```
https://usa-calculators.com/widget/paycheck-calculator/texas/?payType=hourly&rate=25&hours=40
```

For one state, `/widget/paycheck-calculator/ohio/` is better than `?state=ohio`: the calculator's title names the state too.

## Other calculators

You don't need to know the names of the fields. Enter your numbers on [usa-calculators.com](https://usa-calculators.com/) and press **Embed** in the corner of the calculator. The code you get has them in the address.

## Size

- **Width:** the calculator fills the space it gets, from about 320 pixels. The code stops it at 760 pixels. Change `max-width` if your column is wider.
- **Height:** the number in `height` suits a phone. With [the small script](how-to-add.md#let-the-height-adjust-by-itself) the frame follows the content.

For your own script: the frame sends the page `{ type: "usacalc:height", h: 1440 }`, where `h` is the height in pixels. Check that `event.origin` is `https://usa-calculators.com`.

## Content security policy

If your site sends this header, allow the frame:

```
Content-Security-Policy: frame-src https://usa-calculators.com
```

[All calculators](../README.md) · [Questions and answers](faq.md)
