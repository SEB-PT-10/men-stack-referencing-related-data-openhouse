<h1>
  <span class="headline">Open House</span>
  <span class="subhead">Build a Profile Page</span>
</h1>

**Learning objective:** By the end of this lesson, students will be able to query listings owned or favourited by the signed-in user.

**Optional extension.** Use the same named-controller pattern as the rest of the app.

## 1. Query both groups

Create `controllers/users.js`:

```javascript
const Listing = require('../models/listing')

const profile = async (req, res, next) => {
  try {
    const myListings = await Listing.find({
      owner: req.session.user._id
    })

    const myFavoriteListings = await Listing.find({
      favoritedByUsers: req.session.user._id
    })

    res.render('users/profile.ejs', {
      myListings: myListings,
      myFavoriteListings: myFavoriteListings
    })
  } catch (error) {
    next(error)
  }
}

module.exports = {
  profile: profile
}
```

The first query matches one owner ID. The second finds listings whose favourites array contains the user's ID.

## 2. Connect the route

Import in `server.js`:

```javascript
const usersCtrl = require('./controllers/users')
```

Add above the error handlers:

```javascript
app.get('/users/profile', isSignedIn, usersCtrl.profile)
```

Add a Profile link inside the signed-in branch of the navbar.

## 3. Build the view

Run:

```bash
mkdir -p views/users
touch views/users/profile.ejs
```

Use the completed view below as a reference. Build My Listings together, then complete My Favourites independently.

## 🎓 You Do: Display My Favourites

Display the count and one card for each favourite. Reuse `grid-3` and `card`. Test a user with no favourites and a user with several.

<details>
<summary>💡 View the complete profile page</summary>


```ejs
<%- include('../partials/head') %>
<body>
  <%- include('../partials/navbar') %>
  <main class="container">
    <h1>My Profile</h1>

    <h2>My Listings</h2>
    <p>Number of listings: <%= myListings.length %></p>
    <ul class="grid-3">
      <% myListings.forEach((listing) => { %>
        <li class="card">
          <h3><%= listing.streetAddress %></h3>
          <p><%= listing.city %></p>
          <a href="/listings/<%= listing._id %>">View Details</a>
        </li>
      <% }) %>
    </ul>

    <h2>My Favourites</h2>
    <p>Number of favourites: <%= myFavoriteListings.length %></p>
    <ul class="grid-3">
      <% myFavoriteListings.forEach((listing) => { %>
        <li class="card">
          <h3><%= listing.streetAddress %></h3>
          <p><%= listing.city %></p>
          <a href="/listings/<%= listing._id %>">View Details</a>
        </li>
      <% }) %>
    </ul>
  </main>
</body>
</html>
```

</details>
