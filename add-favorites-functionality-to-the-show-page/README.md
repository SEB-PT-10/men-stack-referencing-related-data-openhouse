<h1>
  <span class="headline">Open House</span>
  <span class="subhead">Favourite a Listing</span>
</h1>

**Learning objective:** By the end of this lesson, students will be able to add the signed-in user to a reference array without duplicate entries.

## 1. Add the controller and route

Add to `controllers/listings.js`:

```javascript
const favorite = async (req, res, next) => {
  try {
    const listing = await Listing.findByIdAndUpdate(req.params.listingId, {
      $addToSet: { favoritedByUsers: req.session.user._id }
    })

    if (!listing) {
      return res.status(404).render('error.ejs', {
        errorMessage: 'We could not find that listing.'
      })
    }

    res.redirect(`/listings/${listing._id}`)
  } catch (error) {
    next(error)
  }
}
```

`$addToSet` is a MongoDB update operator. It adds an ID only if the array does not already contain it. Repeating the request will not add another copy.

The user ID comes from the session. We do not put it in the action URL or ask the form to send it.

Add `favorite: favorite` to the exports. Add to `server.js`:

```javascript
app.post('/listings/:listingId/favorites', isSignedIn, listingsCtrl.favorite)
```

## 2. Check whether the user has already favourited it

Replace `show` with this version, keeping its existing missing-listing and ownership checks:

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

    let userHasFavorited = false
    listing.favoritedByUsers.forEach((userId) => {
      if (userId.equals(req.session.user._id)) {
        userHasFavorited = true
      }
    })

    res.render('listings/show.ejs', {
      listing: listing,
      isOwner: isOwner,
      userHasFavorited: userHasFavorited
    })
  } catch (error) {
    next(error)
  }
}
```

We start with `false`, loop through the IDs, and change it to `true` if one matches the signed-in user. This uses the familiar `forEach()` pattern.

## 3. Display the form

Inside the show page's article, after its owner controls, add:

```ejs
<h2>Favourites</h2>
<p>Saved by <%= listing.favoritedByUsers.length %> users.</p>

<% if (userHasFavorited) { %>
  <p>This listing is in your favourites.</p>
<% } else { %>
  <form action="/listings/<%= listing._id %>/favorites" method="POST">
    <button type="submit">Add to Favourites</button>
  </form>
<% } %>
```

This single-button form uses our existing button styles. It does not need the layout used for text-entry forms.

## 🎓 You Do: Check the array

Favourite a listing and inspect its document. Confirm that the array contains your user ID. Use another account to favourite it too. Confirm that the count becomes two.

To test duplicate protection, submit the same favourite form from two tabs opened before the first submission. The count should increase only once for that account.
