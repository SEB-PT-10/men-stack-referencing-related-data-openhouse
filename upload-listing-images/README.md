<h1>
  <span class="headline">Open House</span>
  <span class="subhead">Add Listing Images</span>
</h1>

**Learning objective:** By the end of this lesson, students will be able to upload one small image, store it in MongoDB, and display or replace it.

Complete this section after **Update a Listing**. We already have working forms, controllers, error messages, and a loading state.

## What we are adding

An owner can choose one property photo when creating a listing. Later, the owner can replace it using the edit form. A photo is optional.

We will store the image's contents as a string in the listing document. This lets us keep using a familiar pattern:

```ejs
<img src="<%= listing.image %>" alt="Property photo">
```

The string will contain the image itself. It is not a link to another website or a path to a file on the server.

## 1. Install the upload middleware

Stop nodemon with **Ctrl+C**, then run:

```bash
npm install multer@latest
mkdir -p middleware
touch middleware/upload.js
nodemon server.js
```

**Multer** reads form requests that contain files. It will make the chosen file available as `req.file`.

Add to `middleware/upload.js`:

```javascript
const multer = require('multer')

const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 1000000, // 1 MB
    files: 1
  }
})

module.exports = upload
```

`memoryStorage()` holds the incoming file in memory while we handle the request. The controller will save its contents to MongoDB. We do not need an uploads folder.

Multer measures file sizes in bytes. `1000000` bytes is 1 MB. We allow one small file per request.

## 2. Add one field to the model

In `models/listing.js`, add this property before `owner`:

```javascript
image: String,
```

We already know how to save a string. The only new part will be converting the uploaded file into that string.

The field is optional, so old listings still work.

## 3. Update the new form

In `views/listings/new.ejs`, replace the opening form tag with:

```ejs
<form
  action="/listings"
  method="POST"
  enctype="multipart/form-data"
  class="loading-form"
>
```

Keep the existing inputs, submit button, and loading message. Before the submit button, add:

```html
<label for="image">Property Image (optional)</label>
        <input type="file" id="image" name="image"
          accept="image/jpeg,image/png,image/webp" aria-describedby="image-help">
        <p id="image-help">Choose one JPG, PNG, or WebP image, up to 1 MB.</p>
```

`type="file"` opens a file picker. `enctype="multipart/form-data"` tells the browser to send both text fields and file contents.

The `accept` attribute helps users choose an image. We will also check the reported file type on the server.

> 💡 Do not add `required` to the file input. The photo is optional. Do not add a `value` attribute either.

## 4. Connect Multer to this route

With the imports in `server.js`, add:

```javascript
const upload = require('./middleware/upload')
```

Replace the existing create route with:

```javascript
app.post('/listings', isSignedIn, upload.single('image'), listingsCtrl.create)
```

The order matters:

1. `isSignedIn` checks the user.
2. `upload.single('image')` reads one file from the field named `image`.
3. `listingsCtrl.create` handles the parsed data.

`single('image')` must match `name="image"` in the form.

| Value | Contains |
| --- | --- |
| `req.body.streetAddress` | Text from the address input |
| `req.body.price` | Text from the price input |
| `req.file` | Information about the chosen file |
| `req.file.mimetype` | Its reported type, such as `image/png` |
| `req.file.buffer` | The actual file contents held in memory |

Keep `express.urlencoded()` for our other forms. It does not read multipart file uploads; Multer reads this form and fills both `req.body` and `req.file`.

## 5. Save the image with the listing

In the existing `create` function, keep `listingData`. Add this block **after** that object and **before** `await Listing.create(listingData)`:

```javascript
if (req.file) {
  const validImage = req.file.mimetype === 'image/jpeg' ||
    req.file.mimetype === 'image/png' ||
    req.file.mimetype === 'image/webp'

  if (!validImage) {
    return res.status(400).render('listings/new.ejs', {
      formData: req.body,
      errorMessage: 'Choose a JPG, PNG, or WebP image.'
    })
  }

  const imageData = req.file.buffer.toString('base64')
  listingData.image = `data:${req.file.mimetype};base64,${imageData}`
}
```

Start by reading the outside condition: if the user chose a file, we check it and add an image property. If no file was chosen, `req.file` is absent and we save the text fields as usual.

The type check uses the same `if` and `return res.status().render()` pattern as our other form errors.

The last two lines introduce **Base64**: a way to represent file bytes using text. It changes the representation; it does not compress the photo.

A **data URL** joins a short label to that text:

| Part | Meaning |
| --- | --- |
| `data:` | The data is included here |
| `image/png` | The kind of image |
| `;base64,` | The following text uses Base64 |
| `imageData` | The encoded file contents |

The browser can use that entire string as an image's `src`. We do not need to learn how Base64 calculates the text.

<details>
<summary>💡 View the complete create function</summary>


```javascript
const create = async (req, res, next) => {
  try {
    const listingData = {
      streetAddress: req.body.streetAddress,
      city: req.body.city,
      price: req.body.price,
      size: req.body.size,
      owner: req.session.user._id
    }

    if (req.file) {
      const validImage = req.file.mimetype === 'image/jpeg' ||
        req.file.mimetype === 'image/png' ||
        req.file.mimetype === 'image/webp'

      if (!validImage) {
        return res.status(400).render('listings/new.ejs', {
          formData: req.body,
          errorMessage: 'Choose a JPG, PNG, or WebP image.'
        })
      }

      const imageData = req.file.buffer.toString('base64')
      listingData.image = `data:${req.file.mimetype};base64,${imageData}`
    }

    await Listing.create(listingData)
    res.redirect('/listings')
  } catch (error) {
    if (error.name === 'ValidationError') {
      return res.status(400).render('listings/new.ejs', {
        formData: req.body,
        errorMessage: 'Check the address, city, price, and size. Prices and sizes must be zero or more.'
      })
    }

    next(error)
  }
}
```

</details>

> 💡 After any failed submission, choose the file again before resubmitting. Browsers do not let the server prefill a file picker. Our existing error handling still keeps the text fields when it returns the form.

## 6. Use our existing error page for upload failures

A file that is too large is rejected by Multer before the controller runs.

In the final four-parameter error handler in `server.js`, insert these checks **after** the `res.headersSent` check and **before** the existing `CastError` check:

```javascript
if (error.code === 'LIMIT_FILE_SIZE') {
  return res.status(413).render('error.ejs', {
    errorMessage: 'That image is too large. Choose an image no larger than 1 MB.'
  })
}

if (error.name === 'MulterError') {
  return res.status(400).render('error.ejs', {
    errorMessage: 'The upload could not be accepted. Choose one image and try again.'
  })
}
```

413 means the upload is too large. The other branch handles upload errors such as sending more than one file or using an unexpected file-field name.

Both responses reuse our existing error page and alert style. Early upload failures go to that page; the new/edit form's text-preservation logic runs only when the controller handles the request.

## 7. Display the photo

In `views/listings/show.ejs`, add this after the property heading:

```ejs
<% if (listing.image) { %>
        <img src="<%= listing.image %>"
          alt="Property at <%= listing.streetAddress %>" class="card-image">
      <% } %>
```

The condition keeps listings without photos from displaying a broken image.

Append to `public/style.css`:

```css
/* LISTING IMAGES */
.card-image {
  display: block;
  width: 100%;
  height: auto;
  margin-bottom: 1rem;
  border-radius: var(--border-radius);
}
```

We keep the photo's proportions with `height: auto` and reuse our border-radius variable.

### 🎓 You Do: Add photos to the index cards

Add the same conditional image block to each card in `views/listings/index.ejs`. Place it after the address heading.

**Test your work:** Create one listing with a photo and one without. View both on the index and show pages. In Compass or Atlas, inspect the listing's `image` field. Its value should start with something like `data:image/png;base64,`. No image file should have been written to a public folder.

## 8. Replace a photo from the edit form

In `views/listings/edit.ejs`, update the opening form tag:

```ejs
<form
  action="/listings/<%= listingId %>?_method=PUT"
  method="POST"
  enctype="multipart/form-data"
  class="loading-form"
>
```

Keep `?_method=PUT` in the URL. The existing method-override middleware can read it before Multer parses the form.

Before the submit button, add:

```html
<label for="image">Replace Image (optional)</label>
        <input type="file" id="image" name="image"
          accept="image/jpeg,image/png,image/webp" aria-describedby="image-help">
        <p id="image-help">Choose an image up to 1 MB, or leave this blank to keep the current image.</p>
```

Replace the PUT route in `server.js` with:

```javascript
app.put('/listings/:listingId', isSignedIn, upload.single('image'), listingsCtrl.update)
```

## 🎓 You Do: Save the replacement

In the `update` controller:

1. Keep the missing-listing and ownership checks first.
2. After those checks, handle `req.file` using the same pattern as create.
3. Put the new data URL on `listing.image`, because we already found the document.
4. Keep the four text-field assignments and `await listing.save()`.
5. If no file was chosen, leave `listing.image` unchanged.

Do not accept an image string from `req.body.image`. We build it from the uploaded file ourselves.

<details>
<summary>💡 View the complete update function</summary>


```javascript
const update = async (req, res, next) => {
  try {
    const listing = await Listing.findById(req.params.listingId)

    if (!listing) {
      return res.status(404).render('error.ejs', {
        errorMessage: 'We could not find that listing.'
      })
    }

    if (!listing.owner.equals(req.session.user._id)) {
      return res.status(403).render('error.ejs', {
        errorMessage: 'You can only edit your own listings.'
      })
    }

    if (req.file) {
      const validImage = req.file.mimetype === 'image/jpeg' ||
        req.file.mimetype === 'image/png' ||
        req.file.mimetype === 'image/webp'

      if (!validImage) {
        return res.status(400).render('listings/edit.ejs', {
          listingId: req.params.listingId,
          formData: req.body,
          errorMessage: 'Choose a JPG, PNG, or WebP image.'
        })
      }

      const imageData = req.file.buffer.toString('base64')
      listing.image = `data:${req.file.mimetype};base64,${imageData}`
    }

    listing.streetAddress = req.body.streetAddress
    listing.city = req.body.city
    listing.price = req.body.price
    listing.size = req.body.size

    await listing.save()
    res.redirect(`/listings/${listing._id}`)
  } catch (error) {
    if (error.name === 'ValidationError') {
      return res.status(400).render('listings/edit.ejs', {
        listingId: req.params.listingId,
        formData: req.body,
        errorMessage: 'Check the address, city, price, and size. Prices and sizes must be zero or more.'
      })
    }

    next(error)
  }
}
```

</details>

## Test the complete feature

| Try this | Expected result |
| --- | --- |
| Create with a small JPG, PNG, or WebP | Text and photo are saved |
| Create without a file | Listing saves without a photo |
| Edit only the city | Existing photo remains |
| Choose a new photo while editing | The new photo replaces the old one |
| Submit a file larger than 1 MB | A 413 response and an error alert |
| Override the file picker's filter and choose a text file | A 400 form response and an error alert |
| Submit an invalid price with a photo | No listing is saved; correct the fields and choose the photo again |
| Try updating another user's listing | A 403 response; its text and photo remain unchanged |

Our loading script still listens for the same form submit event. It works with multipart forms too. No new browser JavaScript is needed.

## Keep this version small

This lesson stores one image up to 1 MB per listing. Base64 adds roughly a third to the original byte size. MongoDB's document limit is 16 MiB for the **whole listing**, including its fields and embedded questions.

This is a compact teaching approach for small images. It does not resize images. The MIME check checks the reported type, not the file's contents. Image-heavy applications need a separate discussion about content validation and storage design.

## References

- [Multer: multipart forms, memory storage, and limits](https://expressjs.com/en/resources/middleware/multer/)
- [Node.js: Buffer encodings](https://nodejs.org/api/buffer.html#buffers-and-character-encodings)
- [MDN: data URLs](https://developer.mozilla.org/en-US/docs/Web/URI/Reference/Schemes/data)
- [MDN: file inputs](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/input/file)
- [MongoDB: document size limit](https://www.mongodb.com/docs/manual/core/document/#document-size-limit)
