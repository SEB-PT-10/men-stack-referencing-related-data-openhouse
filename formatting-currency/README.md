<h1>
  <span class="headline">Open House</span>
  <span class="subhead">Format Prices in BHD</span>
</h1>

**Learning objective:** By the end of this lesson, students will be able to format a number for display without changing its stored value.

**Optional extension.** The database should continue storing `price` as a number.

Replace the price output on the index and show pages with:

```ejs
<%= listing.price.toLocaleString('en-BH', {
  style: 'currency',
  currency: 'BHD',
  minimumFractionDigits: 3,
  maximumFractionDigits: 3
}) %>
```

Remove the old literal `BHD` immediately before this expression, because the formatter supplies a currency label. The exact symbol placement can vary with the runtime's locale data.

## 🎓 You Do: Check three values

Try 450, 450.5, and 450.125. Confirm that all display with three decimal places. Inspect MongoDB and confirm that the stored value is still a number.
