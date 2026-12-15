<h1>
  <span class="headline">Open House</span>
  <span class="subhead">Display Listings and Their Owners</span>
</h1>

**Learning objective:** By the end of this lesson, students will be able to use populate to display referenced owner information in a card grid.

We have saved listings. Now we will display them.

## 1. Read the listings

Replace `index` in `controllers/listings.js` with:

```javascript
const index = async (req, res, next) => {
  try {
    const listings = await Listing.find().populate('owner')
    res.render('listings/index.ejs', { listings: listings })
  } catch (error) {
    next(error)
  }
}
```

A listing stores only its owner's ID. `populate('owner')` uses that reference to load the related User document for this query result.

| Before population | After population |
| --- | --- |
| `listing.owner` is an ID | `listing.owner` contains the User document |
| We cannot read its username | We can read `listing.owner.username` |

Population changes the query result. The listing in MongoDB still stores the owner reference.

## 2. Render the list

Replace `views/listings/index.ejs` with:

```ejs
<%- include('../partials/head') %>
<body>
  <%- include('../partials/navbar') %>
  <main class="container">
    <h1>Property Listings</h1>
    <a href="/listings/new" class="btn">Add Listing</a>

    <% if (listings.length === 0) { %>
      <p>No listings yet. Add the first one.</p>
    <% } else { %>
      <ul class="grid-3">
        <% listings.forEach((listing) => { %>
          <li class="card">
            <h2><%= listing.streetAddress %></h2>
            <p><%= listing.city %></p>
            <p>BHD <%= listing.price %></p>
            <% if (listing.owner) { %>
              <p>Listed by <%= listing.owner.username %></p>
            <% } else { %>
              <p>Owner unavailable</p>
            <% } %>
          </li>
        <% }) %>
      </ul>
    <% } %>
  </main>
</body>
</html>
```

The owner check lets the page display an old listing even if its referenced User document has been removed.

## 3. Add the grid styles

Append to `public/style.css`:

```css
/* LISTING CARDS */
.grid-3 {
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  gap: 1rem;
  list-style: none;
  padding: 0;
}

.grid-3 .card {
  min-width: 0;
  overflow-wrap: anywhere;
}

@media (max-width: 700px) {
  .grid-3 {
    grid-template-columns: 1fr;
  }
}
```

The `card` style already exists. The new `grid-3` class arranges those cards and removes the list bullets. The media query changes the grid to one column on small screens.

## 🎓 You Do: Check ownership and layout

Create a listing with a second account. Confirm that each card displays the correct owner. Resize the browser and check the single-column layout. Explain why the username comes from the User document rather than the listing form.
