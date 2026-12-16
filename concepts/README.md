<h1>
  <span class="headline">Open House</span>
  <span class="subhead">Concepts</span>
</h1>

**Learning objective:** By the end of this lesson, students will be able to explain ownership and plan relationships between users and listings.

Imagine Fatima lists an apartment in Manama. Sara can view it and save it as a favourite. Only Fatima should be able to edit or delete it.

## What we will build

- Signed-in users can browse listings and view their details.
- Signed-in users can create listings.
- Owners can edit and delete their own listings.
- Users can favourite and unfavourite listings.
- Forms show a loading message while submitting.
- Errors produce a helpful page or an alert beside a form.

Questions, currency formatting, and a profile page are optional extensions at the end.

## Plan the data

| Model | Fields |
| --- | --- |
| User — already built | `username`, `password` |
| Listing | `streetAddress`, `city`, `price`, `size`, `image`, `owner` |
| Listing — added later | `favoritedByUsers` |

<!-- might need to add reference to AI helper and questions? -->

Use BHD for prices and square metres for size throughout this version of the app.

| Relationship | Meaning | Where we store it |
| --- | --- | --- |
| One user → many listings | One user can own several listings | Each listing stores its owner's ID |
| Many users ↔ many listings | Each user can favourite many listings | Each listing stores an array of user IDs |

A **reference** stores another document's ID. The username stays in the User document; we do not copy it into every listing.

**Authentication** asks, “Who is signed in?” **Authorization** asks, “May this user perform this action?” Signing in does not give someone permission to edit another person's listing.

<!-- this needs to be a bit more guided by me -->

## 🎓 You Do: Plan before coding

Draw User and Listing in your ERD. Add the ownership relationship. Write two user stories: one for an owner and one for someone viewing a property. Add the favourites relationship when we reach that feature.
