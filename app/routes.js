//
// For guidance on how to create routes see:
// https://prototype-kit.service.gov.uk/docs/create-routes
//

const govukPrototypeKit = require('govuk-prototype-kit')
const router = govukPrototypeKit.requests.setupRouter()

// Add your routes here

// ----------------------------------------------------------------
// Make the switch to an EV – branching routes
// ----------------------------------------------------------------

// Have you had a grant for a home chargepoint before?
router.post('/make-the-switch/previous-grant', function (req, res) {
  const previousGrant = req.session.data['previous-grant']
  if (previousGrant === 'yes') {
    res.redirect('/make-the-switch/cannot-apply')
  } else {
    res.redirect('/make-the-switch/own-home')
  }
})

// Will the chargepoint be at your own home?
router.post('/make-the-switch/own-home', function (req, res) {
  const ownHome = req.session.data['own-home']
  if (ownHome === 'yes') {
    res.redirect('/make-the-switch/own-or-rent')
  } else {
    res.redirect('/make-the-switch/cannot-apply')
  }
})

// Do you own or rent your home?
router.post('/make-the-switch/own-or-rent', function (req, res) {
  const ownOrRent = req.session.data['own-or-rent']
  if (ownOrRent === 'own') {
    res.redirect('/make-the-switch/is-flat')
  } else {
    res.redirect('/make-the-switch/address')
  }
})

// Is your home a flat?
router.post('/make-the-switch/is-flat', function (req, res) {
  const isFlat = req.session.data['is-flat']
  if (isFlat === 'yes') {
    res.redirect('/make-the-switch/cannot-apply')
  } else {
    res.redirect('/make-the-switch/address')
  }
})

// Do you know the vehicle's registration number?
router.post('/make-the-switch/know-reg-number', function (req, res) {
  const knowRegNumber = req.session.data['know-reg-number']
  if (knowRegNumber === 'yes') {
    res.redirect('/make-the-switch/enter-reg-number')
  } else {
    res.redirect('/make-the-switch/enter-manufacturer')
  }
})
