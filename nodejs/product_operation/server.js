const express = require("express")
const mongoose = require("mongoose")

const server = express();

server.get("/",(req, res) => {
    res.send("Hello");
});

server.post("/",(req, res) => {
    res.send("Hello ");
});

server.listen("/",3000, () => {
    console.log("server start port 3000");
})