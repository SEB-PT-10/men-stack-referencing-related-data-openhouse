<h1>
  <span class="headline">Open House</span>
  <span class="subhead">Build and Use the Listings Controller</span>
</h1>

**Learning objective:** By the end of this lesson, students will be able to connect a protected route to a named controller function and view.

Run:

```bash
mkdir -p views/listings
touch controllers/listings.js views/listings/index.ejs
```

## 1. Add a controller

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

## 2. Connect the route

In `server.js`, import the controller with the other imports:

```javascript
const listingsCtrl = require('./controllers/listings')
```

Add this route below the existing auth/dashboard routes and above `app.listen()`:

```javascript
app.get('/listings', isSignedIn, listingsCtrl.index)
```

We already have `isSignedIn` and `passUserToView`. Reuse them. Do not create duplicate middleware or session settings.

## 3. Add the view

Add to `views/listings/index.ejs`:

```ejs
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

Inside the signed-in branch of `views/partials/navbar.ejs`, add:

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
