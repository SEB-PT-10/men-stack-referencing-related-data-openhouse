<h1>
  <span class="headline">Open House</span>
  <span class="subhead">Setup</span>
</h1>

**Learning objective:** By the end of this lesson, students will be able to start Open House from the completed MEN auth template.

We have already built authentication. We will reuse it.

## 1. Make a separate project

Use a fresh copy of the completed `men-auth-template` supplied by your instructor. Name the folder `open-house`. Keep your original auth project available for reference.

Open Git Bash on Windows or Terminal on macOS. From the directory containing the new folder:

```bash
cd open-house
npm install
code .
```

Keep the existing `package.json` and its dependencies. We do not need a new package for styling, loading indicators, or error messages.

## 2. Check the environment

The new copy needs its own `.env` containing `MONGODB_URI` and `SESSION_SECRET`. Use your working database connection. Choose a separate database name for Open House if you want to keep its test data separate.

Make sure `.gitignore` contains:

```text
.env
node_modules
```

Keep `package-lock.json` in version control. Never paste a connection string or session secret into a lesson file or commit it.

## 3. Confirm the starting point

Start the app:

```bash
nodemon server.js
```

Visit `http://localhost:3000`. Create an account, sign out, sign in, and visit the dashboard.

If an auth action fails, fix it before continuing.

| Existing feature | What we will keep |
| --- | --- |
| Auth URLs | `/auth/signup`, `/auth/signin`, `/auth/signout` |
| Sign-out request | A POST form with `?_method=DELETE` |
| Controllers | Named functions exported from controller files |
| Views | Explicit `.ejs` extensions in `res.render()` |
| Auth middleware | `isSignedIn` and `passUserToView` |
| Sessions | Existing `MongoStore` configuration |

> 💡 The supplied template already has `app.use(express.static('public'))`. Keep this line once. We will add files inside `public`.

## 🎓 You Do: Check route protection

Sign out, then enter `/dashboard` in the address bar. Confirm that the app sends you to `/auth/signin`.
