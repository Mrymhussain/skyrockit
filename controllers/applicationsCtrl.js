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

const show = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);

    const application = user.applications.id(req.params.applicationId);

    res.render('applications/show.ejs', {
      application,
    });
  } catch (error) {
    console.log(error);
    res.redirect('/');
  }
};

const edit = async (req, res) => {
  try {
    const currentUser = await User.findById(req.session.user._id);

    const application = currentUser.applications.id(
      req.params.applicationId
    );

    res.render('applications/edit.ejs', {
      application,
    });
  } catch (error) {
    console.log(error);
    res.redirect('/');
  }
};

const update = async (req, res) => {
  try {
    const currentUser = await User.findById(req.session.user._id);

    const application = currentUser.applications.id(
      req.params.applicationId
    );

    application.set(req.body);

    await currentUser.save();

    res.redirect(
      `/users/${currentUser._id}/applications/${req.params.applicationId}`
    );
  } catch (error) {
    console.log(error);
    res.redirect('/');
  }
};

const deleteApplication = async (req, res) => {
  try {
    const currentUser = await User.findById(req.session.user._id);

    currentUser.applications
      .id(req.params.applicationId)
      .deleteOne();

    await currentUser.save();

    res.redirect(`/users/${currentUser._id}/applications`);
  } catch (error) {
    console.log(error);
    res.redirect('/');
  }
};

module.exports = {
  index,
  newApplication,
  create,
  show,
  edit,
  update,
  deleteApplication,
};