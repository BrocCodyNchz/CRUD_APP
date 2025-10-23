const dotenv = require(`dotenv`);
dotenv.config();
const mongoose = require(`mongoose`);
const methodOverride = require("method-override");
const morgan = require("morgan");
const express = require('express');

const app = express();

mongoose.connect(process.env.MONGODB_URI);
mongoose.connection.on(`connected`, () => {
    console.log(`Connected to MondoDB`)
});


app.use(express.urlencoded({ extended: false }));
app.use(methodOverride("_method"));


const Agency = require(`./models/agency.js`);

app.post(`/agencies`, async (req, res) => {
    await Agency.create(req.body);
    res.redirect(`/agencies`)
});

app.put("/agencies/:agenciesId", async (req, res) => {
  await Agency.findByIdAndUpdate(req.params.agenciesId, req.body);
  res.redirect(`/agencies/${req.params.agenciesId}`);
});

app.get(`/`, async (req, res) => {
  res.render(`index.ejs`);
});

app.get(`/agencies`, async (req, res) => {
    const allAgencies = await Agency.find({});
    res.render(`agencies/index.ejs`, {
        agencies: allAgencies
    })
});

app.get(`/agencies/new`, (req, res) => {
    res.render(`agencies/new.ejs`);
})

app.get(`/agencies/:agenciesId`, async (req, res) => {
    const foundAgencies = await Agency.findById(req.params.agenciesId);
    res.render(`agencies/show.ejs`, { agencies: foundAgencies });
});

app.get(`/agencies/:agenciesId/edit`, async (req, res) => {
    const foundAgencies = await Agency.findById(req.params.agenciesId);
    console.log(foundAgencies);
    res.render(`agencies/edit.ejs`, {
        agencies: foundAgencies
    });
});

app.delete(`/agencies/:agenciesId`, async (req, res) => {
    await Agency.findByIdAndDelete(req.params.agenciesId);
    res.redirect(`/agencies`);
});




app.listen(3000, () => {
  console.log('Listening on port 3000');
});