const Listing = require('../models/listing')

const profile = async (req, res, next) => {
  try {
    const myListings = await Listing.find({
      owner: req.session.user._id
    })

    const myFavoriteListings = await Listing.find({
      favoritedByUsers: req.session.user._id
    })

    res.render('users/profile.ejs', {
      myListings: myListings,
      myFavoriteListings: myFavoriteListings
    })
  } catch (error) {
    next(error)
  }
}

module.exports = {
  profile: profile
}
