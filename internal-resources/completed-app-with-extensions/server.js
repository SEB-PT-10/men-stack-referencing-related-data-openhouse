// --------------- IMPORTS ------------------- //
const dotenv = require("dotenv")
dotenv.config()
const express = require("express")
const app = express()

const mongoose = require("mongoose")
const methodOverride = require("method-override")
const morgan = require("morgan")
const session = require('express-session')
const { MongoStore } = require('connect-mongo')

const isSignedIn = require('./middleware/is-signed-in')
const passUserToView = require('./middleware/pass-user-to-view')
const authCtrl = require('./controllers/auth')
const listingsCtrl = require('./controllers/listings')
const questionsCtrl = require('./controllers/questions')
const usersCtrl = require('./controllers/users')


// ---------- MONGODB CONNECTION ------------- //
mongoose.connect(process.env.MONGODB_URI)

mongoose.connection.on("connected", () => {
    console.log(`Connected to MongoDB ${mongoose.connection.name} 🥭`)
})

// -------------- MIDDLEWARE ----------------- //
app.use(express.urlencoded({ extended: false }))
app.use(methodOverride("_method"))
app.use(express.static('public'))
app.use(morgan('dev'))
app.use(session({
  secret: process.env.SESSION_SECRET,
  resave: false,
  saveUninitialized: false,
  cookie: {
    maxAge: 1000 * 60 * 60 * 24 * 7
  },
  store: MongoStore.create({
    mongoUrl: process.env.MONGODB_URI
  })
}))
app.use(passUserToView)

// ---------------- ROUTES ------------------- //
app.get('/', authCtrl.home)
app.get('/auth/signup', authCtrl.showSignUpForm)
app.post('/auth/signup', authCtrl.signUp)
app.get('/auth/signin', authCtrl.showSignInForm)
app.post('/auth/signin', authCtrl.signIn)
app.delete('/auth/signout', authCtrl.signOut)
app.get('/dashboard', isSignedIn, authCtrl.showDashboard)

app.get('/listings', isSignedIn, listingsCtrl.index)
app.get('/listings/new', isSignedIn, listingsCtrl.showNewForm)
app.post('/listings', isSignedIn, listingsCtrl.create)
app.get('/listings/:listingId', isSignedIn, listingsCtrl.show)
app.delete('/listings/:listingId', isSignedIn, listingsCtrl.deleteListing)
app.get('/listings/:listingId/edit', isSignedIn, listingsCtrl.edit)
app.put('/listings/:listingId', isSignedIn, listingsCtrl.update)
app.post('/listings/:listingId/favorites', isSignedIn, listingsCtrl.favorite)
app.delete('/listings/:listingId/favorites', isSignedIn, listingsCtrl.unfavorite)

app.post('/listings/:listingId/questions', isSignedIn, questionsCtrl.create)
app.get('/users/profile', isSignedIn, usersCtrl.profile)

app.use((req, res) => {
  res.status(404).render('error.ejs', {
    errorMessage: 'We could not find that page.'
  })
})

app.use((error, req, res, next) => {
  console.error(error)

  if (!res.locals.user) {
    res.locals.user = null
  }

  if (res.headersSent) {
    return next(error)
  }

  if (error.name === 'CastError' && error.path === '_id') {
    return res.status(404).render('error.ejs', {
      errorMessage: 'We could not find that listing.'
    })
  }

  if (error.name === 'ValidationError') {
    return res.status(400).render('error.ejs', {
      errorMessage: 'Please check the information you entered.'
    })
  }

  res.status(500).render('error.ejs', {
    errorMessage: 'We could not complete your request. Please try again later.'
  })
})

// ------------ SERVER LISTENING ------------- //
// Set the port from environment variable or default to 3000
const port = process.env.PORT ? process.env.PORT : "3000"

app.listen(port, () => {
  console.log(`The express app is ready on port ${port}!`)
})
