/* eslint-disable prefer-destructuring */
require('dotenv').config();
require('./config/databse');

const express = require('express');

const app = express();

// Middleware
const session = require('express-session');
const MongoStore = require('connect-mongo').MongoStore;
const methodOverride = require('method-override');
const morgan = require('morgan');
const isSignedIn = require('./middleware/isSignedIn');
const addUserToViews = require('./middleware/addUserToViews');

// CONTROLLERS
const authCtrl = require('./controllers/authCtrl');
const applicationsController = require('./controllers/applicationsCtrl.js');

// Set the port from environment variable or default to 3000
const port = process.env.PORT ? process.env.PORT : '3000';
const path = require('path');

// Middleware to parse URL-encoded data from forms
app.use(express.urlencoded({ extended: false }));
// Middleware for using HTTP verbs such as PUT or DELETE
app.use(methodOverride('_method'));

// Middleware to static ---
app.use(express.static(path.join(__dirname, 'public')));

// Morgan for logging HTTP requests
app.use(morgan('dev'));

app.use(
  session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: true,
    store: MongoStore.create({ mongoUrl: process.env.MONGODB_URL }),
  })
);

app.use(addUserToViews);

// PUBLIC ROUTES
app.get('/', (req, res) => {
  if (req.session.user) {
    return res.redirect(`/users/${req.session.user._id}/applications`);
  } else {
    return res.render('index.ejs');
  }
});

app.get('/auth/sign-up', authCtrl.signup);
app.post('/auth/sign-up', authCtrl.register);
app.get('/auth/sign-in', authCtrl.signin);
app.post('/auth/sign-in', authCtrl.login);

// About
app.get('/about', (req, res) => {
  res.render('about.ejs');
});

// Customer middleware
app.use(isSignedIn);

// PRIVATE ROUTES
app.get('/auth/sign-out', authCtrl.signout);

// Applications

// Index
app.get('/users/:id/applications', applicationsController.index);

// New
app.get(
  '/users/:id/applications/new',
  applicationsController.newApplication
);

// Create
app.post(
  '/users/:id/applications',
  applicationsController.create
);

// Edit
app.get(
  '/users/:id/applications/:applicationId/edit',
  applicationsController.edit
);

// Show
app.get(
  '/users/:id/applications/:applicationId',
  applicationsController.show
);

// Update
app.put(
  '/users/:id/applications/:applicationId',
  applicationsController.update
);

// Delete
app.delete(
  '/users/:id/applications/:applicationId',
  applicationsController.deleteApplication
);

app.listen(port, () => {
  console.log(`The express app is ready on port ${port}!`);
});