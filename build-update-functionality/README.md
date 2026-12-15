<h1>
  <span class="headline">Open House</span>
  <span class="subhead">Update a Listing</span>
</h1>

**Learning objective:** By the end of this lesson, students will be able to save permitted changes and preserve submitted values when validation fails.

## 1. Update the permitted fields

Add to `controllers/listings.js`:

```javascript
const update = async (req, res, next) => {
  try {
    const listing = await Listing.findById(req.params.listingId)

    if (!listing) {
      return res.status(404).render('error.ejs', {
        errorMessage: 'We could not find that listing.'
      })
    }

    if (!listing.owner.equals(req.session.user._id)) {
      return res.status(403).render('error.ejs', {
        errorMessage: 'You can only edit your own listings.'
      })
    }

    listing.streetAddress = req.body.streetAddress
    listing.city = req.body.city
    listing.price = req.body.price
    listing.size = req.body.size

    await listing.save()
    res.redirect(`/listings/${listing._id}`)
  } catch (error) {
    if (error.name === 'ValidationError') {
      return res.status(400).render('listings/edit.ejs', {
        listingId: req.params.listingId,
        formData: req.body,
        errorMessage: 'Check the address, city, price, and size. Prices and sizes must be zero or more.'
      })
    }

    next(error)
  }
}
```

We repeat the ownership check for PUT. Protecting the GET edit page alone would not protect a separate update request.

We assign the four editable fields explicitly. We do not accept a new `owner` or favourites array from the form. `save()` validates the document before saving it.

> 💡 `findByIdAndUpdate()` belongs to the Model. This lesson uses a document's `save()` method after finding and editing the document.

## 2. Connect PUT

Add `update: update` to the exports. Add the route:

```javascript
app.put('/listings/:listingId', isSignedIn, listingsCtrl.update)
```

The form still uses `method="POST"`. Method override reads `?_method=PUT`.

## 🎓 You Do: Test success and failure

1. Change the city and price. Confirm that the show page displays both changes.
2. Enter only spaces for the city. Confirm that the edit form returns with an alert and retains the other submitted values.
3. Confirm that the returned form has an enabled button and hidden spinner.
4. To test the server's PUT permission, keep an edit page open in one tab and use another tab to sign out and sign in as a different user. Submit the first tab's form. Expect 403 and no database changes.

The session cookie is shared between tabs in the same browser profile. For two independent signed-in users, use a private window or another browser profile.
