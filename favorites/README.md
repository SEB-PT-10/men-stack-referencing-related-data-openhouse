<h1>
  <span class="headline">Open House</span>
  <span class="subhead">Favorites</span>
</h1>

[Open House](../README.md)

**Learning objective:** By the end of this lesson, students will be able to store an array of user references and toggle one account’s favorite.

Sara likes two homes. Noor likes one of the same homes. Both people need to save the same listing. A single `owner` field has a different job, so we will keep it and add a second relationship.

![Each user can favorite many listings. Each listing can be saved by many users. Ownership still has one user per listing.](../assets/erd-2.svg)

*AI-assisted diagram. Each user can favorite many listings. Each listing can be saved by many users. Ownership still has one user per listing.*

## Read two examples

| Listing | owner | favoritedByUsers |
| --- | --- | --- |
| L1 in Manama | Fatima | [Sara, Noor] |
| L2 in Saar | Fatima | [Sara] |

Read across L1 to see two people. Read down the last column to see Sara twice. This is **many-to-many**. The table uses names to help us read it. We will save IDs.

**SQL comparison.** A common design uses a `favorites` table with a `user_id` and a `listing_id` per row. For L1 and L2 we would need three rows.

**Why this side?** Show already loads a listing. Keeping the array here makes its count easy to display. An array on User would also work for a small app focused on personal saved lists. For very popular listings or a saved date per favorite, a separate Favorites collection is worth considering.

## 1. Design the buttons first

In `views/listings/show.ejs` add this section **after** the property article, still inside `main`. Keep it outside `if (isOwner)`. Any signed-in member can save a home, including their own.

Wait to refresh until Step 3. The page needs the new array and a value named `userHasFavorited`.

```html
<section>
  <h2>Favorites (<%= foundListing.favoritedByUsers.length %>)</h2>
  <% if (!user) { %>
    <a href="/auth/signin">Sign in to save this home</a>
  <% } else if (userHasFavorited) { %>
    <form action="/listings/<%= foundListing._id %>/favorites?_method=DELETE" method="POST">
      <button type="submit">Remove from favorites</button>
    </form>
  <% } else { %>
    <form action="/listings/<%= foundListing._id %>/favorites" method="POST">
      <button type="submit">Add to favorites</button>
    </form>
  <% } %>
</section>
```

Both forms point to the same URL. The method tells Express which action to take. The session tells it who is saving the property.

| Button | Method | URL |
| --- | --- | --- |
| Add to favorites | POST | `/listings/:listingId/favorites` |
| Remove from favorites | DELETE | `/listings/:listingId/favorites` |

In `public/style.css` add a little space and a divider for sections. The two forms reuse the normal button styles.

```css
section {
  margin-top: var(--space-lg);
  max-width: 46rem;
  border-top: 1px solid var(--color-border);
  padding-top: var(--space-md);
}
```

## 2. Make room for IDs

Add a comma after the `owner` field in `models/listing.js`. Add this inside the listing schema.

```javascript
  favoritedByUsers: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }]
```

The square brackets mean **array**. Each item is a reference to one User. Mongoose gives this array an empty default. A new listing can start with zero favorites.

## 3. Decide which button to display

Start with `false`. For a signed-in visitor, compare each saved ID with their session ID. Once we find a match we keep `true`. We can answer this question from IDs alone, so we do not need to populate the array.

Replace `show` in `controllers/listings.js`. Keep the owner code.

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

  let userHasFavorited = false
  if (req.session.user) {
    foundListing.favoritedByUsers.forEach((userId) => {
      if (userId.equals(req.session.user._id)) {
        userHasFavorited = true
      }
    })
  }

  res.render('listings/show.ejs', {
    foundListing,
    isOwner,
    userHasFavorited
  })
}
```

**Check** Show before clicking the button. A guest sees a sign-in link. A member sees **Add to favorites** on an unsaved home.

## 4. Save a favorite

Add `favorite` above `module.exports` in `controllers/listings.js`.

```javascript
const favorite = async (req, res) => {
  const foundListing = await Listing.findByIdAndUpdate(req.params.listingId, {
    $addToSet: { favoritedByUsers: req.session.user._id }
  })
  if (!foundListing) {
    return res.status(404).render('error.ejs', {
      message: 'Listing unavailable.'
    })
  }
  res.redirect(`/listings/${req.params.listingId}`)
}
```

`$addToSet` adds the ID only if it is missing. A repeated request from Sara should still count as one favorite. A plain array push would allow the same ID twice.

Add `favorite` to the existing exports object. In `server.js` add this line after the listing routes.

```javascript
app.post('/listings/:listingId/favorites', isSignedIn, listingsCtrl.favorite)
```

**Test** Add to favorites. Watch the count go from 0 to 1. Refresh the page. The button should now say **Remove from favorites**.

## 🎓 You Do

Implement **Remove from favorites**. You already have the form.

- Write `unfavorite`. Use `$pull` to remove the signed-in user's ID from `favoritedByUsers`.
- Keep the missing-record check. Redirect to the same Show page.
- Export the new function and add a protected `DELETE` route on the same path.

<details>
<summary><strong>💡 View the Remove solution</strong></summary>

**`controllers/listings.js`**

```javascript
const unfavorite = async (req, res) => {
  const foundListing = await Listing.findByIdAndUpdate(req.params.listingId, {
    $pull: { favoritedByUsers: req.session.user._id }
  })
  if (!foundListing) {
    return res.status(404).render('error.ejs', {
      message: 'Listing unavailable.'
    })
  }
  res.redirect(`/listings/${req.params.listingId}`)
}

module.exports = {
  index,
  showNewForm,
  create,
  show,
  edit,
  update,
  deleteListing,
  favorite,
  unfavorite
}
```

**`server.js`**

```javascript
app.delete('/listings/:listingId/favorites', isSignedIn, listingsCtrl.unfavorite)
```

</details>

**Check with two accounts.** Save one home as Sara and as Noor. The count should be 2. Remove it as Noor. Sara should still see **Remove from favorites** and a count of 1. In Compass, confirm that `owner` never changed.

---

← [Owner names and permissions](../owner-access/README.md)   ·   [All lessons](../README.md)   ·   [My listings and favorites](../dashboard/README.md) →
