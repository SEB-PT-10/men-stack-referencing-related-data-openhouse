<h1>
  <span class="headline">Open House</span>
  <span class="subhead">🎓 You Do 1 · Model and files</span>
</h1>

[Open House](../README.md) · [Exercise checklist](../listings/README.md) · [Optional data](../sample-properties/README.md)

**Learning objective:** By the end of this lesson, students will be able to create the Listing model and prepare the views and controller.

## 1. Decide what to save

Open `models/user.js` as a pattern. A street address can contain letters. A price needs to work in a calculation.

| Field | Mongoose type | Rule | Example |
| --- | --- | --- | --- |
| `streetAddress` | `String` | Required, trim spaces | Flat 12, Road 1702 |
| `city` | `String` | Required, trim spaces | Manama |
| `price` | `Number` | Required, minimum 0 | 87500 |
| `size` | `Number` | Required, minimum 1 | 112 |
| `image` | `String` | Optional, default to an empty string | A photo URL |

A **Number** lets us compare prices by value. In the browser console, try these two lines.

```javascript
console.log('9' > '100')
console.log(9 > 100)
```

The first gives `true`. JavaScript compares the first characters, and `'9'` comes after `'1'`. The second gives `false` because nine is smaller than one hundred.

Even a number input sends text in our form. Mongoose uses the schema to turn `'87500'` into `87500`. `min` sets the smallest allowed value. `trim: true` removes spaces from both ends of a string.

## 2. Make the model

- Create `models/listing.js`. Import Mongoose.
- Define `listingSchema` using the table. Include timestamps.
- Make the model named `Listing` and export it.
- Save prices in BHD and sizes in square metres. Leave the units out of the numbers.

<details>
<summary><strong>💡 View the model solution</strong></summary>

```bash
touch models/listing.js
```

**`models/listing.js`**

```javascript
const mongoose = require('mongoose')

const listingSchema = new mongoose.Schema({
  streetAddress: { type: String, required: true, trim: true },
  city: { type: String, required: true, trim: true },
  price: { type: Number, required: true, min: 0 },
  size: { type: Number, required: true, min: 1 },
  image: { type: String, default: '' }
}, { timestamps: true })

const Listing = mongoose.model('Listing', listingSchema)

module.exports = Listing
```

</details>

## 3. Prepare the files

Make a `listings` folder inside `views`. Create the four EJS files in the chart. Create `controllers/listings.js` and require the Listing model in it. Leave the routes for the next part.

<details>
<summary><strong>💡 View the file setup</strong></summary>

```bash
mkdir -p views/listings
touch views/listings/index.ejs views/listings/new.ejs
touch views/listings/show.ejs views/listings/edit.ejs
touch controllers/listings.js
```

**`controllers/listings.js`**

```javascript
const Listing = require('../models/listing')
```

</details>

**Check** the model in a second terminal from the app root.

```bash
node -e "console.log(require('./models/listing').modelName)"
```

You should see `Listing`. There are no records yet. No new CSS is needed here.

---

← [🎓 You Do · Listings](../listings/README.md)   ·   [All lessons](../README.md)   ·   [🎓 You Do 2 · Index](../listing-index/README.md) →
