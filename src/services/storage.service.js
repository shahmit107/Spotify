const { ImageKit } = require("@imagekit/nodejs")
require('dotenv').config()

const imageKit = new ImageKit({
    privateKey: process.env.IMAGEKIT_PRIVATE_KEY
})

async function uploadFile(file) {
    try {
        const result = await imageKit.files.upload({
            file,
            fileName: `music_${Date.now()}.mp3`,
            folder: "yt-complete-backend/music"
        })
        return result
    } catch(err) {
        console.log("Image Kit Upload Error: ", err)
    }
}

module.exports = uploadFile 