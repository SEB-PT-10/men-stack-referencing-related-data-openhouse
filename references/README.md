<h1>
  <span class="headline">Open House</span>
  <span class="subhead">References</span>
</h1>

## Completed reference files

- [Combined stylesheet](./style.css)
- [Form loading script](./form-loading.js)
- [Core application](../internal-resources/completed-app/README.md)
- [Application with optional extensions](../internal-resources/completed-app-with-extensions/README.md)
- [Instructor notes](../internal-resources/instructor-notes.md)

## Core routes, in order

Keep the existing auth/dashboard routes. These listing routes go above the final 404/error handlers:

```javascript
app.get('/listings', isSignedIn, listingsCtrl.index)
app.get('/listings/new', isSignedIn, listingsCtrl.showNewForm)
app.post('/listings', isSignedIn, listingsCtrl.create)
app.get('/listings/:listingId', isSignedIn, listingsCtrl.show)
app.delete('/listings/:listingId', isSignedIn, listingsCtrl.deleteListing)
app.get('/listings/:listingId/edit', isSignedIn, listingsCtrl.edit)
app.put('/listings/:listingId', isSignedIn, listingsCtrl.update)
app.post('/listings/:listingId/favorites', isSignedIn, listingsCtrl.favorite)
app.delete('/listings/:listingId/favorites', isSignedIn, listingsCtrl.unfavorite)
```

## Final listings-controller exports

Every function listed below must be defined above this object:

```javascript
module.exports = {
  index: index,
  showNewForm: showNewForm,
  create: create,
  show: show,
  deleteListing: deleteListing,
  edit: edit,
  update: update,
  favorite: favorite,
  unfavorite: unfavorite
}
```

## Official documentation

- [Express: error handling](https://expressjs.com/en/guide/error-handling.html)
- [Express: handling 404 responses](https://expressjs.com/en/starter/faq.html#how-do-i-handle-404-responses)
- [Mongoose: population](https://mongoosejs.com/docs/populate.html)
- [Mongoose: validation](https://mongoosejs.com/docs/validation.html)
- [Mongoose: documents and saving](https://mongoosejs.com/docs/documents.html)
- [MongoDB: $addToSet](https://www.mongodb.com/docs/manual/reference/operator/update/addToSet/)
- [MongoDB: $pull](https://www.mongodb.com/docs/manual/reference/operator/update/pull/)
- [MDN: form submit event](https://developer.mozilla.org/en-US/docs/Web/API/HTMLFormElement/submit_event)
- [MDN: pageshow event](https://developer.mozilla.org/en-US/docs/Web/API/Window/pageshow_event)
- [MDN: hidden attribute](https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/hidden)
- [MDN: CSS keyframes](https://developer.mozilla.org/en-US/docs/Web/CSS/@keyframes)
- [MDN: prefers-reduced-motion](https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion)
- [MDN: formatting numbers](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number/toLocaleString)

## CSS introduced when needed

| Lesson | New CSS |
| --- | --- |
| Prepare the Shared Layout | Variables, base elements, container, navbar, row, buttons |
| Prepare the Auth Forms | Narrow container, card, labels, inputs, textarea |
| Build the New Page | Reuse form styles |
| Handle Errors and Show Alerts | Danger colour and alert |
| Add a Loading State | Loading message, spinner, disabled button |
| Display Listings and Their Owners | Grid and small-screen media query |
| Build the Show Page | Reuse card styles |
| Delete a Listing | Danger button |
| Edit, update, favourites, and extensions | Reuse existing styles |
