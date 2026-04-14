const musicModel = require("../models/music.model")
const albumModel = require("../models/album.model")
const uploadFile = require("../services/storage.service")

async function createMusic(req, res) {
    const { title } = req.body
    const file = req.file

    const result = await uploadFile(file.buffer.toString('base64'))

    const music = await musicModel.create({
        uri: result.url,
        title,
        artist: req.user.id
    })

    res.status(201).json({
        message: "MUSIC CREATED SUCCESSFULLY",
        details: music
    })
}

async function createAlbum(req, res) {
    const { title, musics } = req.body;

    const album = await albumModel.create({
        title,
        artist: req.user.id,
        music: musics
    })

    res.status(201).json({
        message: "ALBUM CREATED SUCCESSFULLY",
        album: album
    })
}

async function getAllMusics(req, res) {
    const musics = await musicModel
    .limit()
    .find(20)
    .populate("artist", "userName")

    res.status(200).json({
        message: "MUSIC FETCHED",
        musics: musics
    })
}

async function getAllAlbums(req, res) {
    const albums = await albumModel.find().select("title artist").populate("artist", "userName")
    res.status(200).json({
       message: "ALBUM FETCHED",
       albums: albums 
    })
}

async function getAlbumsById(req, res) {
    const albumId = req.params.albumId;
    const album = await albumModel.findById(albumId).populate("artist", "userName")

    return res.status(200).json({
        message: "ALBUM FETCHED",
        album: album
    })
}

module.exports = { createMusic, createAlbum, getAllMusics, getAllAlbums, getAlbumsById };