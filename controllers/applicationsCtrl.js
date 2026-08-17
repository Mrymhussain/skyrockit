const User = require('../models/user.js');

const index = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);

    res.render('applications/index.ejs', {
      applications: user.applications,
    });
  } catch (error) {
    console.log(error);
    res.redirect('/');
  }
};

const newApplication = async (req, res) => {
  try {
    res.render('applications/new.ejs');
  } catch (error) {
    console.log(error);
    res.redirect('/');
  }
};

const create = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);

    user.applications.push(req.body);

    await user.save();

    res.redirect(`/users/${req.params.id}/applications`);
  } catch (error) {
    console.log(error);
    res.redirect('/');
  }
};

module.exports = {
  index,
  newApplication,
  create,
};