# Teaching Open House

## Before class

- Students can clone the bundled Git snapshot directly from the extracted lesson folder or use your current class URL. The included `starter/men-auth-template` copy matches the supplied template, including its lockfile. The old lesson and the starter's package metadata refer to different cohorts.
- For the cleanest demo, use Node 24, a running local MongoDB service and two browser windows. Use a private window for a second independent session. Two regular tabs in the same browser share a session.
- Open `read.html` in a browser for a local copy with working dropdowns. The numbered Markdown pages are the editable source. If you change them, the static reader will still show this edition.
- The original `internal-resources/data/config.json` is preserved byte for byte. Its old navigation entries belong to the earlier module. Use the new [module index](../README.md) or the included reader for this edition.
- The independent exercise temporarily allows anyone to change listings. Keep it on localhost and use made-up data. In Part 7 everyone practices adding the existing sign-in guard. After that, a signed-in user still has access to other users' edits until the owner filters are added.

## Suggested teaching sequence

| Pause | Demo or prompt |
| --- | --- |
| Navbar | Compare the relative include in Home and Sign In. Change one color variable and trace it to the gradient. |
| Feedback | Submit mismatched passwords. To preview the spinner, remove the hidden attribute in DevTools. Reload to reset it. |
| Independent exercise | Point students to the checklist. A blank Index before Create is a success. Ask for the request method, URL and expected result before opening each solution. |
| After Part 7 | Show the same Edit URL to two signed-in members. Use the missing owner as the reason for an ERD. |
| Ownership | Switch to `open_house_owners` and register fresh accounts. This preserves the ownerless documents in `open_house_practice`. Do not assign every existing listing to the current visitor. |
| Favorites | Show two IDs in one array. Save the same home again and check that the count stays the same. |
| Questions | Expand one array in Compass. Contrast the embedded text with its author ID. Point out that a deleted listing takes its questions with it. |
| Currency | Compare a formatted price with the value in Edit. |

## Checks with two accounts

1. Sign up as Fatima, add two homes and copy the first Edit URL.
2. In a private window sign up as Sara. Confirm Show is public, Edit returns a 404 alert for Sara, and Dashboard only lists her own data.
3. In Fatima's window open Edit. In another tab of the same window switch to Sara. Submit the old form. The server should refuse the change. Repeat with a disposable listing and a stale Delete form.
4. Save a home with each account. Remove it with one. Only that account's ID should disappear.
5. Post a question as Sara. Confirm Fatima can see the text and correct author. After sign-out the text remains readable.
6. Test a blank image, an empty Dashboard and a narrow browser width.

The student app uses remote URLs for optional listing photos. The screenshot examples use the Pexels sources credited on the [sample data page](../sample-properties/README.md). A blank input is fine if the school network blocks external images. The Google font has a system fallback.

The small class dataset makes listing-level arrays easy to inspect. For production, revisit array growth, input validation, session settings and authentication before deployment. The supplied starter and reference app are intended for local teaching.
