const Listing = require("../models/listing")

const index = (req,res) => {
    res.render("listings/index.ejs")
}

const showNewForm = (req,res) => {
    res.render("listings/new.ejs")
}

const create = (req,res) => {
    
}

module.exports = {
    index, 
    showNewForm
}