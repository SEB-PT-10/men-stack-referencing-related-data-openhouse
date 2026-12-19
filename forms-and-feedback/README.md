<h1>
  <span class="headline">Open House</span>
  <span class="subhead">Forms and feedback</span>
</h1>

[Open House](../README.md)

**Learning objective:** By the end of this lesson, students will be able to reuse form styles and give feedback when a request starts or fails.

Try clicking the word **Username** on the original form. We can make that click put the cursor in the right input. We'll also give each form the same spacing.

![Sign In form with labels, a full-width button and the shared navbar](../assets/sign-in.png)

## 1. Replace the sign-in form

Replace `views/auth/sign-in.ejs`.

```html
<%- include('../partials/head') %>
<body>
  <%- include('../partials/nav') %>
  <main>
    <h1>Sign In</h1>
    <form class="panel" action="/auth/signin" method="POST">
      <label for="username">Username</label>
      <input id="username" name="username" type="text" required>

      <label for="password">Password</label>
      <input id="password" name="password" type="password" required>

      <button type="submit">Sign In</button>
    </form>
  </main>
</body>
</html>
```

Each label's `for` matches an input's `id`. The input's `name` decides which key arrives in `req.body`. Leave the names and the form action as the auth controller expects them.

## 2. Style the controls

Append these rules to `public/style.css`. Use `.panel` for a form with fields. A short form like Sign Out can keep its button without receiving a whole panel.

```css
.panel {
  display: flex;
  flex-direction: column;
  gap: var(--space-sm);
  max-width: 32rem;
  padding: var(--space-md);
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius);
}

label {
  font-weight: bold;
}

input, button {
  font: inherit;
  padding: var(--space-sm);
  border-radius: 0.5rem;
  border: 1px solid var(--color-muted);
}

input {
  width: 100%;
}

button {
  background: var(--color-primary);
  color: var(--color-surface);
  border: none;
  font-weight: bold;
  cursor: pointer;
}

button:hover {
  background: var(--color-secondary);
}

a:focus, button:focus, input:focus {
  outline: 3px solid var(--color-secondary);
  outline-offset: 3px;
}
```

The column puts labels above inputs. `gap` adds the same space between each pair. `font: inherit` gives controls the page font. Press **Tab** to see the focus outline.

## 🎓 You Do

Apply the same structure to `views/auth/sign-up.ejs`. Use `/auth/signup` and three fields. The last input uses `id="confirm-password"` and `name="confirmPassword"`. Keep the `required` attribute on all three inputs.

<details>
<summary><strong>💡 View the Sign Up solution</strong></summary>

```html
<%- include('../partials/head') %>
<body>
  <%- include('../partials/nav') %>
  <main>
    <h1>Sign Up</h1>
    <form class="panel" action="/auth/signup" method="POST">
      <label for="username">Username</label>
      <input id="username" name="username" type="text" required>

      <label for="password">Password</label>
      <input id="password" name="password" type="password" required>

      <label for="confirm-password">Confirm password</label>
      <input id="confirm-password" name="confirmPassword" type="password" required>

      <button type="submit">Sign Up</button>
    </form>
  </main>
</body>
</html>
```

</details>

**Test** both pages. Click a label, use Tab and submit an empty form. Try a password mismatch. Currently, that last action sends you to a plain text page.

## 3. Give the error a page

Run `touch views/error.ejs`. Put this view in the new file.

```html
<%- include('./partials/head') %>
<body>
  <%- include('./partials/nav') %>
  <main>
    <h1>Something went wrong</h1>
    <p class="alert" role="alert"><%= message %></p>
    <p>Use the back button to try again, or <a href="/">return home</a>.</p>
  </main>
</body>
</html>
```

Append the alert rules. The words explain the problem even if someone cannot see the red border.

```css
.alert {
  padding: var(--space-sm);
  background: var(--color-alert);
  color: var(--color-danger);
  border-left: 4px solid var(--color-danger);
}
```

In `controllers/auth.js`, replace only the four lines containing `return res.send(...)`. Keep each surrounding `if`. `return` stops the function after we send the response.

**Username already taken** goes inside `if (userInDatabase)` in `signUp`.

```javascript
return res.status(409).render('error.ejs', {
  message: 'Username already taken'
})
```

**Passwords don't match** goes inside the password comparison in `signUp`.

```javascript
return res.status(400).render('error.ejs', {
  message: 'Password and Confirm Password must match'
})
```

**Sign In failed** goes in two places in `signIn`. Use the same message when the account is missing and when the password is wrong.

```javascript
return res.status(401).render('error.ejs', {
  message: 'Login failed. Please try again.'
})
```

`409` means the username conflicts with one we have. `400` means the form needs a correction. `401` means sign-in failed. Our controller chooses the message. The view handles how it looks.

**Check** the password mismatch again. You should see the alert and a working navbar.

## 4. Show progress while a form submits

After `</nav>` in `views/partials/nav.ejs` add the following. Every page already includes this file once.

```html
<p id="loading" role="status" hidden>
  <span class="spinner"></span> Working…
</p>
```

The `hidden` attribute hides the whole message. The span is a circle with one darker edge. Append this CSS.

```css
#loading {
  text-align: center;
  color: var(--color-primary);
}

.spinner {
  display: inline-block;
  width: 1rem;
  height: 1rem;
  border: 3px solid var(--color-border);
  border-top: 3px solid var(--color-primary);
  border-radius: 50%;
  animation: spin 1s linear infinite;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}
```

The border makes the ring. `50%` rounds the corners into a circle. Over one second, `rotate(360deg)` makes a full turn. `infinite` repeats it.

Add this line before `</head>` in `views/partials/head.ejs`.

```html
<script defer src="/loading.js"></script>
```

Create `public/loading.js` with `touch public/loading.js`. This JavaScript runs in the browser. `defer` lets the browser read the HTML first.

```javascript
const loadingElement = document.querySelector('#loading')
const formElements = document.querySelectorAll('form')

formElements.forEach((formElement) => {
  formElement.addEventListener('submit', () => {
    loadingElement.hidden = false
  })
})

window.addEventListener('pageshow', () => {
  loadingElement.hidden = true
})
```

We listen for `submit` on every form, including ones we add later. We let the browser send the request normally. The next page starts with a hidden spinner. `pageshow` also hides it when the browser restores a page with Back.

**Try it** on Sign In. A local response can be very fast. Temporarily remove `hidden` in the browser's Elements panel to inspect the ring. Refresh to reset. Submit with an empty required input and confirm the spinner stays hidden.

---

← [Home and navigation](../navigation/README.md)   ·   [All lessons](../README.md)   ·   [🎓 You Do · Listings](../listings/README.md) →
