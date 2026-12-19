<h1>
  <span class="headline">Open House</span>
  <span class="subhead">Reference materials</span>
</h1>

## Quick links

- [Optional property data and photo credits](../sample-properties/README.md)
- [Listing route chart](../listings/README.md)
- [Ownership ERD](../assets/erd-1.svg) · [Favorites ERD](../assets/erd-2.svg) · [Questions ERD](../assets/erd-3.svg)
- [Open House logo and favicon](../assets/logo.svg) · AI-assisted design, built as an editable SVG for this lesson.

## Where to look when something breaks

| Symptom | First check |
| --- | --- |
| Navbar or CSS missing | Check the relative include path. Visit `/style.css` directly. |
| Old tab icon | Open `/logo.svg` directly, then reopen the tab. |
| `Cannot GET /auth/sign-in` | The current starter uses `/auth/signin`. Check the action and href. |
| `CastError` when opening New | Register `/listings/new` before `/listings/:listingId`. |
| Form submits but the field is missing | Compare `name`, `req.body` and the schema. |
| Edit creates another property | Check the ID and `?_method=PUT` in the form action. |
| Owner name missing | Check the database name, saved `owner` ID and `populate` in this controller. |
| Guest gets a property error | Check for `user` before reading `user._id`. |
| `userHasFavorited is not defined` | Pass it from `show` to `res.render` along with `foundListing` and `isOwner`. |
| Questions appear with no author name | Populate `questions.author` in `show`. |
| Button spins forever | Confirm the action ends with `res.render` or `res.redirect`. Check the terminal for an error. |

## CSS guide in this project

| Goal | Where we apply it |
| --- | --- |
| Choose a small palette and repeat spacing | [Theme, gradient and width](../navigation/README.md) |
| Line up links and organize text | [Navbar, headings and banner](../navigation/README.md) |
| Make controls readable with a keyboard | [Labels, focus and alerts](../forms-and-feedback/README.md) |
| Keep photos and card edges consistent | [Flexbox cards and badges](../listing-index/README.md) |
| Show full-size photos on a detail page | [Show](../listing-show/README.md) |
| Distinguish destructive actions | [Delete](../listing-delete/README.md) |
| Bring new controls into the same design | [Question form](../questions/README.md) |

## Documentation

- [Google Fonts CSS API](https://developers.google.com/fonts/docs/css2) and [DM Sans](https://fonts.google.com/specimen/DM+Sans)
- MDN on [CSS variables](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Cascading_variables/Using_custom_properties), [Flexbox wrapping](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Flexible_box_layout/Wrapping_items), [linear gradients](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/gradient/linear-gradient) and [keyframes](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@keyframes)
- [Express routing](https://expressjs.com/en/guide/routing.html), [error handling](https://expressjs.com/en/guide/error-handling/) and [EJS includes](https://ejs.co/#docs)
- Mongoose on [schema types](https://mongoosejs.com/docs/schematypes.html), [validation](https://mongoosejs.com/docs/validation.html), [population](https://mongoosejs.com/docs/populate.html) and [subdocuments](https://mongoosejs.com/docs/subdocs.html)
- MongoDB on [data modeling](https://www.mongodb.com/docs/manual/data-modeling/best-practices/), [unbounded arrays](https://www.mongodb.com/docs/manual/data-modeling/design-antipatterns/unbounded-arrays/), [`$addToSet`](https://www.mongodb.com/docs/manual/reference/operator/update/addToSet/) and [`$pull`](https://www.mongodb.com/docs/manual/reference/operator/update/pull/)
- [MDN on Intl.NumberFormat](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/NumberFormat)

[Module home](../README.md)
