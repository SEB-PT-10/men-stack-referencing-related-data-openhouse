<h1>
  <span class="headline">Open House</span>
  <span class="subhead">Add a Loading State</span>
</h1>

**Learning objective:** By the end of this lesson, students will be able to show a spinner while an ordinary HTML form submits.

A save may take a moment. We will disable the submit button and display “Saving listing…” while the browser waits for the next page.

This uses the DOM and events from Unit 1. The form will still submit normally.

## 1. Mark the form

In `views/listings/new.ejs`, add a class to the opening form tag:

```html
<form action="/listings" method="POST" class="loading-form">
```

Immediately after the submit button, inside the form, add:

```html
<p class="loading-message" role="status" hidden>
  <span class="spinner" aria-hidden="true"></span>
  Saving listing…
</p>
```

`hidden` hides the message initially. The spinner is decoration; the text tells users what is happening.

## 2. Add a small spinner

Append to `public/style.css`:

```css
/* FORM LOADING STATE */
.loading-message {
  margin: 1rem 0 0;
}

.spinner {
  display: inline-block;
  width: 1rem;
  height: 1rem;
  margin-right: 0.5rem;
  vertical-align: middle;
  border: 3px solid var(--border-color);
  border-top-color: var(--primary);
  border-radius: 50%;
  animation: spin 1s linear infinite;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

button:disabled {
  opacity: 0.6;
  cursor: wait;
}

@media (prefers-reduced-motion: reduce) {
  .spinner {
    animation: none;
  }
}
```

The spinner is a circle with one coloured border edge. `@keyframes` rotates it once, and `infinite` repeats the rotation. Users who request reduced motion will see the text and a still icon.

## 3. Listen for form submission

Run:

```bash
mkdir -p public/js
touch public/js/form-loading.js
```

Add to `public/js/form-loading.js`:

```javascript
const formElements = document.querySelectorAll('.loading-form')

formElements.forEach((formElement) => {
  const buttonElement = formElement.querySelector('button[type="submit"]')
  const messageElement = formElement.querySelector('.loading-message')

  formElement.addEventListener('submit', () => {
    buttonElement.disabled = true
    messageElement.hidden = false
  })

  window.addEventListener('pageshow', () => {
    buttonElement.disabled = false
    messageElement.hidden = true
  })
})
```

Add this inside the shared `<head>`, below the stylesheet link:

```html
<script src="/js/form-loading.js" defer></script>
```

`defer` waits until the HTML has been parsed before running the script.

We listen for **submit**, rather than a button click, so keyboard submission also works. Browser validation happens first: an invalid form does not trigger this submit event.

We do not call `event.preventDefault()`. The browser still sends the POST request, receives the response, and navigates. Each returned page starts with the loading message hidden. `pageshow` also resets the controls if the browser restores the page when we press Back.

> 💡 Every form marked `loading-form` must contain one `button[type="submit"]` and one `.loading-message`. Add the class only after adding both elements.

## 🎓 You Do: Test the loading state

1. Submit an empty form. Confirm that browser validation appears and the spinner stays hidden.
2. In browser DevTools, open Network and select a slower connection. Submit valid data. Confirm that the button disables and the message appears.
3. Restore normal network speed.
4. Submit an address containing only spaces. Confirm that the returned form shows an alert and has an enabled button.
5. After a successful save, press Back. Confirm that you can submit again.

A local save may finish too quickly to notice the spinner. We do not add a fake delay to the controller. The spinner provides feedback; it does not replace server-side checks against duplicate actions.
