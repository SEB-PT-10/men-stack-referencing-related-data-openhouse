<h1>
  <span class="headline">Open House</span>
  <span class="subhead">Build the Edit Page</span>
</h1>

**Learning objective:** By the end of this lesson, students will be able to reuse the new form to display an owner-only edit form with existing values.

## 1. Add the controller

Add to `controllers/listings.js`:

```javascript
const edit = async (req, res, next) => {
  try {
    const listing = await Listing.findById(req.params.listingId)

    if (!listing) {
      return res.status(404).render('error.ejs', {
        errorMessage: 'We could not find that listing.'
      })
    }

    if (!listing.owner.equals(req.session.user._id)) {
      return res.status(403).render('error.ejs', {
        errorMessage: 'You can only edit your own listings.'
      })
    }

    res.render('listings/edit.ejs', {
      listingId: listing._id,
      formData: listing,
      errorMessage: ''
    })
  } catch (error) {
    next(error)
  }
}
```

We check permission before displaying the form. `formData` now contains the existing listing instead of blank strings.

Add `edit: edit` to the exports. Add to `server.js`:

```javascript
app.get('/listings/:listingId/edit', isSignedIn, listingsCtrl.edit)
```

## 2. Copy the form

Run:

```bash
cp views/listings/new.ejs views/listings/edit.ejs
```

In the copy:

1. Change the heading to Edit Listing.
2. Change the action to `/listings/<%= listingId %>?_method=PUT`.
3. Change the button text to Save Changes.
4. Keep the input names, value attributes, error partial, and loading state.

<details>
<summary>💡 View the completed edit page</summary>


```ejs
<%- include('../partials/head') %>
<body>
  <%- include('../partials/navbar') %>
  <main class="container container-small">
    <section class="card">
      <h1>Edit Listing</h1>
      <%- include('../partials/error-message') %>
      <form action="/listings/<%= listingId %>?_method=PUT" method="POST" class="loading-form">
        <label for="street-address">Street Address</label>
        <input type="text" id="street-address" name="streetAddress" value="<%= formData.streetAddress %>" required>
        
        <label for="city">City</label>
        <input type="text" id="city" name="city" value="<%= formData.city %>" required>
        
        <label for="price">Price (BHD)</label>
        <input type="number" id="price" name="price" value="<%= formData.price %>" min="0" step="0.001" required>
        
        <label for="size">Size (m²)</label>
        <input type="number" id="size" name="size" value="<%= formData.size %>" min="0" step="0.01" required>
        <button type="submit">Save Changes</button>

        <p class="loading-message" role="status" hidden>
          <span class="spinner" aria-hidden="true"></span>
          Saving listing…
        </p>
      </form>
    </section>
    <p><a href="/listings">Back to Listings</a></p>
  </main>
</body>
</html>
```

</details>

## 🎓 You Do: Add the edit link

Inside the owner-only `row` on the show page, add a link before the delete form:

```ejs
<a href="/listings/<%= listing._id %>/edit" class="btn">Edit Listing</a>
```

Open it as the owner and check all four values. Sign in as another user and enter the edit URL directly. Expect a 403 response.

The PUT action will start working in the next section. The existing CSS and loading script already support this copied form.
