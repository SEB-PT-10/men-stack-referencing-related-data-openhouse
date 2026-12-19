<h1>
  <span class="headline">Open House</span>
  <span class="subhead">🎓 You Do 7 · Protect the routes</span>
</h1>

[Open House](../README.md) · [Exercise checklist](../listings/README.md) · [Optional data](../sample-properties/README.md)

**Learning objective:** By the end of this lesson, students will be able to keep reading public and require sign-in for Create, Update and Delete.

## 1. Change what guests see

- Keep **Listings** available to everyone. Move **New Listing** inside the existing `if (user)` in `views/partials/nav.ejs`.
- In `views/listings/show.ejs` wrap the entire `.actions` block in `if (user)`.
- Keep the property details outside the condition. No CSS changes are needed.

<details>
<summary><strong>💡 View the signed-in controls</strong></summary>

**`views/partials/nav.ejs`**

```html
<nav>
  <a class="brand" href="/">
    <img src="/logo.svg" width="40" height="40" alt="">
    Open House
  </a>
  <a href="/listings">Listings</a>
  <% if (user) { %>
    <a href="/listings/new">New Listing</a>
    <a href="/dashboard">Dashboard</a>
    <form action="/auth/signout?_method=DELETE" method="POST">
      <button type="submit">Sign Out</button>
    </form>
  <% } else { %>
    <a href="/auth/signin">Sign In</a>
    <a href="/auth/signup">Sign Up</a>
  <% } %>
</nav>
<p id="loading" role="status" hidden>
  <span class="spinner"></span> Working…
</p>
```

Replace only the `.actions` block on Show with this code.

```html
<% if (user) { %>
  <div class="actions">
    <a href="/listings/<%= foundListing._id %>/edit">Edit listing</a>
    <form action="/listings/<%= foundListing._id %>?_method=DELETE" method="POST">
      <button class="delete-button" type="submit">Delete listing</button>
    </form>
  </div>
<% } %>
```

</details>

## 2. Change what the server accepts

A visitor can type a URL without using our links. Find `isSignedIn` in `server.js`. It is already imported. In the existing route lines, place it between the path and the controller for the three writes. Protect the New and Edit forms too.

| Keep public | Require a session |
| --- | --- |
| Index, Show | New, Create, Edit, Update, Delete |

Replace the old route lines. If you keep an unprotected copy above them, Express can run it first.

<details>
<summary><strong>💡 View the protected routes</strong></summary>

**`server.js`**

```javascript
app.get('/listings', listingsCtrl.index)
app.get('/listings/new', isSignedIn, listingsCtrl.showNewForm)
app.post('/listings', isSignedIn, listingsCtrl.create)
app.get('/listings/:listingId', listingsCtrl.show)
app.get('/listings/:listingId/edit', isSignedIn, listingsCtrl.edit)
app.put('/listings/:listingId', isSignedIn, listingsCtrl.update)
app.delete('/listings/:listingId', isSignedIn, listingsCtrl.deleteListing)
```

</details>

## 3. Test the server

| Action | Expected result |
| --- | --- |
| Sign in, open New, then sign out in a second tab of the same browser | The first tab still shows the form |
| Submit the old form | The server sends you to Sign In. No listing is added |
| Type `/listings/new` or reopen an Edit URL while signed out | The server sends you to Sign In |
| Browse Index and Show as a guest | Both still work. Edit and Delete are hidden |
| Sign back in and repeat CRUD | All four operations work |

Try the two-tab test with an Edit form too. Check the original price after signing back in.

## 4. Save a checkpoint

```bash
git status
git add .
git commit -m "Build listings and protect changes with isSignedIn"
```

**Stop here for the group discussion.** Any signed-in account can currently edit another member's listing. Our documents have no field that tells us who posted each home.

<details>
<summary><strong>💡 Compare the whole listings controller at this checkpoint</strong></summary>

**`controllers/listings.js`**

```javascript
const Listing = require('../models/listing')

const index = async (req, res) => {
  const allListings = await Listing.find()
  res.render('listings/index.ejs', { allListings })
}

const showNewForm = (req, res) => {
  res.render('listings/new.ejs')
}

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

const show = async (req, res) => {
  const foundListing = await Listing.findById(req.params.listingId)
  if (!foundListing) {
    return res.status(404).render('error.ejs', {
      message: 'Listing unavailable.'
    })
  }
  res.render('listings/show.ejs', { foundListing })
}

const edit = async (req, res) => {
  const foundListing = await Listing.findById(req.params.listingId)
  if (!foundListing) {
    return res.status(404).render('error.ejs', {
      message: 'Listing unavailable.'
    })
  }
  res.render('listings/edit.ejs', { foundListing })
}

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

</details>

---

← [🎓 You Do 6 · Delete](../listing-delete/README.md)   ·   [All lessons](../README.md)   ·   [Listing ownership](../ownership/README.md) →
