<h1>
  <span class="headline">Open House</span>
  <span class="subhead">Add Favourites to the Listing Schema</span>
</h1>

**Learning objective:** By the end of this lesson, students will be able to store multiple user references in an array.

One user can favourite many listings. One listing can be favourited by many users. This is a **many-to-many relationship**.

In `models/listing.js`, add a comma after the `owner` field, then add:

```javascript
favoritedByUsers: [
  {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }
]
```

We keep the code name `favoritedByUsers` throughout the app. It stores IDs, not usernames.

| Field | Stores |
| --- | --- |
| `owner` | One user ID |
| `favoritedByUsers` | An array of user IDs |

Mongoose gives this array an empty default for new listings. An older listing without the field is also read with the array default; saving it stores the field.

## 🎓 You Do: Extend the ERD

Add the many-to-many favourites relationship. Explain how a single user's ID can appear in several listings without copying that user's entire document.
