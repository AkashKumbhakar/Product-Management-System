const express = require('express');
const DatabaseConnection = require('./app/config/dbcon');
const flash = require("connect-flash");
const session = require("express-session");
const ejs = require('ejs');
const path = require('path');

const app = express();
DatabaseConnection();
app.set('view engine','ejs');
app.set("views", path.join(__dirname, "views"));
app.use(express.static("public"));
app.use(express.json());
app.use(express.urlencoded({extended: true}));

app.use(session({
  secret: "secret",
  resave: false,
  saveUninitialized: true,
}));
app.use(flash());

app.use((req, res, next) => {
  res.locals.success = req.flash("success");
  res.locals.error = req.flash("error");
  next();
});
const apiRoute = require('./app/routes/apiRoute');
app.use('/api',apiRoute)

const ejsRoute = require('./app/routes/ejsRoute');
app.use('/',ejsRoute)

const port = 3004;

app.listen(port,()=>{
    console.log("Server is running on port ",port);
    
})