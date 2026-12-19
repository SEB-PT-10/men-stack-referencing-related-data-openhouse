<h1>
  <span class="headline">Open House</span>
  <span class="subhead">🎓 You Do 4 · Show</span>
</h1>

[Open House](../README.md) · [Exercise checklist](../listings/README.md) · [Optional data](../sample-properties/README.md)

**Learning objective:** By the end of this lesson, students will be able to load one listing from a URL parameter and display its details.

## 1. Make one link per card

In `views/listings/index.ejs`, add **View details** just before `</article>`. Build the URL with the current `listing._id`. Here is the target after you add the link and sign in.

![Three cards with size badges, price and a View details link](../assets/cards.png)

## 2. Build Show

In `views/listings/show.ejs`, include the shared partials and `main`. Add an **All listings** link above one `article`. Use `foundListing` for the city, street address, photo, size badge and price. Include the missing-photo message.

<details>
<summary><strong>💡 View the link and Show page</strong></summary>

**`views/listings/index.ejs`**

```html
<a href="/listings/<%= listing._id %>">View details</a>
```

**`views/listings/show.ejs`**

```html
<%- include('../partials/head') %>
<body>
  <%- include('../partials/nav') %>
  <main>
    <p><a href="/listings">All listings</a></p>
    <article>
      <h1><%= foundListing.city %></h1>
      <p><%= foundListing.streetAddress %></p>
      <% if (foundListing.image) { %>
        <img src="<%= foundListing.image %>" alt="Property in <%= foundListing.city %>">
      <% } else { %>
        <p>Photo coming soon</p>
      <% } %>
      <p class="badge"><%= foundListing.size %> m²</p>
      <h2><%= foundListing.price %> BHD</h2>
    </article>
  </main>
</body>
</html>
```

</details>

## 3. Let visitors see the whole photo

Append two rules to `public/style.css`. Limit `main > article` to `46rem`. Set the height of `main > article img` to `auto`. The `>` selects a direct child. Index cards sit inside `.cards`, so they keep the fixed photo height.

<details>
<summary><strong>💡 View the CSS rules</strong></summary>

```css
main > article {
  max-width: 46rem;
}

main > article img {
  height: auto;
}
```

</details>

## 4. Find one document

- Write `show`. Use `Listing.findById` and `req.params.listingId`.
- If no listing matches, return the error page with status `404` and a short `message`.
- Otherwise render `listings/show.ejs` with `foundListing`.
- Export `show`. Register `GET /listings/:listingId` **after** `GET /listings/new`.

<details>
<summary><strong>💡 View the Show action</strong></summary>

**`controllers/listings.js`**

```javascript
const show = async (req, res) => {
  const foundListing = await Listing.findById(req.params.listingId)
  if (!foundListing) {
    return res.status(404).render('error.ejs', {
      message: 'Listing unavailable.'
    })
  }
  res.render('listings/show.ejs', { foundListing })
}

module.exports = {
  index,
  showNewForm,
  create,
  show
}
```

**`server.js`**

```javascript
app.get('/listings/:listingId', listingsCtrl.show)
```

</details>

**Check** two cards. The URL and property should change together. Click New Listing again. If Express treats `new` as an ID, move the New route above Show.

> 💡 `:listingId` names a slot in the route. The browser link must contain an actual ID. The controller reads that value from `req.params.listingId`.

---

← [🎓 You Do 3 · New and Create](../listing-create/README.md)   ·   [All lessons](../README.md)   ·   [🎓 You Do 5 · Edit and Update](../listing-update/README.md) →
