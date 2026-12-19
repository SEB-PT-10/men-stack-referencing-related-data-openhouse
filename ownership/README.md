<h1>
  <span class="headline">Open House</span>
  <span class="subhead">Listing ownership</span>
</h1>

[Open House](../README.md)

**Learning objective:** By the end of this lesson, students will be able to connect each new listing to the signed-in member who posted it.

Fatima posts a flat in Manama. Sara signs in and opens it. Right now both people can use Edit. The session tells us who is visiting. We also need to know who posted the flat.

## Read our first ERD

An **entity–relationship diagram** (ERD) is a drawing of the things we store and how they connect. Each box names an entity and lists its fields. A line names a relationship. The numbers tell us how many.

![One user can own zero or more listings. Each listing has one owner.](../assets/erd-1.svg)

*AI-assisted diagram. One user can own zero or more listings. Each listing has one owner.*

Start at **User** and read toward **Listing**. The mark beside Listing is `0..*`. Fatima can have no listings or many. Read back toward User. The `1` tells us that a listing has one owner. This is **one-to-many**.

## Follow a single ID

Imagine these records in Compass. We have shortened the IDs for this example.

| Collection | _id | Other fields |
| --- | --- | --- |
| users | U1 | username = Fatima |
| users | U2 | username = Sara |
| listings | L1 | city = Manama, owner = U1 |
| listings | L2 | city = Saar, owner = U1 |

The repeated `U1` is a **reference**. Each listing points to the same User. If Fatima changes her username, we can look up the current name using the same ID.

**If you know SQL**, this is like a `listings.owner_id` column pointing to `users.id`. Mongoose's `ref` names the model to look up. It does not enforce a SQL foreign-key constraint or delete other documents automatically.

**Why put the ID here?** Each listing needs just one value. An array of listing IDs on User could grow as the user adds homes. Saving both directions would also give us two places to update.

## 1. Keep the practice records

Earlier listings have no owner. Adding a required field cannot tell us who created them. Keep the practice database intact.

1. Sign out. Stop nodemon with **Ctrl+C**.
2. In `.env` change only the database name from `open_house_practice` to `open_house_owners`. Keep the secret. With local MongoDB use this line.

```text
MONGODB_URI=mongodb://127.0.0.1:27017/open_house_owners
```

3. Run `nodemon server.js`. Check the new database name in the terminal.
4. Sign up again as Fatima and confirm that Listings is empty. This database has its own accounts and sessions.

> 💡 On a real project we would plan how to assign older records using reliable account data. Here a separate practice database lets us keep both versions.

## 2. Show the publisher on New

In `views/listings/new.ejs` add this line under the heading and above the form.

```html
<p>Posting as <strong><%= user.username %></strong></p>
```

Reload New. The name comes from the session. The server already knows the user ID. A form field could be changed by a visitor.

## 3. Add the reference

In `models/listing.js` put a comma after the `image` field. Add this field inside `listingSchema`.

```javascript
  owner: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  }
```

- `ObjectId` is the type Mongoose uses for these document IDs.
- `ref: 'User'` matches the model name in `models/user.js`.
- `required: true` means each new listing must have an owner.

## 4. Attach the ID when creating a home

In `controllers/listings.js` add one line inside `create` immediately before `await Listing.create(listingData)`.

```javascript
listingData.owner = req.session.user._id
```

The browser sends the five editable values. The server adds the owner. Keep `owner` out of the Edit form and out of the update data.

<details>
<summary><strong>💡 Check the whole Create function</strong></summary>

```javascript
const create = async (req, res) => {
  const listingData = {
    streetAddress: req.body.streetAddress,
    city: req.body.city,
    price: req.body.price,
    size: req.body.size,
    image: req.body.image
  }
  listingData.owner = req.session.user._id
  await Listing.create(listingData)
  res.redirect('/listings')
}
```

</details>

## 🎓 You Do

Create two listings while signed in as Fatima. Open `open_house_owners` in Compass. Find Fatima's `_id` in `users`. Compare it with both `owner` values in `listings`. The listings should have different IDs of their own and the same owner ID.

Save one Show URL. We will use it to test a second account. Stay on local practice data until the next step protects changes.

---

← [🎓 You Do 7 · Protect the routes](../listing-access/README.md)   ·   [All lessons](../README.md)   ·   [Owner names and permissions](../owner-access/README.md) →
