<h1>
  <span class="headline">Open House</span>
  <span class="subhead">Build and Use the Listings Controller</span>
</h1>

**Learning objective:** By the end of this lesson, students will be able to connect a protected route to a named controller function and view.

First we'll stub up a page to view all of the listings.  We haven't created any listings yet, so this page is more of a placeholder - we will update it AFTER we've finished the create functionality.

We need a folder for our listings controller as well as a folder for our listings `ejs` files in `views`:

```bash
mkdir views/listings
touch controllers/listings.js
```

## 1. Add the view

Create an `index.ejs` page in `views/listings`:

```bash
touch views/listings/index.ejs
```

Add to `views/listings/index.ejs`:

```html
<%- include('../partials/head') %>
<body>
  <%- include('../partials/navbar') %>
  <main class="container">
    <h1>Property Listings</h1>
    <p>Our listings will appear here soon.</p>
  </main>
</body>
</html>
```

## 2. Add a controller

Add to `controllers/listings.js`:

```javascript
const Listing = require('../models/listing')

const index = (req, res) => {
  res.render('listings/index.ejs')
}

module.exports = {
  index: index
}
```

We will use the model import when we read listings from the database.

## 3. Connect the route

In `server.js`, import the controller with the other imports:

```javascript
const listingsCtrl = require('./controllers/listings')
```

Add this route below the existing auth/dashboard routes and above `app.listen()`:

```javascript
app.get('/listings', isSignedIn, listingsCtrl.index)
```

We already have `isSignedIn` and `passUserToView`. Reuse them. Do not create duplicate middleware or session settings.


Inside the signed-in branch of `views/partials/navbar.ejs`, add a link to our new listings page:

```html
<a href="/listings">Listings</a>
```

Add the same link to the dashboard below its paragraph. These URLs now lead to a real route.

| Action | Method | URL | Controller |
| --- | --- | --- | --- |
| Index | GET | `/listings` | `index` |

## 🎓 You Do: Follow the request

Sign in and visit Listings. Identify the route, controller, and view used. Then sign out and type `/listings` directly. Confirm that the middleware sends you to Sign In.

> 🧠 All listing routes in this lesson require sign-in. We will still add separate ownership checks for editing and deleting.
