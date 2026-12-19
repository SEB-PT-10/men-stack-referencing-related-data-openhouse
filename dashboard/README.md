<h1>
  <span class="headline">Open House</span>
  <span class="subhead">My listings and favorites</span>
</h1>

[Open House](../README.md)

**Learning objective:** By the end of this lesson, students will be able to use the current user ID to find two different sets of listings.

Sara has saved homes across Bahrain. She does not want to open every property to find them again. The starter already has a protected Dashboard. We can use that page.

![Dashboard with links to the current member’s listings and an empty favorites list](../assets/dashboard.png)

## 1. Give each list its own heading

Replace `views/dashboard.ejs`. Both sections reuse the rules from Favorites. Wait to refresh until the controller supplies both arrays.

```html
<%- include('./partials/head') %>
<body>
  <%- include('./partials/nav') %>
  <main>
    <h1><%= user.username %>’s dashboard</h1>
    <section>
      <h2>My listings</h2>
      <% if (myListings.length === 0) { %>
        <p>You haven’t posted a listing yet.</p>
      <% } %>
      <% myListings.forEach((listing) => { %>
        <p>
          <a href="/listings/<%= listing._id %>">
            <%= listing.streetAddress %>, <%= listing.city %>
          </a>
        </p>
      <% }) %>
    </section>
    <section>
      <h2>My favorites</h2>
      <% if (myFavorites.length === 0) { %>
        <p>Save a home to see it here.</p>
      <% } %>
      <% myFavorites.forEach((listing) => { %>
        <p>
          <a href="/listings/<%= listing._id %>">
            <%= listing.streetAddress %>, <%= listing.city %>
          </a>
        </p>
      <% }) %>
    </section>
  </main>
</body>
</html>
```

## 2. Compare the searches

We already know the visitor's ID. Look closely at the two keys we search.

```javascript
const myListings = await Listing.find({ owner: req.session.user._id })
const myFavorites = await Listing.find({ favoritedByUsers: req.session.user._id })
```

In the first query, MongoDB compares the ID with **one value**. In the second, it finds documents where the array **contains** that ID. We can read the relationship in both directions without adding another array to User.

## 3. Connect the existing Dashboard

The starter routes Dashboard to `authCtrl.showDashboard`. In `controllers/auth.js` import Listing at the top.

```javascript
const Listing = require('../models/listing')
```

Replace only `showDashboard`. Leave it in `module.exports`. No route changes are needed.

```javascript
const showDashboard = async (req, res) => {
  const myListings = await Listing.find({ owner: req.session.user._id })
  const myFavorites = await Listing.find({ favoritedByUsers: req.session.user._id })
  res.render('dashboard.ejs', { myListings, myFavorites })
}
```

Keeping the function here is a small change to the starter. A larger team could move all profile actions to a separate controller later.

## 🎓 You Do

Sign in as Sara. Create a home, then save one of Fatima's homes. Open Dashboard and follow both links. Remove the favorite and return to Dashboard. The first list should stay the same. The second should show its empty message.

---

---

## ❓❓🙋‍♀️ Does a saved home have to belong to the visitor?

➡ No. One search uses `owner`. The other searches `favoritedByUsers`. A home can appear in either list or both.

---

---

---

← [Favorites](../favorites/README.md)   ·   [All lessons](../README.md)   ·   [Embedding and referencing](../embedding/README.md) →
