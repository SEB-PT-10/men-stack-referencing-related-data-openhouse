<h1>
  <span class="headline">Open House</span>
  <span class="subhead">🎓 You Do 3 · New and Create</span>
</h1>

[Open House](../README.md) · [Exercise checklist](../listings/README.md) · [Optional data](../sample-properties/README.md)

**Learning objective:** By the end of this lesson, students will be able to use a GET route for the form and a POST route to create a listing.

## 1. New shows the form

Start in `views/listings/new.ejs`. Include the head, navbar and `main`. Add a heading and a form with class `panel`. It sends `POST` to `/listings`. Match each label's `for` with its input's `id`.

| Label | id | name | type | Other attributes |
| --- | --- | --- | --- | --- |
| Street address | `street-address` | `streetAddress` | text | `required` |
| City | `city` | `city` | text | `required` |
| Price (BHD) | `price` | `price` | number | `min="0" step="0.001" required` |
| Size (m²) | `size` | `size` | number | `min="1" required` |
| Photo URL (optional) | `image` | `image` | url | Leave optional |

Add a **Create listing** button. The price step allows three decimal places. Reuse the form styles from Sign In. No extra CSS is needed.

Add **New Listing** just after **Listings** in `nav.ejs`. For now it sits outside the `if`.

<details>
<summary><strong>💡 View the form and link</strong></summary>

**`views/listings/new.ejs`**

```html
<%- include('../partials/head') %>
<body>
  <%- include('../partials/nav') %>
  <main>
    <h1>New listing</h1>
    <form class="panel" action="/listings" method="POST">
      <label for="street-address">Street address</label>
      <input id="street-address" name="streetAddress" type="text" required>

      <label for="city">City</label>
      <input id="city" name="city" type="text" required>

      <label for="price">Price (BHD)</label>
      <input id="price" name="price" type="number" min="0" step="0.001" required>

      <label for="size">Size (m²)</label>
      <input id="size" name="size" type="number" min="1" required>

      <label for="image">Photo URL (optional)</label>
      <input id="image" name="image" type="url">

      <button type="submit">Create listing</button>
    </form>
  </main>
</body>
</html>
```

**`views/partials/nav.ejs`**

```html
<a href="/listings/new">New Listing</a>
```

</details>

## 2. Connect the New page

Write and export `showNewForm`. Register `GET /listings/new`. Click the link and check the form before you try to submit.

<details>
<summary><strong>💡 View the New action</strong></summary>

**`controllers/listings.js`**

```javascript
const showNewForm = (req, res) => {
  res.render('listings/new.ejs')
}

module.exports = {
  index,
  showNewForm
}
```

**`server.js`**

```javascript
app.get('/listings/new', listingsCtrl.showNewForm)
```

</details>

![New form filled with optional Manama sample data](../assets/new-listing.png)

## 3. Create saves the form

- In `create` build an object called `listingData`. Copy the five named fields from `req.body`.
- Pass it to `Listing.create`. Wait for it to finish, then redirect to the Index page.
- Export `create` and connect `POST /listings`.

Writing the fields out makes it easy to see exactly what a visitor can change. Later, we will add a field that only the server may choose.

<details>
<summary><strong>💡 View the Create action</strong></summary>

**`controllers/listings.js`**

```javascript
const create = async (req, res) => {
  const listingData = {
    streetAddress: req.body.streetAddress,
    city: req.body.city,
    price: req.body.price,
    size: req.body.size,
    image: req.body.image
  }
  await Listing.create(listingData)
  res.redirect('/listings')
}

module.exports = {
  index,
  showNewForm,
  create
}
```

**`server.js`**

```javascript
app.post('/listings', listingsCtrl.create)
```

</details>

## 4. Test your cards

Use your own fictional properties or the [optional data and Pexels links](../sample-properties/README.md). Add one with a photo and another without. Refresh. Both should stay on the page.

Look for `POST /listings 302` followed by `GET /listings 200`. The browser follows the redirect. In Compass, check that price and size are numbers.

Shrink the window. Cards should move onto a new line. The image should keep its shape. We'll add the details link next.

---

← [🎓 You Do 2 · Index](../listing-index/README.md)   ·   [All lessons](../README.md)   ·   [🎓 You Do 4 · Show](../listing-show/README.md) →
