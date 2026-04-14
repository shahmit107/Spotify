const jwt = require("jsonwebtoken")

async function authArtist(req, res, next) {
    const token = req.cookies.token;
    if (!token) {
        return res.status(401).json({
            message: "UNAUTHORIZED"
        })
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET)
        if (decoded.role !== "artist") {
            return res.status(403).json({
                message: "YOU DON'T HAVE ACCESS TO CREATE AN MUSIC"
            })
        }
        req.user = decoded
        next();
    } catch (err) {
        res.status(401).json({
            message: "UNAUTHORIZED",
            err
        })
    }
}

async function authUser(req, res, next) {
    const token = req.cookies.token;

    if (!token) {
        res.status(401).json({ message: "UNAUTHORIZED" })
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET)

        if (decoded.role !== "user" && decoded.role !== "artist") {
            return res.status(403).json({ message: "YOU DON'T HAVE ACCESS" })
        }

        req.user = decoded
        next() 
    } catch (err) {
        res.status(401).json({
            message: "UNAUTHORIZED",
            err
        })
    }
}
module.exports = { authArtist, authUser }