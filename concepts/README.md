<h1>
  <span class="headline">Open House</span>
  <span class="subhead">Concepts</span>
</h1>

**Learning objective:** By the end of this lesson, students will be able to trace a request from the browser to a controller and an EJS view.

Suppose someone navigates to a property website. They want to look at a flat before creating an account. Later, they want to save it. Which parts of the app should be public?

| Visitor | What they need |
| --- | --- |
| Guest | Browse all listings and open one listing |
| Signed-in member | Post a home, save a favorite and ask a question |
| The person who posted the listing | Edit or delete that listing |


## Follow a route you already have

Open `server.js` and find this line.

```javascript
app.get('/dashboard', isSignedIn, authCtrl.showDashboard)
```

1. A link sends a `GET` request to `/dashboard`.
2. `isSignedIn` checks the session. It can redirect the visitor to Sign In.
3. `next()` lets the request reach `showDashboard` in `controllers/auth.js`.
4. `res.render('dashboard.ejs')` uses a file in `views` to build HTML.

`passUserToView` runs before the routes. It makes `user` available in every EJS file. A guest has `user` set to `null`. The `if` below keeps us from trying to read a username from `null`.

```html
<% if (user) { %>
  <p>Signed in as <%= user.username %></p>
<% } %>
```

## Our build order

Start each feature with the **screen**. Write the link or form, identify the request it makes, then connect the controller and route. If a page needs data, start with a heading. Add the EJS loop when the controller can supply the array.

Open `views/home.ejs`. Find the form that signs a user out. Follow its action to the matching route and controller. Compare the form's `method` with the route.

