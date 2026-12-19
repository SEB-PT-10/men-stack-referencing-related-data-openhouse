<h1>
  <span class="headline">Open House</span>
  <span class="subhead">Questions inside a listing</span>
</h1>

[Open House](../README.md)

**Learning objective:** By the end of this lesson, students will be able to save a question in a listing and show who asked it.

## 1. Start with Show

Under Favorites, still inside `main`, add this section in `views/listings/show.ejs`. The form belongs to signed-in members. Everyone can read the questions. Wait to refresh until the schema is in place.

```html
<section>
  <h2>Questions</h2>
  <% if (user) { %>
    <form class="panel" action="/listings/<%= foundListing._id %>/questions" method="POST">
      <label for="text">Ask about this property</label>
      <textarea id="text" name="text" rows="3" maxlength="300" required></textarea>
      <button type="submit">Post question</button>
    </form>
  <% } else { %>
    <p><a href="/auth/signin">Sign in to ask a question</a></p>
  <% } %>

  <% if (foundListing.questions.length === 0) { %>
    <p>No questions yet.</p>
  <% } %>
  <% foundListing.questions.forEach((question) => { %>
    <article>
      <% if (question.author) { %>
        <h3><%= question.author.username %></h3>
      <% } else { %>
        <h3>Former member</h3>
      <% } %>
      <p><%= question.text %></p>
    </article>
  <% }) %>
</section>
```

The form sends one field, `text`. The route will tell us which listing receives the question. The session will tell us who wrote it. `<%= question.text %>` prints the text with HTML characters escaped.

## 2. Reuse the form and card styles

In `public/style.css`, extend these three existing selectors. Keep the declarations inside their braces exactly as they are.

| Find | Replace with |
| --- | --- |
| `input, button` | `input, button, textarea` |
| `input` on its own | `input, textarea` |
| `a:focus, button:focus, input:focus` | `a:focus, button:focus, input:focus, textarea:focus` |

Append the following rules for the gap between questions and the author line.

```css
section form, section article {
  margin-bottom: var(--space-sm);
}

h3 {
  font-size: 1rem;
  color: var(--color-muted);
  margin: 0 0 var(--space-xs);
}
```

The question uses an `article`. It gets the same border and spacing as a listing. Only an article **inside** `.cards` gets the small card width.

## 3. Define one question

In `models/listing.js` put this **above** `const listingSchema`. We have to define the question before we can use it in another schema.

```javascript
const questionSchema = new mongoose.Schema({
  text: { type: String, required: true, trim: true, maxlength: 300 },
  author: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  }
}, { timestamps: true })
```

Add a comma after `favoritedByUsers`. Add the next line inside `listingSchema`.

```javascript
  questions: [questionSchema]
```

The square brackets mean many items. The item inside the brackets decides what each one stores.

| Field | Array contents |
| --- | --- |
| `favoritedByUsers` | IDs that point to users |
| `questions` | Small documents with their own text and an author ID |

We need a schema for the shape of one question. We save it through Listing, so there is no separate Question model here.

<details>
<summary><strong>💡 Compare the complete model</strong></summary>

**`models/listing.js`**

```javascript
const mongoose = require('mongoose')

const questionSchema = new mongoose.Schema({
  text: { type: String, required: true, trim: true, maxlength: 300 },
  author: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  }
}, { timestamps: true })

const listingSchema = new mongoose.Schema({
  streetAddress: { type: String, required: true, trim: true },
  city: { type: String, required: true, trim: true },
  price: { type: Number, required: true, min: 0 },
  size: { type: Number, required: true, min: 1 },
  image: { type: String, default: '' },
  owner: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  favoritedByUsers: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }],
  questions: [questionSchema]
}, { timestamps: true })

const Listing = mongoose.model('Listing', listingSchema)

module.exports = Listing
```

</details>

**Check** an existing Show page. Mongoose supplies an empty array when the field is missing. You should see **No questions yet.**

## 4. Save a question

Run `touch controllers/questions.js`. Add the following code.

```javascript
const Listing = require('../models/listing')

const create = async (req, res) => {
  const foundListing = await Listing.findById(req.params.listingId)
  if (!foundListing) {
    return res.status(404).render('error.ejs', {
      message: 'Listing unavailable.'
    })
  }

  if (!req.body.text || req.body.text.trim() === '') {
    return res.status(400).render('error.ejs', {
      message: 'Please enter a question.'
    })
  }

  const questionData = {
    text: req.body.text,
    author: req.session.user._id
  }

  foundListing.questions.push(questionData)
  await foundListing.save()
  res.redirect(`/listings/${req.params.listingId}`)
}

module.exports = { create }
```

Read the last three steps aloud. **Push** adds one item to the array in memory. **Save** writes the parent listing and its embedded questions to MongoDB. **Redirect** tells the browser to request the updated page.

The browser catches a blank field. A string of spaces can still reach the server. `trim()` lets us catch that too.

## 5. Connect the form

In `server.js` import the controller beside the others.

```javascript
const questionsCtrl = require('./controllers/questions')
```

Add this protected route below the Favorites routes.

```javascript
app.post('/listings/:listingId/questions', isSignedIn, questionsCtrl.create)
```

## 6. Display the author's name

In `controllers/listings.js`, replace just the lookup at the start of `show`. Keep the missing-listing check, both flags and the render call.

```javascript
  const foundListing = await Listing.findById(req.params.listingId)
    .populate('owner', 'username')
    .populate('questions.author', 'username')
```

Read `questions.author` from left to right. Go into the questions array, then look up each author. The text is already in the listing.

<details>
<summary><strong>💡 Check the final Show function</strong></summary>

**`controllers/listings.js`**

```javascript
const show = async (req, res) => {
  const foundListing = await Listing.findById(req.params.listingId)
    .populate('owner', 'username')
    .populate('questions.author', 'username')
  if (!foundListing) {
    return res.status(404).render('error.ejs', {
      message: 'Listing unavailable.'
    })
  }

  let isOwner = false
  if (req.session.user && foundListing.owner) {
    isOwner = foundListing.owner._id.equals(req.session.user._id)
  }

  let userHasFavorited = false
  if (req.session.user) {
    foundListing.favoritedByUsers.forEach((userId) => {
      if (userId.equals(req.session.user._id)) {
        userHasFavorited = true
      }
    })
  }

  res.render('listings/show.ejs', {
    foundListing,
    isOwner,
    userHasFavorited
  })
}
```

</details>

## 7. Reuse our alert for invalid requests

A mistyped ID can cause an error before `findById` returns anything. A valid ID with no matching listing returns `null` instead. Our earlier `if (!foundListing)` handles the second case.

Put these two handlers **after all routes and before the server listening section** in `server.js`. Keep future routes above them.

```javascript
app.use((req, res) => {
  res.status(404).render('error.ejs', { message: 'Page unavailable.' })
})

app.use((error, req, res, next) => {
  if (error.name === 'CastError' || error.name === 'ValidationError') {
    return res.status(400).render('error.ejs', {
      message: 'Check the address or form values and try again.'
    })
  }
  console.error(error.message)
  res.status(500).render('error.ejs', {
    message: 'Something went wrong. Please try again.'
  })
})
```

The first handles unmatched URLs. Express 5 sends a rejected async route to the error handler with four parameters. Keep `next` there so Express recognizes the handler. We display a short message and keep unexpected details in the terminal.

## 🎓 You Do

1. Post **Is covered parking included?** as Sara. Open the same listing as Fatima and post a second question.
2. Inspect the listing in Compass. Expand `questions`. Find two text values and two different author IDs.
3. Sign out. Both questions should still be visible. The form should be hidden.
4. Open another home. The two questions should stay on the first home.
5. Open `/listings/bad-id`. Check that the shared alert appears. Then try an unknown URL like `/missing`.

---

---

## ❓❓🙋‍♀️ Which document do we save after adding a question?

➡ The parent Listing. `await foundListing.save()` also saves its embedded questions.

---

---

---

← [Embedding and referencing](../embedding/README.md)   ·   [All lessons](../README.md)   ·   [Formatting currency](../formatting-currency/README.md) →
