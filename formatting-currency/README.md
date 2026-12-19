<h1>
  <span class="headline">Open House</span>
  <span class="subhead">Formatting currency</span>
</h1>

[Open House](../README.md)

**Learning objective:** By the end of this lesson, students will be able to use one formatter in two views while keeping price numeric.

A buyer can read **BHD 87,500.000** more easily than **87500**. The Edit form still needs a plain number. We can keep one numeric price in MongoDB and change how it appears on screen.

## 1. Try it in the browser console

```javascript
const priceFormatter = new Intl.NumberFormat('en-BH', {
  style: 'currency',
  currency: 'BHD'
})

console.log(priceFormatter.format(87500))
console.log(priceFormatter.format(90000.125))
```

`Intl.NumberFormat` is built into JavaScript. `en-BH` asks for English formatting for Bahrain. `BHD` sets the currency to Bahraini dinars. The default currency format includes three decimal places. Spacing can vary by environment.

## 2. Format the price on Show

In `views/listings/show.ejs` replace the heading that displays the price. Remove the old `BHD` after the EJS tag. The formatter supplies it.

```html
<h2><%= priceFormatter.format(foundListing.price) %></h2>
```

## 3. Share a formatter

In `server.js` above the first route add these lines. Then reload Show.

```javascript
const priceFormatter = new Intl.NumberFormat('en-BH', {
  style: 'currency',
  currency: 'BHD'
})
app.locals.priceFormatter = priceFormatter
```

`app.locals` makes one shared value available to every view. This formatter stays the same for all visitors. The starter uses `res.locals.user` for a value that can change with each request.

**Keep New and Edit numeric.** A browser number input expects values like `90000.125`. A formatted currency string belongs in the text on the page. For an app that actually charges money, plan exact arithmetic, for example by storing whole fils.

## 🎓 You Do

Update the price paragraph in `views/listings/index.ejs`. In the loop the variable is `listing`. On Show it is `foundListing`.

<details>
<summary><strong>💡 View the Index solution</strong></summary>

```html
<p><strong><%= priceFormatter.format(listing.price) %></strong></p>
```

</details>

Edit a home and save `90000.125`. Check Index, Show and Edit. Expect the same amount in all three places. Compass should still show a number.

![Completed property page with the formatted price, owner badge, favorite count and an embedded question](../assets/property.png)

## Final walkthrough

| As… | Try… | Expect… |
| --- | --- | --- |
| A guest | Open Index and Show | Public details and questions |
| Fatima | Create and edit a home | Your listing badge, new price and the same ID |
| Sara | Open Fatima's Edit URL | An alert and no changes |
| Sara | Save the home and ask about parking | A Dashboard link and a question with your name |
| Fatima | Read the question | Sara's name, plus your own Edit and Delete controls |
| Sara | Remove the favorite | Your Dashboard updates and the question remains |
| Fatima | Delete a disposable listing with a test question | The listing and its questions disappear. Both accounts remain |

Check one narrow window and one wide window. Use Tab to reach the main controls. Make sure the links wrap, the photos stay in their cards and the active control has a visible outline.

```bash
git status
git add .
git commit -m "Connect owners, favorites and questions and format BHD prices"
```

---

← [Questions inside a listing](../questions/README.md)   ·   [All lessons](../README.md)   ·   [Reference materials](../references/README.md) →
