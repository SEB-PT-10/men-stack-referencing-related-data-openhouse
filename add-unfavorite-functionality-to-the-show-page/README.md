<h1>
  <span class="headline">Open House</span>
  <span class="subhead">Unfavourite a Listing</span>
</h1>

**Learning objective:** By the end of this lesson, students will be able to remove the signed-in user from a reference array.

Removing a favourite changes the listing's array. It does not delete the listing or the User document.

## 1. Add the controller

Add to `controllers/listings.js`:

```javascript
const unfavorite = async (req, res, next) => {
  try {
    const listing = await Listing.findByIdAndUpdate(req.params.listingId, {
      $pull: { favoritedByUsers: req.session.user._id }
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

`$pull` removes matching values from an array. Here it removes the signed-in user's ID. Repeating the request leaves the ID absent.

Add `unfavorite: unfavorite` to the exports. Add:

```javascript
app.delete('/listings/:listingId/favorites', isSignedIn, listingsCtrl.unfavorite)
```

## 🎓 You Do: Add the form

In the show page's `if (userHasFavorited)` branch, keep the saved message and add a Remove from Favourites form. Use method override to send DELETE.

<details>
<summary>💡 View solution</summary>


```ejs
<form
  action="/listings/<%= listing._id %>/favorites?_method=DELETE"
  method="POST"
>
  <button type="submit">Remove from Favourites</button>
</form>
```

</details>

Test adding and removing a favourite. The count should update after each redirect. The listing should remain in the index, and other users' favourites should remain unchanged.
