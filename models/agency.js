const mongoose = require(`mongoose`);

const agencySchema = new mongoose.Schema({
    name: String,
    yearFounded: Number,
    president: String,
});

const Agency = mongoose.model(`Agency`, agencySchema);

module.exports = Agency;