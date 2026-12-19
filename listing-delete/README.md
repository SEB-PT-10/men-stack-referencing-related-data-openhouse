<h1>
  <span class="headline">Open House</span>
  <span class="subhead">🎓 You Do 6 · Delete</span>
</h1>

[Open House](../README.md) · [Exercise checklist](../listings/README.md) · [Optional data](../sample-properties/README.md)

**Learning objective:** By the end of this lesson, students will be able to send a DELETE request from a form and remove exactly one document.

## 1. Add the controls

Inside `views/listings/show.ejs`, wrap the Edit link and a new form in a `div` with class `actions`. The form uses `POST`. Include the listing ID and `?_method=DELETE` in its action.

Add a submit button with the class `delete-button` and text **Delete listing**. The ID is already in the URL, so this form needs no input.

<details>
<summary><strong>💡 View the Show controls</strong></summary>

```html
<div class="actions">
  <a href="/listings/<%= foundListing._id %>/edit">Edit listing</a>
  <form action="/listings/<%= foundListing._id %>?_method=DELETE" method="POST">
    <button class="delete-button" type="submit">Delete listing</button>
  </form>
</div>
```

</details>

## 2. Make Delete easy to spot

Append the following rules to `public/style.css`.

- `.actions` uses Flexbox, centered items, wrapping and a medium gap.
- `.delete-button` uses the danger color as its background.
- `.delete-button:hover` uses the dark text color as its background.

Keep the shared padding, shape and focus styles from `button`.

<details>
<summary><strong>💡 View the CSS rules</strong></summary>

```css
.actions {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: var(--space-md);
}

.delete-button {
  background: var(--color-danger);
}

.delete-button:hover {
  background: var(--color-text);
}
```

</details>

## 3. Finish CRUD

Use `Listing.findByIdAndDelete` in `deleteListing`. Check for a missing listing. Redirect to Index after a successful delete. Export the function and connect `DELETE /listings/:listingId`.

<details>
<summary><strong>💡 View the Delete action</strong></summary>

**`controllers/listings.js`**

```javascript
const deleteListing = async (req, res) => {
  const deletedListing = await Listing.findByIdAndDelete(req.params.listingId)
  if (!deletedListing) {
    return res.status(404).render('error.ejs', {
      message: 'Listing unavailable.'
    })
  }
  res.redirect('/listings')
}

module.exports = {
  index,
  showNewForm,
  create,
  show,
  edit,
  update,
  deleteListing
}
```

**`server.js`**

```javascript
app.delete('/listings/:listingId', listingsCtrl.deleteListing)
```

</details>

## 4. Check your work before adding middleware

1. Create one disposable home and save its Show URL.
2. Edit its size. Make sure you still have the same number of cards.
3. Delete that home. Check that every other card is still there.
4. Reopen the saved URL. You should see **Listing unavailable.**
5. Confirm you have all seven routes, then continue to Part 7.

<details>
<summary><strong>💡 Compare all seven routes before protection</strong></summary>

**`server.js`**

```javascript
app.get('/listings', listingsCtrl.index)
app.get('/listings/new', listingsCtrl.showNewForm)
app.post('/listings', listingsCtrl.create)
app.get('/listings/:listingId', listingsCtrl.show)
app.get('/listings/:listingId/edit', listingsCtrl.edit)
app.put('/listings/:listingId', listingsCtrl.update)
app.delete('/listings/:listingId', listingsCtrl.deleteListing)
```

</details>

---

← [🎓 You Do 5 · Edit and Update](../listing-update/README.md)   ·   [All lessons](../README.md)   ·   [🎓 You Do 7 · Protect the routes](../listing-access/README.md) →
