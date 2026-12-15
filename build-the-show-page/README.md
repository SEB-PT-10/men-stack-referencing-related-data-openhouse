<h1>
  <span class="headline">Open House</span>
  <span class="subhead">Build the Show Page</span>
</h1>

**Learning objective:** By the end of this lesson, students will be able to find one listing and handle a missing result before displaying its details.

## 1. Add the controller and route

Add `show` above the export object in `controllers/listings.js`:

```javascript
const show = async (req, res, next) => {
  try {
    const listing = await Listing.findById(req.params.listingId)
      .populate('owner')

    if (!listing) {
      return res.status(404).render('error.ejs', {
        errorMessage: 'We could not find that listing.'
      })
    }

    let isOwner = false
    if (listing.owner) {
      isOwner = listing.owner._id.equals(req.session.user._id)
    }

    res.render('listings/show.ejs', {
      listing: listing,
      isOwner: isOwner
    })
  } catch (error) {
    next(error)
  }
}
```

Add `show: show` to the export object. Add the following route **below** `/listings/new` and **above** the final error handlers:

```javascript
app.get('/listings/:listingId', isSignedIn, listingsCtrl.show)
```

A valid ID can refer to a listing that no longer exists. `findById()` then returns `null`. It does not throw an error just because there is no match, so we check `!listing` ourselves.

We use `equals()` to compare the owner's ObjectId with the ID stored in the session.

## 2. Add the view

Run:

```bash
touch views/listings/show.ejs
```

Add:

```ejs
<%- include('../partials/head') %>
<body>
  <%- include('../partials/navbar') %>
  <main class="container">
    <p><a href="/listings">Back to Listings</a></p>
    <article class="card">
      <h1><%= listing.streetAddress %></h1>
      <p>City: <%= listing.city %></p>
      <p>Price: BHD <%= listing.price %></p>
      <p>Size: <%= listing.size %> m²</p>

      <% if (listing.owner) { %>
        <p>Listed by <%= listing.owner.username %></p>
      <% } else { %>
        <p>Owner unavailable</p>
      <% } %>

      <% if (isOwner) { %>
        <p>You own this listing.</p>
      <% } %>
    </article>
  </main>
</body>
</html>
```

The detail page reuses `container` and `card`. No new CSS is needed.

## 🎓 You Do: Connect the cards

Inside each listing card on the index page, add a View Details link. Include that listing's ID in the URL.

<details>
<summary>💡 View solution</summary>


```ejs
<a href="/listings/<%= listing._id %>" class="btn">View Details</a>
```

</details>

Test a real listing, then visit `/listings/not-an-id`. Finally, try a correctly shaped ID that is not in your collection, such as `/listings/000000000000000000000000` after checking that it is absent. Both missing cases should show 404 responses.
