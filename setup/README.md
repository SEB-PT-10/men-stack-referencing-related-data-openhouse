<h1>
  <span class="headline">Open House</span>
  <span class="subhead">Setup</span>
</h1>

**Learning objective:** By the end of this lesson, students will be able to start Open House from the completed MEN auth template.

We have already built authentication. We will reuse it.

## 1. Make a separate project

Navigate to your lectures directory:

```bash
cd ~/code/ga/lectures
```

Next, navigate to your completed `men-auth-template` on [GitHub.com](github.com).  We need to clone the repo and then rename it `open-house` which we can do in one command:

> Be sure to replace the link with your own repo link, unless you'd like to clone the instructor's version of `men-auth-template`

```bash
git clone https://github.com/SEB-PT-10/men-auth-template.git open-house
```


Then navigate into your new `open-house` directory and install necessary dependencies (this will make our node_modules folder and install packages like express, mongoose, and any other package listed in the `package.json` file under dependencies):

```bash
cd open-house
npm install
```

Open the folder in VSCode:

```bash
code .
```

## 2. Check the environment

The new copy needs its own `.env` containing `MONGODB_URI=` and `SESSION_SECRET=`. Use the following command to generate a session secret for `open-house`:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

> Don't forget to change your database name in your connection string - something like `open-house` is appropriate for this app.

Make sure `.gitignore` contains:

```text
.env
node_modules
```

## 3. Confirm the starting point

Start the app:

```bash
nodemon server.js
```

Before you edit files, check these three details.

| File | What to find |
| --- | --- |
| `views/partials/head.ejs` | The opening HTML and the whole `<head>` |
| `server.js` | `app.use(express.static('public'))` and `app.use(passUserToView)` |
| `server.js` | `/auth/signup`, `/auth/signin` and `/auth/signout` |

Visit `http://localhost:3000`. Create an account, sign out, sign in, and visit the dashboard.

If an auth action fails, fix it before continuing.

> 💡 If you see a connection error, check that the MongoDB service is running.

## Take Note

Find the line that stores the user ID after sign-in in `controllers/auth.js`. Find the line that reads the session in `middleware/pass-user-to-view.js`. We will use both soon.

<details>
<summary><strong>💡 Check the two objects</strong></summary>

<pre><code class="language-javascript">req.session.user = {
  username: userInDatabase.username,
  _id: userInDatabase._id
}</code></pre>

<pre><code class="language-javascript">res.locals.user = req.session.user ? req.session.user : null</code></pre>

</details>
