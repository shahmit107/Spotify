const express = require("express");
const router = express.Router()
const musicController = require("../controller/music.controller")
const multer = require('multer')
const authMiddleware = require("../middlewares/auth.middleware")

const upload = multer({
    storage: multer.memoryStorage()
})

router.post("/upload", authMiddleware.authArtist, upload.single("music"), musicController.createMusic)

router.post("/album", authMiddleware.authArtist, musicController.createAlbum)

router.get("/", authMiddleware.authUser, musicController.getAllMusics)

router.get("/albums", authMiddleware.authUser, musicController.getAllAlbums) // gives only the details doesn't load the music.
 
router.get("/albums/:albumId", authMiddleware.authUser, musicController.getAlbumsById)
module.exports = router;