<h1>
  <span class="headline">Open House</span>
  <span class="subhead">Handle Errors and Show Alerts</span>
</h1>

**Learning objective:** By the end of this lesson, students will be able to validate form data and send useful error responses with appropriate status codes.

A form can look correct and still fail. A required field may be missing, a listing may have been deleted, or the database may be unavailable.

We need a response for the user and enough detail for us to investigate.

## 1. Use both layers of validation

HTML `required` and `min` help users before a request is sent. Mongoose validates data on the server. Someone can change HTML in the browser, so the server must also check the data.

Our model already uses `required`, `min`, and `trim`.

## 2. Add one error-alert style

Inside the existing `html` variables rule in `public/style.css`, add:

```css
--danger: #a33131;
```

Append this rule to the stylesheet:

```css
/* ERROR MESSAGES */
.alert {
  padding: 1rem;
  background: #fff2f2;
  color: var(--danger);
  border-left: 4px solid var(--danger);
  border-radius: var(--border-radius);
}
```

Create `views/partials/error-message.ejs`:

```ejs
<% if (errorMessage) { %>
  <p class="alert" role="alert"><%= errorMessage %></p>
<% } %>
```

`role="alert"` identifies the message for assistive technology. `<%= %>` escapes user-supplied text. Do not use unescaped output for a message.

## 3. Prepare the new form to show errors

Replace `showNewForm` with:

```javascript
const showNewForm = (req, res) => {
  res.render('listings/new.ejs', {
    formData: {
      streetAddress: '',
      city: '',
      price: '',
      size: ''
    },
    errorMessage: ''
  })
}
```

Now replace `views/listings/new.ejs` with:

```ejs
<%- include('../partials/head') %>
<body>
  <%- include('../partials/navbar') %>
  <main class="container container-small">
    <section class="card">
      <h1>Add a Listing</h1>
      <%- include('../partials/error-message') %>
      <form action="/listings" method="POST">
        <label for="street-address">Street Address</label>
        <input type="text" id="street-address" name="streetAddress" value="<%= formData.streetAddress %>" required>
        
        <label for="city">City</label>
        <input type="text" id="city" name="city" value="<%= formData.city %>" required>
        
        <label for="price">Price (BHD)</label>
        <input type="number" id="price" name="price" value="<%= formData.price %>" min="0" step="0.001" required>
        
        <label for="size">Size (m²)</label>
        <input type="number" id="size" name="size" value="<%= formData.size %>" min="0" step="0.01" required>
        <button type="submit">Add Listing</button>

      </form>
    </section>
    <p><a href="/listings">Back to Listings</a></p>
  </main>
</body>
</html>
```

A normal GET passes empty values and an empty message. An unsuccessful POST will pass the submitted values and a useful message.

## 4. Catch a failed save

Replace `create` with:

```javascript
const create = async (req, res, next) => {
  try {
    const listingData = {
      streetAddress: req.body.streetAddress,
      city: req.body.city,
      price: req.body.price,
      size: req.body.size,
      owner: req.session.user._id
    }

    await Listing.create(listingData)
    res.redirect('/listings')
  } catch (error) {
    if (error.name === 'ValidationError') {
      return res.status(400).render('listings/new.ejs', {
        formData: req.body,
        errorMessage: 'Check the address, city, price, and size. Prices and sizes must be zero or more.'
      })
    }

    next(error)
  }
}
```

Read this in three parts:

1. **try:** attempt to save the listing.
2. **catch:** receive the error if the awaited operation fails.
3. **respond or pass on:** show a form error we recognise, or pass another error to the shared handler with `next(error)`.

`return` stops this function after sending its response. We must not render an error and then also redirect.

We use `res.render()` for invalid form data because we want to keep the typed values. A redirect starts a new request, so it would not automatically retain them.

## 5. Create a shared error page

Create `views/error.ejs`:

```ejs
<%- include('./partials/head') %>
<body>
  <%- include('./partials/navbar') %>
  <main class="container container-small">
    <h1>Something went wrong</h1>
    <%- include('./partials/error-message') %>
    <a href="/listings">Back to Listings</a>
    <a href="/">Home</a>
  </main>
</body>
</html>
```

## 6. Handle unknown pages and unexpected errors

Put both blocks below **all routes** in `server.js`, but above `app.listen()`:

```javascript
app.use((req, res) => {
  res.status(404).render('error.ejs', {
    errorMessage: 'We could not find that page.'
  })
})

app.use((error, req, res, next) => {
  console.error(error)

  if (!res.locals.user) {
    res.locals.user = null
  }

  if (res.headersSent) {
    return next(error)
  }

  if (error.name === 'CastError' && error.path === '_id') {
    return res.status(404).render('error.ejs', {
      errorMessage: 'We could not find that listing.'
    })
  }

  if (error.name === 'ValidationError') {
    return res.status(400).render('error.ejs', {
      errorMessage: 'Please check the information you entered.'
    })
  }

  res.status(500).render('error.ejs', {
    errorMessage: 'We could not complete your request. Please try again later.'
  })
})
```

The first block handles requests that did not match a route. The second is error-handling middleware: Express recognises its **four parameters**. Keep all four, including `next`.

| Code | Meaning | Open House example |
| --- | --- | --- |
| 400 | Invalid request data | A listing fails validation |
| 403 | Action not permitted | Another user tries to edit a listing |
| 404 | Not found | A missing page, missing listing, or malformed listing ID |
| 500 | Unexpected server failure | A database operation fails unexpectedly |

A `CastError` on `_id` means Mongoose could not read an ID in the URL. We will also check for a correctly shaped ID whose listing no longer exists in the show controller.

`console.error(error)` logs technical detail in the terminal. The page displays our own short message. The `user` default lets navigation render even if a failure happened before our user-view middleware. The `headersSent` check avoids sending a second response if one has already started.

> 🧠 From now on, put every new route **above** these two final blocks. In controller catch blocks, use `next(error)` when an error needs the shared handler.

## 🎓 You Do: Test three failures

1. Enter only spaces in the address field. Submit. Expect a 400 response, an alert, and the other form values still present.
2. Visit `/page-that-does-not-exist`. Expect the shared 404 page.
3. Temporarily put `throw new Error('Practice error')` at the start of the create function's `try` block. Submit a valid form. Expect a generic 500 page and technical detail in the terminal. **Remove the practice line**, then save successfully.

Use the browser Network panel to inspect response status codes. Do not stop the database just to test the error page.

## 🎓 You Do: Improve the existing auth messages

In `controllers/auth.js`, replace the existing `res.send()` error responses with the shared error page. Leave the successful sign-in/sign-up/session logic as it is.

<details>
<summary>💡 View replacements</summary>

For the existing “username taken” branch:

```javascript
return res.status(409).render('error.ejs', {
  errorMessage: 'That username is already taken. Please choose another.'
})
```

For the password-confirmation branch:

```javascript
return res.status(400).render('error.ejs', {
  errorMessage: 'Password and Confirm Password must match.'
})
```

For both “login failed” branches:

```javascript
return res.status(401).render('error.ejs', {
  errorMessage: 'Login failed. Please check your username and password.'
})
```

409 means a conflict with existing data. 401 means valid authentication is needed. Keep the same login message for an unknown username and an incorrect password.

</details>

We will keep this lesson focused on validation, responses, status codes, and error pages. Flash messages across redirects and port-conflict troubleshooting are separate topics.
