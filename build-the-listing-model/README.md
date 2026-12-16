<h1>
  <span class="headline">Open House</span>
  <span class="subhead">Build the Listing Model</span>
</h1>

**Learning objective:** By the end of this lesson, students will be able to create a listing schema that references its owner.

Run:

```bash
touch models/listing.js
```

Add to `models/listing.js`:

```javascript
const mongoose = require('mongoose')

const listingSchema = new mongoose.Schema({
  streetAddress: {
    type: String,
    required: true,
    trim: true
  },
  city: {
    type: String,
    required: true,
    trim: true
  },
  price: {
    type: Number,
    required: true,
    min: 0
  },
  size: {
    type: Number,
    required: true,
    min: 0
  },
  image: {
    type: String,
    required: true,
    trim: true
  },
  owner: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  }
}, { timestamps: true })

const Listing = mongoose.model('Listing', listingSchema)

module.exports = Listing
```

The familiar fields describe the property. The `owner` field is new:

- `ObjectId` means it stores a document ID.
- `ref: 'User'` names the Mongoose model that the ID refers to.
- `required: true` means every listing must have an owner.

`trim: true` removes spaces at the beginning and end of text. A field containing only spaces becomes empty, so its required validation fails.

> 💡 The form will not ask users to enter an owner ID. We will get it from the signed-in user's session.
