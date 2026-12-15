const bcrypt = require('bcrypt')

const User = require('../models/user')

let home = (req, res) => {
    res.render('home.ejs')
}

const showSignUpForm = (req, res) => {
    res.render('auth/sign-up.ejs')
}

const signUp = async (req, res) => {
    
    const userInDatabase = await User.findOne({ username: req.body.username })
    
    if (userInDatabase) {
        return res.status(409).render('error.ejs', {
            errorMessage: 'That username is already taken. Please choose another.'
        })
    }
    
    if (req.body.password !== req.body.confirmPassword) {
        return res.status(400).render('error.ejs', {
            errorMessage: 'Password and Confirm Password must match.'
        })
    }
    
    const hashedPassword = bcrypt.hashSync(req.body.password, 10)
    req.body.password = hashedPassword

    const createdUser = await User.create(req.body)
    
    req.session.user = {
        username: createdUser.username,
        _id: createdUser._id
    }

    req.session.save(() => {
        res.redirect('/')
    })
}

const showSignInForm = (req, res) => {
    res.render('auth/sign-in.ejs')
}

const signIn = async (req, res) => {
    const userInDatabase = await User.findOne({ username: req.body.username })

    if(!userInDatabase) {
        return res.status(401).render('error.ejs', {
            errorMessage: 'Login failed. Please check your username and password.'
        })
    }

    const validPassword = bcrypt.compareSync(req.body.password, userInDatabase.password)

    if (!validPassword) {
        return res.status(401).render('error.ejs', {
            errorMessage: 'Login failed. Please check your username and password.'
        })
    }

    req.session.user = {
        username: userInDatabase.username,
        _id: userInDatabase._id
    }

    req.session.save(() => {
        res.redirect('/')
    })
}

const signOut = (req, res) => {
    req.session.destroy(() => {
        res.redirect('/')
    })
}


const showDashboard = (req, res) => {
    res.render('dashboard.ejs')
}

module.exports = {
    home,
    showSignUpForm,
    signUp,
    showSignInForm,
    signIn,
    signOut,
    showDashboard
}
