<h1>
  <span class="headline">Open House</span>
  <span class="subhead">Add Questions to Listings</span>
</h1>

**Learning objective:** By the end of this lesson, students will be able to embed questions while referencing their authors.

**Optional extension.** Start after completing the core lesson.

A question belongs to one listing. We will store it inside that listing and reference the person who asked it.

| Data | Storage |
| --- | --- |
| Question text and timestamps | Embedded inside a listing |
| Question author | Reference to a User document |

## 1. Extend the model

In `models/listing.js`, define this schema after the Mongoose import and before `listingSchema`:

```javascript
const questionSchema = new mongoose.Schema({
  text: {
    type: String,
    required: true,
    trim: true
  },
  author: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  }
}, { timestamps: true })
```

Add a comma after `favoritedByUsers` in the existing listing schema, then add:

```javascript
questions: [questionSchema]
```

## 2. Add the controller and route

Create `controllers/questions.js` and add:

```javascript
const Listing = require('../models/listing')

const create = async (req, res, next) => {
  try {
    const listing = await Listing.findById(req.params.listingId)

    if (!listing) {
      return res.status(404).render('error.ejs', {
        errorMessage: 'We could not find that listing.'
      })
    }

    const questionData = {
      text: req.body.text,
      author: req.session.user._id
    }

    listing.questions.push(questionData)
    await listing.save()
    res.redirect(`/listings/${listing._id}`)
  } catch (error) {
    next(error)
  }
}

module.exports = {
  create: create
}
```

We push the question into the parent listing, then save the parent. Mongoose also validates the embedded question. The shared handler displays a 400 error page if the question is invalid.

In `server.js`, import:

```javascript
const questionsCtrl = require('./controllers/questions')
```

Above the error handlers, add:

```javascript
app.post('/listings/:listingId/questions', isSignedIn, questionsCtrl.create)
```

The author comes from the session, and the route is protected.

## 3. Load the authors

In the existing `show` controller, replace only its query with:

```javascript
const listing = await Listing.findById(req.params.listingId)
  .populate('owner')
  .populate('questions.author')
```

Keep the missing-listing check, ownership check, favourites loop, and render call.

## 4. Add the form and question list

In `views/listings/show.ejs`, place this after the property article and before `</main>`:

```ejs
<section>
  <h2>Questions about this property</h2>

  <form
    action="/listings/<%= listing._id %>/questions"
    method="POST"
    class="loading-form"
  >
    <label for="question-text">Ask a question</label>
    <textarea id="question-text" name="text" required></textarea>
    <button type="submit">Ask Question</button>
    <p class="loading-message" role="status" hidden>
      <span class="spinner" aria-hidden="true"></span>
      Posting question…
    </p>
  </form>

  <h3>Questions from users</h3>
  <% if (listing.questions.length === 0) { %>
    <p>No questions yet.</p>
  <% } else { %>
    <% listing.questions.forEach((question) => { %>
      <article class="card">
        <p><%= question.text %></p>
        <% if (question.author) { %>
          <p>Asked by <%= question.author.username %></p>
        <% } else { %>
          <p>Author unavailable</p>
        <% } %>
      </article>
    <% }) %>
  <% } %>
</section>
```

The form, cards, loading script, spinner, and error page already exist. We do not need new CSS or JavaScript.

## 🎓 You Do: Test as two users

Ask “Is parking included?” and “Are utilities included?” from different accounts. Confirm that each question displays its author. Submit only spaces and check the 400 error page. Open the database and confirm that questions are embedded in the listing.

This extension uses a shared error page for invalid questions. The listing forms' inline-error pattern is a possible later improvement if you want to preserve the question text on the show page.
