<h1>
  <span class="headline">Open House</span>
  <span class="subhead">🎓 You Do 2 · Index</span>
</h1>

[Open House](../README.md) · [Exercise checklist](../listings/README.md) · [Optional data](../sample-properties/README.md)

**Learning objective:** By the end of this lesson, students will be able to show an empty state or a row of listing cards.

## 1. Build the screen first

- In `views/listings/index.ejs`, include the shared head and nav. Use `../partials/` from this folder.
- Add `<main>` and the heading **Homes for sale**.
- In the navbar, put a **Listings** link after the brand and before the `if`. Everyone can open `/listings`.
- In Home, add **Browse listings** just after `</header>`.

<details>
<summary><strong>💡 View the first screen and links</strong></summary>

**`views/listings/index.ejs`**

```html
<%- include('../partials/head') %>
<body>
  <%- include('../partials/nav') %>
  <main>
    <h1>Homes for sale</h1>
  </main>
</body>
</html>
```

**`views/partials/nav.ejs`**

```html
<a href="/listings">Listings</a>
```

**`views/home.ejs`**

```html
<p><a href="/listings">Browse listings</a></p>
```

</details>

## 2. Send the array

- In `controllers/listings.js`, write an async `index` function below the model import you already have. Use `Listing.find()`. Call the array `allListings`.
- Render `listings/index.ejs`. Pass the array and export `index`.
- In `server.js`, require the controller as `listingsCtrl` beside `authCtrl`. Connect `GET /listings`.

<details>
<summary><strong>💡 View the controller and route</strong></summary>

**`controllers/listings.js`**

```javascript
const Listing = require('../models/listing')

const index = async (req, res) => {
  const allListings = await Listing.find()
  res.render('listings/index.ejs', { allListings })
}

module.exports = {
  index
}
```

Add the import near the top of `server.js`.

```javascript
const listingsCtrl = require('./controllers/listings')
```

Add this line in the routes section.

```javascript
app.get('/listings', listingsCtrl.index)
```

</details>

**Check** the Listings link. Look for `GET /listings 200` in the terminal.

## 3. Turn each document into a card

- If the array is empty, show **No listings yet.**
- Add a `div` with class `cards`. Inside it, use `allListings.forEach`. Call each item `listing`.
- Each home gets an `article`. Show the photo when it has a URL. Otherwise show **Photo coming soon**.
- Put the size and `m²` in a paragraph with class `badge`. Add the city as an `h2`, then the address and price in BHD.

<details>
<summary><strong>💡 View the complete Index page</strong></summary>

**`views/listings/index.ejs`**

```html
<%- include('../partials/head') %>
<body>
  <%- include('../partials/nav') %>
  <main>
    <h1>Homes for sale</h1>
    <% if (allListings.length === 0) { %>
      <p>No listings yet.</p>
    <% } %>
    <div class="cards">
      <% allListings.forEach((listing) => { %>
        <article>
          <% if (listing.image) { %>
            <img src="<%= listing.image %>" alt="Property in <%= listing.city %>">
          <% } else { %>
            <p>Photo coming soon</p>
          <% } %>
          <p class="badge"><%= listing.size %> m²</p>
          <h2><%= listing.city %></h2>
          <p><%= listing.streetAddress %></p>
          <p><strong><%= listing.price %> BHD</strong></p>
        </article>
      <% }) %>
    </div>
  </main>
</body>
</html>
```

</details>

## 4. Add the card rules

Use these exact selectors in `public/style.css`. Keep your own palette.

| Selector | Rules to add |
| --- | --- |
| `.cards` | Flex row, wrap, medium gap |
| `article` | Medium padding, surface, thin border, shared radius |
| `.cards article` | Width of `21rem` with a maximum of `100%` |
| `article img` | Block, full width, height `13rem`, crop with `object-fit: cover`, round the corners, medium bottom margin |
| `.badge` | Inline block, accent background, bold dark text, small padding, rounded corners |

`object-fit: cover` lets the browser crop a photo to fill its box without stretching it. `inline-block` lets the badge fit its text.

<details>
<summary><strong>💡 View the CSS rules</strong></summary>

```css
.cards {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-md);
}

article {
  padding: var(--space-md);
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius);
}

.cards article {
  width: 21rem;
  max-width: 100%;
}

article img {
  display: block;
  width: 100%;
  height: 13rem;
  object-fit: cover;
  border-radius: 0.5rem;
  margin-bottom: var(--space-md);
}

.badge {
  display: inline-block;
  background: var(--color-accent);
  color: var(--color-text);
  font-weight: bold;
  padding: var(--space-xs) var(--space-sm);
  border-radius: var(--radius);
}
```

</details>

**Check** the empty page now. Leave the loop in place. You will see the cards after you create a listing.

---

← [🎓 You Do 1 · Model and files](../listing-model/README.md)   ·   [All lessons](../README.md)   ·   [🎓 You Do 3 · New and Create](../listing-create/README.md) →
