<h1>
  <span class="headline">Open House</span>
  <span class="subhead">Home and navigation</span>
</h1>

[Open House](../README.md)

**Learning objective:** By the end of this lesson, students will be able to share a navbar across pages and style the starter with CSS variables.

Start with the pages that already work. Our goal is to sign out from any page.

![Signed-in home with the shared navbar and a two-color welcome banner](../assets/welcome.png)

## 1. Give the browser three files

```bash
mkdir -p public
touch public/style.css public/logo.svg views/partials/nav.ejs
```

Copy the [provided SVG](../assets/logo.svg) into `public/logo.svg`, or paste this entire block into the new file. SVG is text that describes shapes. You can use it like any other image.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <title>Open House</title>
  <rect width="64" height="64" rx="11" fill="#104943"/>
  <circle cx="47" cy="16" r="5.5" fill="#ffb574"/>
  <path d="M10 35 32 17 54 35V36H49V53H38V43a6 6 0 0 0-12 0v10H15V36H10Z" fill="#fffaf1"/>
</svg>
```

Replace `views/partials/head.ejs`. Keep the opening HTML here. Each page will add its own `<body>`.

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Open House</title>
  <link rel="icon" type="image/svg+xml" href="/logo.svg">
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;700&amp;display=swap">
  <link rel="stylesheet" href="/style.css">
</head>
```

The tab icon and the logo use one file. The Google Fonts link loads **DM Sans**. The local stylesheet applies it. If the font cannot load, the browser uses `sans-serif`.

> 💡 The starter already serves `public`. Open [the logo](http://localhost:3000/logo.svg). The URL starts with `/logo.svg` because Express looks inside `public` for us.

## 2. Move the links into one partial

Put this in `views/partials/nav.ejs`. Keep the sign-out form. Signing out changes the session, so it needs the same request as before.

```html
<nav>
  <a class="brand" href="/">
    <img src="/logo.svg" width="40" height="40" alt="">
    Open House
  </a>
  <% if (user) { %>
    <a href="/dashboard">Dashboard</a>
    <form action="/auth/signout?_method=DELETE" method="POST">
      <button type="submit">Sign Out</button>
    </form>
  <% } else { %>
    <a href="/auth/signin">Sign In</a>
    <a href="/auth/signup">Sign Up</a>
  <% } %>
</nav>
```

The brand link already says Open House. The empty `alt` keeps a screen reader from reading the name twice.

Replace `views/home.ejs`. Moving the old links out of Home avoids two sets of controls.

```html
<%- include('./partials/head') %>
<body>
  <%- include('./partials/nav') %>
  <main>
    <header>
      <% if (user) { %>
        <h1>Welcome, <%= user.username %>!</h1>
      <% } else { %>
        <h1>Find a home in Bahrain</h1>
      <% } %>
      <p>Explore apartments, townhouses and villas across the islands.</p>
    </header>
  </main>
</body>
</html>
```

Replace `views/dashboard.ejs`.

```html
<%- include('./partials/head') %>
<body>
  <%- include('./partials/nav') %>
  <main>
    <h1><%= user.username %>’s dashboard</h1>
    <p>Only signed-in users can see this page.</p>
    <a href="/">Return home</a>
  </main>
</body>
</html>
```

In **both** files in `views/auth`, insert this line just after `<body>`. We'll replace those forms next.

```html
<%- include('../partials/nav') %>
```

**Check** the two include paths. Home and Dashboard use `./partials`. The forms sit inside `views/auth`, so `../` takes us up one folder. Sign out and back in before styling.

## 3. Choose a palette

Start `public/style.css` with these variables. **Choose your own colors** and keep the names. Use light text on a dark button and dark text on a light badge.

```css
html {
  --color-primary: #104943;
  --color-secondary: #22675d;
  --color-accent: #ffb574;
  --color-background: #f7f6f1;
  --color-surface: #ffffff;
  --color-text: #18332f;
  --color-muted: #536763;
  --color-border: #c2d0cb;
  --color-danger: #982f39;
  --color-alert: #ffedeb;
  --gradient: linear-gradient(120deg, var(--color-primary), var(--color-secondary));

  --space-xs: 0.375rem;
  --space-sm: 0.75rem;
  --space-md: 1.25rem;
  --space-lg: 2rem;
  --radius: 1rem;
}
```

Think of a variable as a name for a repeated choice. `--gradient` combines two named colors. Changing either one updates the banner. `background` accepts a solid color or a gradient.

Use the four spacing sizes for repeated gaps. For example, a label belongs close to its input. Two separate sections need more space.

## 4. Align the page

Append this to the same stylesheet.

```css
* {
  box-sizing: border-box;
}

body {
  margin: 0;
  background: var(--color-background);
  color: var(--color-text);
  font-family: "DM Sans", sans-serif;
  line-height: 1.5;
  overflow-wrap: anywhere;
}

main, nav {
  width: 90%;
  max-width: 1080px;
  margin: 0 auto;
}

main {
  padding: var(--space-lg) 0;
}

h1, h2, p {
  margin: 0 0 var(--space-sm);
}

h1, h2 {
  line-height: 1.2;
}

h1 {
  font-size: 2rem;
}

h2 {
  font-size: 1.25rem;
}

a {
  color: var(--color-primary);
  font-weight: bold;
}

a:hover {
  color: var(--color-secondary);
}
```

- `border-box` counts padding and borders inside the width you set.
- `width: 90%` leaves room at both sides. `max-width` stops content stretching across a large screen.
- `margin: 0 auto` shares the remaining space between the left and right sides.
- Headings use a tighter line height. Long text can wrap instead of pushing the page sideways.

## 5. Use two small Flexbox rows

```css
nav, .brand {
  display: flex;
  align-items: center;
  gap: var(--space-sm);
}

nav {
  flex-wrap: wrap;
  padding: var(--space-md) 0;
  border-bottom: 1px solid var(--color-border);
}

.brand {
  margin-right: auto;
  text-decoration: none;
  font-size: 1.25rem;
}

header {
  padding: var(--space-lg);
  background: var(--gradient);
  color: var(--color-surface);
  border-radius: var(--radius);
  border-bottom: 5px solid var(--color-accent);
}

@media (max-width: 600px) {
  .brand {
    width: 100%;
  }
}
```

`nav` lines up the links. `.brand` lines up the icon and name. Its automatic right margin uses the free space between the brand and the other links. On small screens the brand takes its own row.

## 🎓 You Do

1. Change both gradient colors. Keep the heading readable at each end.
2. Temporarily remove `margin-right: auto`. Compare the links, then put it back.
3. Resize the browser to a phone width. Confirm that you can still reach every link.
4. Sign out from Dashboard. The navbar should switch to **Sign In** and **Sign Up**.

---

← [Concepts](../concepts/README.md)   ·   [All lessons](../README.md)   ·   [Forms and feedback](../forms-and-feedback/README.md) →
