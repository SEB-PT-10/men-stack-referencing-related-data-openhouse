const Listing = require('../models/listing')

const create = async (req, res, next) => {
  try {
    const listing = await Listing.findById(req.params.listingId)

    if (!listing) {
      return res.status(404).render('error.ejs', {
        errorMessage: 'We could not find that listing.'
      })
    }

    const questionData = {
      text: req.body.text,
      author: req.session.user._id
    }

    listing.questions.push(questionData)
    await listing.save()
    res.redirect(`/listings/${listing._id}`)
  } catch (error) {
    next(error)
  }
}

module.exports = {
  create: create
}
