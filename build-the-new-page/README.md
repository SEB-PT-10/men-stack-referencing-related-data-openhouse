<h1>
  <span class="headline">Open House</span>
  <span class="subhead">Build the New Page</span>
</h1>

**Learning objective:** By the end of this lesson, students will be able to reuse the auth-form layout for creating a listing.

We need two requests to create a listing: GET displays the form; POST saves its data. We will build GET first.

## 1. Render the form

Create `views/listings/new.ejs`:

```bash
touch views/listings/new.ejs
```

Add this function above `module.exports` in `controllers/listings.js`:

```javascript
const showNewForm = (req, res) => {
  res.render('listings/new.ejs')
}
```

Add `showNewForm: showNewForm` to the exported object. Keep the existing `index` entry.

Add the route in `server.js`:

```javascript
app.get('/listings/new', isSignedIn, listingsCtrl.showNewForm)
```

When we add `/listings/:listingId` later, keep `/listings/new` above it.

## 2. Build the form

Add to `views/listings/new.ejs`:

```ejs
<%- include('../partials/head') %>
<body>
  <%- include('../partials/navbar') %>
  <main class="container container-small">
    <section class="card">
      <h1>Add a Listing</h1>

      <form action="/listings" method="POST">
        <label for="street-address">Street Address</label>
        <input type="text" id="street-address" name="streetAddress" required>
        
        <label for="city">City</label>
        <input type="text" id="city" name="city" required>
        
        <label for="price">Price (BHD)</label>
        <input type="number" id="price" name="price" min="0" step="0.001" required>
        
        <label for="size">Size (m²)</label>
        <input type="number" id="size" name="size" min="0" step="0.01" required>
        <button type="submit">Add Listing</button>

      </form>
    </section>
    <p><a href="/listings">Back to Listings</a></p>
  </main>
</body>
</html>
```

The container, card, label, input, and button styles already exist. No new CSS is needed here.

| Input name | Controller property |
| --- | --- |
| `streetAddress` | `req.body.streetAddress` |
| `city` | `req.body.city` |
| `price` | `req.body.price` |
| `size` | `req.body.size` |

The price field allows three decimal places for BHD. The size field allows two decimal places. Mongoose will convert valid numeric strings to numbers.

## 🎓 You Do: Link to the form

Add an Add Listing link to the index page. Give it the `btn` class. Visit the form and confirm that the labels focus their matching inputs.

<details>
<summary>💡 View solution</summary>


```html
<a href="/listings/new" class="btn">Add Listing</a>
```

</details>

We have set the POST action in advance. It will work after the next section.
