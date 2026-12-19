<h1>
  <span class="headline">Open House</span>
  <span class="subhead">Owner names and permissions</span>
</h1>

[Open House](../README.md)

**Learning objective:** By the end of this lesson, students will be able to display a username and restrict changes to the listing owner.

## 1. Decide what Show should display

Fatima opens her own listing. She should see her name, a badge and the controls. Sara should see the name without the controls. Guests should still be able to read the page.

In `views/listings/show.ejs` replace the entire `if (user)` that wraps the actions. Keep this block inside the article, below the price. We'll supply `isOwner` in the next step, so wait to refresh.

```html
<% if (foundListing.owner) { %>
  <p>Listed by <%= foundListing.owner.username %></p>
<% } else { %>
  <p>Owner unavailable</p>
<% } %>

<% if (isOwner) { %>
  <p class="badge">Your listing</p>
  <div class="actions">
    <a href="/listings/<%= foundListing._id %>/edit">Edit listing</a>
    <form action="/listings/<%= foundListing._id %>?_method=DELETE" method="POST">
      <button class="delete-button" type="submit">Delete listing</button>
    </form>
  </div>
<% } %>
```

The accent color and spacing for `.badge` and `.actions` already exist. We can reuse them.

## 2. Look up the owner

In Compass, `owner` holds one ID. To display a name, we need a second piece of data. Add `.populate('owner', 'username')` to the lookup in `show`.

| Where | What `owner` looks like, with a shortened ID |
| --- | --- |
| Stored in MongoDB | `U1` |
| Returned by populate | `{ _id: U1, username: 'Fatima' }` |
| What EJS can print | `foundListing.owner.username` |

`populate` asks Mongoose to fetch the user for this result. We request the username. The ID is included too. The stored listing still contains the ID. If the referenced user no longer exists, we can get `null`.

Replace `show` in `controllers/listings.js`.

```javascript
const show = async (req, res) => {
  const foundListing = await Listing.findById(req.params.listingId)
    .populate('owner', 'username')
  if (!foundListing) {
    return res.status(404).render('error.ejs', {
      message: 'Listing unavailable.'
    })
  }

  let isOwner = false
  if (req.session.user && foundListing.owner) {
    isOwner = foundListing.owner._id.equals(req.session.user._id)
  }

  res.render('listings/show.ejs', { foundListing, isOwner })
}
```

Start with `isOwner` set to `false`. Check for both a session and an owner before reading their IDs. `.equals()` compares the ID values. One may be a Mongoose ObjectId and the other a string from the session.

**Check** Show while signed in as Fatima. Sign out. The name should stay and the controls should disappear.

## 3. Protect the three actions on the server

**Authentication** checks who signed in. **Authorization** checks whether that account can change this specific listing. Hiding a button is only the first step.

Imagine Sara types Fatima's Edit URL. We want the database to find a document only when **both** conditions match.

```javascript
  const filter = {
    _id: req.params.listingId,
    owner: req.session.user._id
  }
```

The first value identifies the listing in the URL. The second identifies the visitor. A search by ID alone cannot check both. Replace these functions in `controllers/listings.js`. Keep `isSignedIn` on the routes.

### Edit

Use `findOne` with a filter. Only the owner can load the Edit form.

```javascript
const edit = async (req, res) => {
  const filter = {
    _id: req.params.listingId,
    owner: req.session.user._id
  }
  const foundListing = await Listing.findOne(filter)
  if (!foundListing) {
    return res.status(404).render('error.ejs', {
      message: 'Listing unavailable.'
    })
  }
  res.render('listings/edit.ejs', { foundListing })
}
```

### Update

The update itself checks the same filter. A visitor can submit an old form even if they can no longer open Edit.

```javascript
const update = async (req, res) => {
  const listingData = {
    streetAddress: req.body.streetAddress,
    city: req.body.city,
    price: req.body.price,
    size: req.body.size,
    image: req.body.image
  }
  const filter = {
    _id: req.params.listingId,
    owner: req.session.user._id
  }
  const updatedListing = await Listing.findOneAndUpdate(
    filter, listingData, { runValidators: true }
  )
  if (!updatedListing) {
    return res.status(404).render('error.ejs', {
      message: 'Listing unavailable.'
    })
  }
  res.redirect(`/listings/${req.params.listingId}`)
}
```

### Delete

Use the filter again in the delete request. A missing record and one owned by somebody else get the same response.

```javascript
const deleteListing = async (req, res) => {
  const filter = {
    _id: req.params.listingId,
    owner: req.session.user._id
  }
  const deletedListing = await Listing.findOneAndDelete(filter)
  if (!deletedListing) {
    return res.status(404).render('error.ejs', {
      message: 'Listing unavailable.'
    })
  }
  res.redirect('/listings')
}
```

## 🎓 You Do

1. Add the owner's name on each Index card using `listing.owner.username`. Put it above **View details**. Guard against a missing owner.
2. Update `index` to populate the username. Keep the query that finds all listings.
3. Sign in as Fatima and copy the Edit URL. Open the same URL as Sara in a private window. Expect **Listing unavailable.**
4. Return to Fatima's window. Change a price and check the owner stayed the same.

<details>
<summary><strong>💡 View the Index solution</strong></summary>

**`views/listings/index.ejs`**

```html
<% if (listing.owner) { %>
  <p>Listed by <%= listing.owner.username %></p>
<% } %>
```

**`controllers/listings.js`**

```javascript
const index = async (req, res) => {
  const allListings = await Listing.find().populate('owner', 'username')
  res.render('listings/index.ejs', { allListings })
}
```

</details>

**Test a real write.** Open Edit as Fatima. Leave it open. In another tab in the **same** browser, sign out and sign in as Sara. Submit the first tab's form. You should get the alert. Check that the original value is still in Compass.

---

---

## ❓❓🙋‍♀️ Which line stops another signed-in user from saving a change?

➡ `owner: req.session.user._id` in the update filter. The ID from the URL must match a listing owned by the current account.

---

---

---

← [Listing ownership](../ownership/README.md)   ·   [All lessons](../README.md)   ·   [Favorites](../favorites/README.md) →
