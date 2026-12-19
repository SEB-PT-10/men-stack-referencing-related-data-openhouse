<h1>
  <span class="headline">Open House</span>
  <span class="subhead">Embedding and referencing</span>
</h1>

[Open House](../README.md)

**Learning objective:** By the end of this lesson, students will be able to explain when to embed a small group of records and when to store references.

Sara opens the Saar villa. She wants to ask whether covered parking is included. Everyone who views the home should be able to read the question. We need the text and the name of the person who asked it.

## Two possible designs

Imagine opening the listing in Compass. The IDs below are short labels for this example.

**A. Reference a question stored separately.** A questions collection could contain a document like this.

```json
{
  "_id": "Q1",
  "listing": "L1",
  "text": "Is covered parking included?",
  "author": "U2"
}
```

We would look up questions for L1 when we need them. This is useful if a support team needs a queue of questions across many properties.

**B. Embed the question inside the listing.** Here is a shortened listing with an array of small documents.

```json
{
  "_id": "L1",
  "city": "Saar",
  "owner": "U1",
  "favoritedByUsers": ["U2", "U3"],
  "questions": [
    {
      "text": "Is covered parking included?",
      "author": "U2"
    }
  ]
}
```

The question text now lives with the listing. The author still points to a separate User.

## Which design fits our app?

MongoDB's document model favors **embedding** when small pieces of data belong together and we usually read them together. For our practice app, we expect a short conversation for each listing. Loading the listing also brings back its question text. Looking up author names still needs the User references.

| Consideration | Embed the data | Store references |
| --- | --- | --- |
| Where we read it | Usually with its parent | On its own or on many screens |
| Who uses it | One parent | Several documents share the same record |
| How much there is | A small, predictable amount | A list that could grow very large |
| What happens on deletion | It can disappear with the parent | It needs a separate lifetime or review |
| Open House example | Question text inside a listing | Account shared across several listings |

A **one-to-many** relationship describes the count. It does not decide where to store the records. A user can own many listings and we reference the user. A listing can contain many questions and we embed those questions.

If you know SQL, a common approach would be a separate `questions` table with `listing_id` and `author_id`. In our MongoDB version, the question's position inside the listing tells us which home it belongs to.

## Update the ERD

![A listing contains zero or more questions. Each question has one author. A user may ask many questions.](../assets/erd-3.svg)

*AI-assisted diagram. A listing contains zero or more questions. Each question has one author. A user may ask many questions.*

Read the blue box as part of Listing. The blue line points back to the User who asked. This is a **mixed design**. We embed the question and reference its author.

> 💡 Our classroom app limits the length of one question. It does not cap the number of questions or favorites. If a listing could get thousands of either, use a separate collection and load a page of results at a time. [MongoDB explains the cost of growing arrays](https://www.mongodb.com/docs/manual/data-modeling/design-antipatterns/unbounded-arrays/).

## 🎓 You Do

Sketch where you would save the following data. For each choice, explain who needs it and how often it changes.

1. Three room measurements for one flat.
2. An estate agent's phone number shared across 30 properties.
3. A history of every viewing appointment that the office must keep after a listing is removed.

<details>
<summary><strong>💡 Compare the design choices</strong></summary>

1. **Embed the measurements.** They are short and belong to one property.
2. **Reference the agent.** One phone number can change without editing 30 listings.
3. **Use separate appointment records.** Keep the history independently. Store the listing ID and any details the office must retain, since a deleted record cannot be looked up later.

</details>

---

← [My listings and favorites](../dashboard/README.md)   ·   [All lessons](../README.md)   ·   [Questions inside a listing](../questions/README.md) →
