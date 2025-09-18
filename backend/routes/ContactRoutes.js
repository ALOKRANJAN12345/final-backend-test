
const express = require("express");
const router = express.Router();
const { createContact } = require("../Controllers/controllers");


router.post("/", createContact);

module.exports = router;


