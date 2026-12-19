<h1>
  <span class="headline">Open House</span>
  <span class="subhead">🎓 You Do · Listings</span>
</h1>

[Open House](../README.md)

**Learning objective:** By the end of this lesson, students will be able to connect seven requests to four EJS views and a Listing model.

## Your brief

A property agency needs a list of homes for sale. Build **CRUD** for a listing. That means **Create**, **Read**, **Update** and **Delete**. Use the auth app you just styled.

Work through the seven parts in order. Try each task before opening its solution. If you get stuck, open just the part you need. You may use [optional sample properties and photos](../sample-properties/README.md).

| Part | Stop when you can… |
| --- | --- |
| [1. Model and files](../listing-model/README.md) | Load the model without errors |
| [2. Index](../listing-index/README.md) | Open the empty Listings page |
| [3. New and Create](../listing-create/README.md) | Add a home and see its card |
| [4. Show](../listing-show/README.md) | Open a different page for each home |
| [5. Edit and Update](../listing-update/README.md) | Save a new price and see it on Show |
| [6. Delete](../listing-delete/README.md) | Remove just the selected home |
| [7. Protect the routes](../listing-access/README.md) | Browse as a guest and block changes |

## Route chart

| Screen or action | Method | Path | Controller function | After the last step |
| --- | --- | --- | --- | --- |
| Index | GET | `/listings` | `index` | Everyone |
| New | GET | `/listings/new` | `showNewForm` | Signed in |
| Create | POST | `/listings` | `create` | Signed in |
| Show | GET | `/listings/:listingId` | `show` | Everyone |
| Edit | GET | `/listings/:listingId/edit` | `edit` | Signed in |
| Update | PUT | `/listings/:listingId` | `update` | Signed in |
| Delete | DELETE | `/listings/:listingId` | `deleteListing` | Signed in |

**Build all seven routes first.** Add `isSignedIn` in Part 7. Work locally with fictional listings during the exercise. Anyone who can reach the earlier version can change data.

## Repeat this pattern

1. Make the screen, link or form first. You can start with a heading.
2. Read the method and URL from your UI.
3. Write the function in `controllers/listings.js`. Export it.
4. Connect it in `server.js`. Complete the EJS with the data from `res.render`.
5. Test one behavior. Check the method and URL in your terminal.

Keep one `module.exports` object at the bottom of the controller. Add each new function **above** it. When a solution shows `module.exports` again, replace your existing export block with that one. Add routes after the auth routes and before `app.listen`. Append new CSS to `public/style.css`. Keep the shared selector names even if you change the colors.

> 💡 Four views cover seven requests. Create, Update and Delete change data, then redirect to a page you have already built.

---

← [Forms and feedback](../forms-and-feedback/README.md)   ·   [All lessons](../README.md)   ·   [🎓 You Do 1 · Model and files](../listing-model/README.md) →
