<h1>
  <span class="headline">Open House</span>
  <span class="subhead">🎓 You Do 5 · Edit and Update</span>
</h1>

[Open House](../README.md) · [Exercise checklist](../listings/README.md) · [Optional data](../sample-properties/README.md)

**Learning objective:** By the end of this lesson, students will be able to load an existing listing into a form and update that same document.

## 1. Start with the link and form

- Put **Edit listing** inside the Show article after the price. Link to the current listing's URL followed by `/edit`.
- Copy `new.ejs` into `edit.ejs`. Change the heading and button text.
- Keep `class="panel"` and the same labels, IDs and names. No new CSS is needed.
- Fill each `value` from `foundListing`. A placeholder alone will leave the input empty.
- Send `POST` to the current listing's URL with `?_method=PUT` at the end.

<details>
<summary><strong>💡 View the Edit link and form</strong></summary>

**`views/listings/show.ejs`**

```html
<a href="/listings/<%= foundListing._id %>/edit">Edit listing</a>
```

**`views/listings/edit.ejs`**

```html
<%- include('../partials/head') %>
<body>
  <%- include('../partials/nav') %>
  <main>
    <h1>Edit listing</h1>
    <form class="panel" action="/listings/<%= foundListing._id %>?_method=PUT" method="POST">
      <label for="street-address">Street address</label>
      <input id="street-address" name="streetAddress" type="text" required
        value="<%= foundListing.streetAddress %>">

      <label for="city">City</label>
      <input id="city" name="city" type="text" required
        value="<%= foundListing.city %>">

      <label for="price">Price (BHD)</label>
      <input id="price" name="price" type="number" min="0" step="0.001" required
        value="<%= foundListing.price %>">

      <label for="size">Size (m²)</label>
      <input id="size" name="size" type="number" min="1" required
        value="<%= foundListing.size %>">

      <label for="image">Photo URL (optional)</label>
      <input id="image" name="image" type="url"
        value="<%= foundListing.image %>">

      <button type="submit">Save changes</button>
    </form>
  </main>
</body>
</html>
```

</details>

## 2. Fetch the current values

In `edit`, find the listing by ID. Reuse your missing-listing check. Render `listings/edit.ejs` and pass `foundListing`. Export the function and connect the Edit route.

<details>
<summary><strong>💡 View the Edit action</strong></summary>

**`controllers/listings.js`**

```javascript
const edit = async (req, res) => {
  const foundListing = await Listing.findById(req.params.listingId)
  if (!foundListing) {
    return res.status(404).render('error.ejs', {
      message: 'Listing unavailable.'
    })
  }
  res.render('listings/edit.ejs', { foundListing })
}

module.exports = {
  index,
  showNewForm,
  create,
  show,
  edit
}
```

**`server.js`**

```javascript
app.get('/listings/:listingId/edit', listingsCtrl.edit)
```

</details>

**Check** the form before saving. Confirm that all five values match the property, including an empty photo field if you left it blank.

## 3. Save the changes

- Build `listingData` with the same five fields as Create.
- Use `Listing.findByIdAndUpdate` with the route ID, the new values and `{ runValidators: true }`. This asks Mongoose to check the updated fields against the schema.
- Handle a missing record. Redirect to **Show** using the ID from the URL.
- Export `update`. Connect `PUT /listings/:listingId`.

<details>
<summary><strong>💡 View the Update action</strong></summary>

**`controllers/listings.js`**

```javascript
const update = async (req, res) => {
  const listingData = {
    streetAddress: req.body.streetAddress,
    city: req.body.city,
    price: req.body.price,
    size: req.body.size,
    image: req.body.image
  }
  const updatedListing = await Listing.findByIdAndUpdate(
    req.params.listingId, listingData, { runValidators: true }
  )
  if (!updatedListing) {
    return res.status(404).render('error.ejs', {
      message: 'Listing unavailable.'
    })
  }
  res.redirect(`/listings/${req.params.listingId}`)
}

module.exports = {
  index,
  showNewForm,
  create,
  show,
  edit,
  update
}
```

**`server.js`**

```javascript
app.put('/listings/:listingId', listingsCtrl.update)
```

</details>

**Check** one price change. For example, change `87500` to `90000.125`. The Show URL should keep the same ID. Confirm the new value on Index. Clear a photo URL, save again and look for **Photo coming soon**. Only one document should have changed.

---

← [🎓 You Do 4 · Show](../listing-show/README.md)   ·   [All lessons](../README.md)   ·   [🎓 You Do 6 · Delete](../listing-delete/README.md) →
