const express = require('express')
const router = express.Router()

// @desc    Dashboard
// @route   GET /dashboard
router.get('/dashboard', async (req, res) => {
  try {
    var logged_in = req.isAuthenticated()
    var hours = req.user.hours
    var goal = 10 ** Math.ceil(Math.log10(hours))
    var dashboard_data = {
      logged_in: logged_in,
      name: req.user.displayName,
      email: req.user.email,
      img: req.user.image,
      hours: hours,
      percent: hours/goal*100,
      goal: goal
    }
    dashboard_data
    res.json(dashboard_data)
  } catch (err) {
    console.error(err)
    res.status(500).send(err);
  }
})

module.exports = router
