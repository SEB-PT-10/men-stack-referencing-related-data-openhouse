<h1>
  <span class="headline">Open House</span>
  <span class="subhead">Build Create Functionality</span>
</h1>

**Learning objective:** By the end of this lesson, students will be able to save form fields and the signed-in owner in a new listing.

## 1. Save the listing

Add above `module.exports` in `controllers/listings.js`:

```javascript
const create = async (req, res) => {
  const listingData = {
    streetAddress: req.body.streetAddress,
    city: req.body.city,
    price: req.body.price,
    size: req.body.size,
    owner: req.session.user._id
  }

  await Listing.create(listingData)
  res.redirect('/listings')
}
```

We build `listingData` explicitly. The four property fields come from the form. The owner comes from the session, so a submitted owner field cannot choose someone else.

`await` waits for the database operation before redirecting. A redirect asks the browser to make a new GET request.

Add `create: create` to the exported object. Add to `server.js`:

```javascript
app.post('/listings', isSignedIn, listingsCtrl.create)
```

| Action | Method | URL |
| --- | --- | --- |
| Index | GET | `/listings` |
| New | GET | `/listings/new` |
| Create | POST | `/listings` |

## 🎓 You Do: Save two listings

Create a listing in Manama and another in Riffa. Check the `listings` collection in Compass or Atlas. Confirm that the numeric fields contain numbers and that `owner` matches the signed-in user's ID.

The index still shows its temporary message. We will display saved listings shortly.

> 💡 This first version shows the successful path. Next, we will add a response for invalid data and failed requests.
