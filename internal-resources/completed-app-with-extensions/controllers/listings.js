const Listing = require('../models/listing')

const index = async (req, res, next) => {
  try {
    const listings = await Listing.find().populate('owner')
    res.render('listings/index.ejs', { listings: listings })
  } catch (error) {
    next(error)
  }
}

const showNewForm = (req, res) => {
  res.render('listings/new.ejs', {
    formData: {
      streetAddress: '',
      city: '',
      price: '',
      size: ''
    },
    errorMessage: ''
  })
}

const create = async (req, res, next) => {
  try {
    const listingData = {
      streetAddress: req.body.streetAddress,
      city: req.body.city,
      price: req.body.price,
      size: req.body.size,
      owner: req.session.user._id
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

const show = async (req, res, next) => {
  try {
    const listing = await Listing.findById(req.params.listingId)
      .populate('owner')
      .populate('questions.author')

    if (!listing) {
      return res.status(404).render('error.ejs', {
        errorMessage: 'We could not find that listing.'
      })
    }

    let isOwner = false
    if (listing.owner) {
      isOwner = listing.owner._id.equals(req.session.user._id)
    }

    let userHasFavorited = false
    listing.favoritedByUsers.forEach((userId) => {
      if (userId.equals(req.session.user._id)) {
        userHasFavorited = true
      }
    })

    res.render('listings/show.ejs', {
      listing: listing,
      isOwner: isOwner,
      userHasFavorited: userHasFavorited
    })
  } catch (error) {
    next(error)
  }
}

const deleteListing = async (req, res, next) => {
  try {
    const listing = await Listing.findById(req.params.listingId)

    if (!listing) {
      return res.status(404).render('error.ejs', {
        errorMessage: 'We could not find that listing.'
      })
    }

    if (!listing.owner.equals(req.session.user._id)) {
      return res.status(403).render('error.ejs', {
        errorMessage: 'You can only delete your own listings.'
      })
    }

    await listing.deleteOne()
    res.redirect('/listings')
  } catch (error) {
    next(error)
  }
}

const edit = async (req, res, next) => {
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

    res.render('listings/edit.ejs', {
      listingId: listing._id,
      formData: listing,
      errorMessage: ''
    })
  } catch (error) {
    next(error)
  }
}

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

const favorite = async (req, res, next) => {
  try {
    const listing = await Listing.findByIdAndUpdate(req.params.listingId, {
      $addToSet: { favoritedByUsers: req.session.user._id }
    })

    if (!listing) {
      return res.status(404).render('error.ejs', {
        errorMessage: 'We could not find that listing.'
      })
    }

    res.redirect(`/listings/${listing._id}`)
  } catch (error) {
    next(error)
  }
}

const unfavorite = async (req, res, next) => {
  try {
    const listing = await Listing.findByIdAndUpdate(req.params.listingId, {
      $pull: { favoritedByUsers: req.session.user._id }
    })

    if (!listing) {
      return res.status(404).render('error.ejs', {
        errorMessage: 'We could not find that listing.'
      })
    }

    res.redirect(`/listings/${listing._id}`)
  } catch (error) {
    next(error)
  }
}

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
