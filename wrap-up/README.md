<h1>
  <span class="headline">Open House</span>
  <span class="subhead">Wrap Up</span>
</h1>

**Learning objective:** By the end of this lesson, students will be able to trace a listing request and check the completed core application.

## Check the completed app

| Check | Expected result |
| --- | --- |
| Sign up, sign in, sign out | Existing auth still works |
| Open a listing URL while signed out | Redirect to Sign In |
| Create a listing | Its owner is the signed-in user |
| View the index | Cards show property details and owner names |
| Open a missing listing | A 404 error page |
| Submit invalid listing data | A 400 form response with values preserved |
| Edit or delete as another user | A 403 response and unchanged data |
| Favourite twice | One reference for that user |
| Unfavourite | Only that user's reference is removed |
| Submit a valid new/edit form | Disabled button and loading message until navigation |
| Return to a form with Back | Enabled button and hidden loading message |
| Use a small screen | Cards appear in one column |

## The patterns we will reuse

1. Find a document.
2. Check whether it exists.
3. Check permission when the action changes someone’s resource.
4. Read or change the permitted fields.
5. Render a view or redirect after success.
6. Handle invalid data or pass an unexpected error to the shared handler.

## 🎓 You Do: Explain one request

With a partner, trace an Edit Listing submission from the form to the route, controller, model, and response. Include what happens if validation fails.

## Class reference

| Class | Purpose |
| --- | --- |
| `container` | Main page width and spacing |
| `container-small` | Narrow form pages |
| `navbar`, `row` | Navigation and grouped controls |
| `card` | A bordered content panel |
| `grid-3` | Responsive listing cards |
| `btn` | A link styled as a button |
| `btn-danger` | A delete button |
| `alert` | An error message |
| `loading-form` | A form connected to the loading script |
| `loading-message`, `spinner` | Loading feedback |

A combined stylesheet is available in [the reference files](../references/style.css). It is a check at the end, not another block to add to the stylesheet.
