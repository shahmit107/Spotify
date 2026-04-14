const express = require("express")
const userModel = require("../models/user.model")
const bcrypt = require("bcrypt")
const jwt = require("jsonwebtoken")

async function registerUser(req, res) {
    const { userName, email, password, role="user" } = req.body;
    const isUserAlreadyExists = await userModel.findOne({
        $or: [
            {userName: userName}, 
            {email: email}
        ]
    })

    if(isUserAlreadyExists) {
        return res.status(409).json({ message: "USER ALREADY EXISTS" })
    } 

    const hash = await bcrypt.hash(password, 10)

    const user = await userModel.create({
        userName,
        email,
        password: hash,
        role
    })

    const token = jwt.sign({
        id: user._id,
        role: user.role
    }, process.env.JWT_SECRET)

    res.cookie("token", token)

    return res.status(201).json({
        message: "USER CREATED",
        user: user
    })
}

async function loginUser(req, res) {
    const { userName, email, password } = req.body;

    const user = await userModel.findOne({
        $or:[
            {userName},
            {email}
        ]
    })

    if(!user) {
        return res.status(401).json({
            message: "NO SUCH USER EXISTS"
        })
    }

    const isPasswordValid = await bcrypt.compare(password, user.password)

    if(!isPasswordValid) {
        return res.status(401).json({
            message: "INVALID CREDENTIALS"
        })
    }

    const token = jwt.sign({
        id: user._id,
        role: user.role
    }, process.env.JWT_SECRET)

    res.cookie("token", token)

    res.status(200).json({
        message: "USER LOGGED IN SUCCESSFULLY",
        user: user
    })
}

async function logOutUser(req, res) {
    res.clearCookie("token")
    res.status(200).json({ message: "USER LOGGED OUT"})
}

module.exports = { registerUser, loginUser, logOutUser }; 