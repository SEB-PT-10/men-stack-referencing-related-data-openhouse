<h1>
  <span class="headline">Open House</span>
  <span class="subhead">Prepare the Shared Layout</span>
</h1>

**Learning objective:** By the end of this lesson, students will be able to update the existing auth views with a stylesheet and shared navigation.

We will make small HTML changes before adding listings. Keep the working authentication code in `server.js` and `controllers/auth.js`.

## 1. Start the stylesheet

Run:

```bash
mkdir -p public
touch public/style.css views/partials/navbar.ejs
```

If you already added the earlier full stylesheet, replace it with the following starting styles. We will add the remaining rules as we use them.

Add to `public/style.css`:

```css
/* BASE STYLES */
html {
  --primary: #0d6efd;
  --light: #f8f9fa;
  --dark: #212529;
  --white: #ffffff;
  --border-color: #dee2e6;
  --border-radius: 8px;
}

* {
  box-sizing: border-box;
}

body {
  margin: 0;
  font-family: system-ui, sans-serif;
  line-height: 1.5;
  background: var(--light);
  color: var(--dark);
}

h1,
h2,
p {
  margin-top: 0;
}

a {
  color: var(--primary);
}

.container {
  width: 90%;
  max-width: 70rem;
  margin: 2rem auto;
}
```

A **CSS variable** gives a value a name. For example, `var(--primary)` uses the colour stored in `--primary`.

The `container` class keeps content away from the edges and limits the page width.

## 2. Update the shared head

Replace `views/partials/head.ejs` with:

```ejs
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Open House</title>
  <link rel="stylesheet" href="/style.css">
</head>
```

The URL is `/style.css` because Express serves files from inside `public`. We do not include `public` in the URL.

## 3. Add navigation

Add to `views/partials/navbar.ejs`:

```ejs
<nav class="navbar" aria-label="Main navigation">
  <a href="/">Open House</a>

  <div class="row">
    <% if (user) { %>
      <a href="/dashboard">Dashboard</a>
      <form action="/auth/signout?_method=DELETE" method="POST">
        <button type="submit">Sign Out</button>
      </form>
    <% } else { %>
      <a href="/auth/signup">Sign Up</a>
      <a href="/auth/signin">Sign In</a>
    <% } %>
  </div>
</nav>
```

Keep the sign-out form. It sends the DELETE request expected by the completed template.

Append to `public/style.css`:

```css
/* NAVIGATION AND ACTIONS */
.row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 1rem;
}

.navbar {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
  padding: 1rem;
  background: var(--dark);
}

.navbar a {
  color: var(--white);
}

button,
.btn {
  display: inline-block;
  padding: 0.6rem 1rem;
  font: inherit;
  background: var(--primary);
  color: var(--white);
  border: none;
  border-radius: var(--border-radius);
  text-decoration: none;
  cursor: pointer;
}

button:hover,
.btn:hover {
  opacity: 0.9;
}
```

| Selector | Purpose |
| --- | --- |
| `.navbar` | Arrange and colour the navigation bar |
| `.row` | Place related controls beside each other |
| `button` | Style actual buttons automatically |
| `.btn` | Give a link the same appearance as a button |

## 4. Update the home page

Replace `views/home.ejs` with:

```ejs
<%- include('./partials/head') %>
<body>
  <%- include('./partials/navbar') %>

  <main class="container">
    <% if (user) { %>
      <h1>Welcome, <%= user.username %>!</h1>
      <p>Manage your account and explore Open House.</p>
      <a href="/dashboard" class="btn">View Dashboard</a>
    <% } else { %>
      <h1>Welcome to Open House</h1>
      <p>Create an account to browse and manage property listings.</p>
      <div class="row">
        <a href="/auth/signup" class="btn">Create an Account</a>
        <a href="/auth/signin">Sign In</a>
      </div>
    <% } %>
  </main>
</body>
</html>
```

Sign Out now lives in the navbar, so we have removed its duplicate form from this page.

## 5. Update the dashboard

Replace `views/dashboard.ejs` with:

```ejs
<%- include('./partials/head') %>
<body>
  <%- include('./partials/navbar') %>

  <main class="container">
    <h1><%= user.username %>'s Dashboard</h1>
    <p>You are signed in.</p>
    <a href="/">Return Home</a>
  </main>
</body>
</html>
```

## 🎓 You Do: Check both navigation states

1. Visit the home page while signed out. Check Sign Up and Sign In.
2. Sign in. Check Dashboard and Sign Out.
3. Make the browser narrower. Confirm that the navigation can wrap.
4. Temporarily change `--primary`. Confirm that links and buttons change together, then restore it.
