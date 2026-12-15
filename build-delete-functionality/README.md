<h1>
  <span class="headline">Open House</span>
  <span class="subhead">Delete a Listing</span>
</h1>

**Learning objective:** By the end of this lesson, students will be able to check ownership on the server before deleting a listing.

Hiding a button helps the interface. The controller still needs to check permission because a user can send a request without clicking our button.

## 1. Add the delete form

In `views/listings/show.ejs`, replace the existing `if (isOwner)` block with:

```ejs
<% if (isOwner) { %>
  <p>You own this listing.</p>
  <div class="row">
    <form action="/listings/<%= listing._id %>?_method=DELETE" method="POST">
      <button type="submit" class="btn-danger">Delete Listing</button>
    </form>
  </div>
<% } %>
```

The form sends POST. The existing method-override middleware reads `?_method=DELETE` and treats it as DELETE.

Append to `public/style.css`:

```css
/* DELETE ACTION */
.btn-danger {
  background: var(--danger);
}
```

The base button rules handle the shape and spacing. This class changes only its background.

## 2. Check permission and delete

Add to `controllers/listings.js`:

```javascript
const deleteListing = async (req, res, next) => {
  try {
    const listing = await Listing.findById(req.params.listingId)

    if (!listing) {
      return res.status(404).render('error.ejs', {
        errorMessage: 'We could not find that listing.'
      })
    }

    if (!listing.owner.equals(req.session.user._id)) {
      return res.status(403).render('error.ejs', {
        errorMessage: 'You can only delete your own listings.'
      })
    }

    await listing.deleteOne()
    res.redirect('/listings')
  } catch (error) {
    next(error)
  }
}
```

Here `listing` is a document we have already found. Its `deleteOne()` method deletes that document.

Add `deleteListing: deleteListing` to the exports. Add the route above the error handlers:

```javascript
app.delete('/listings/:listingId', isSignedIn, listingsCtrl.deleteListing)
```

## 🎓 You Do: Test as two users

1. Create a listing as Fatima.
2. Sign in as Sara and open it. Confirm that the delete button is absent.
3. To test the server check, temporarily remove only the `if (isOwner)` wrapper around the action controls in the view. As Sara, submit the delete form. Expect a 403 alert page and an unchanged listing.
4. Restore the condition. As Fatima, delete the listing and confirm that it disappears from the index.

Restore the view condition immediately after the permission test.
