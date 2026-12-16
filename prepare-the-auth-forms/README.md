<h1>
  <span class="headline">Open House</span>
  <span class="subhead">Prepare the Auth Forms</span>
</h1>

**Learning objective:** By the end of this lesson, students will be able to reuse a card and simple form styles on the existing auth pages.

Our auth routes already work. Now we will give both forms the same structure that we will use for listing forms.

## 1. Add form styles

Append to `public/style.css`:

```css
/* FORMS AND CARDS */
.container-small {
  max-width: 36rem;
}

.card {
  padding: 1.5rem;
  background: var(--white);
  border: 1px solid var(--border-color);
  border-radius: var(--border-radius);
}

label {
  display: block;
  margin-bottom: 0.25rem;
  font-weight: bold;
}

input,
select,
textarea {
  width: 100%;
  padding: 0.75rem;
  margin-bottom: 1rem;
  font: inherit;
  background: var(--white);
  color: var(--dark);
  border: 1px solid var(--border-color);
  border-radius: var(--border-radius);
}

textarea {
  min-height: 8rem;
  resize: vertical;
}
```

`container-small` narrows a page. `card` gives a section a white background and border. Labels and inputs receive their styles automatically.

## 2. Update Sign In

Replace `views/auth/sign-in.ejs` with:

```html
<%- include('../partials/head') %>
<body>
  <%- include('../partials/navbar') %>

  <main class="container container-small">
    <section class="card">
      <h1>Sign In</h1>
      <form action="/auth/signin" method="POST">
        <label for="username">Username</label>
        <input type="text" id="username" name="username"
          autocomplete="username" required>

        <label for="password">Password</label>
        <input type="password" id="password" name="password"
          autocomplete="current-password" required>

        <button type="submit">Sign In</button>
      </form>
    </section>
  </main>
</body>
</html>
```

We replaced the text labels and `<br>` elements with real `<label>` elements. Each label's `for` matches its input's `id`.

## 3. Update Sign Up

Replace `views/auth/sign-up.ejs` with:

```html
<%- include('../partials/head') %>
<body>
  <%- include('../partials/navbar') %>

  <main class="container container-small">
    <section class="card">
      <h1>Create an Account</h1>
      <form action="/auth/signup" method="POST">
        <label for="username">Username</label>
        <input type="text" id="username" name="username"
          autocomplete="username" required>

        <label for="password">Password</label>
        <input type="password" id="password" name="password"
          autocomplete="new-password" required>

        <label for="confirm-password">Confirm Password</label>
        <input type="password" id="confirm-password" name="confirmPassword"
          autocomplete="new-password" required>

        <button type="submit">Sign Up</button>
      </form>
    </section>
  </main>
</body>
</html>
```

Keep `name="confirmPassword"`. Our controller uses that exact property name.

> 💡 The `required` attribute helps users complete forms. Later, we will also handle invalid data on the server.

#### A note on `auto-complete`

`autocomplete="new-password"` tells the browser: **“The user is creating a new password.”**

It helps prevent autofilling an existing password and may suggest a strong new one.

- **Sign-up or password reset:** `autocomplete="new-password"`
- **Sign-in:** `autocomplete="current-password"`

The auth-template HTML preparation is complete. All five pages/partials we changed use the same stylesheet and navigation.
