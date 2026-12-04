
const express = require("express");
const router = express.Router();

const bookController = require("../controllers/bookController");

router.get("/", bookController.index);

router.get("/search", bookController.search);

router.get("/add", bookController.createForm);

router.post("/add", bookController.add);

router.get("/:id", bookController.detail);

router.get("/:id/edit", bookController.editForm);

router.post("/:id/edit", bookController.update);

router.post("/:id/delete", bookController.remove);

module.exports = router;
