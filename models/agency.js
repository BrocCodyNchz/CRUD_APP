const mongoose = require(`mongoose`);

const agencySchema = new mongoose.Schema({
    name: String,
});

const Agency = mongoose.model(`Agency`, agencySchema);

module.exports = Agency;