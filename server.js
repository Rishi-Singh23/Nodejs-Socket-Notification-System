const axios = require("axios")
const express = require("express")
const http = require("http")
const { Server } = require("socket.io")
const logger = require("./middleware/logger")

const app = express()
const server = http.createServer(app)
const io = new Server(server)

app.use(logger)
app.use(express.json())
app.use(express.static("public"))

let notifications = []

io.on("connection", (socket) => {
console.log("User connected:", socket.id)

axios.get("http://localhost:5000/notifications")
.then(res => {
socket.emit("loadNotifications", res.data)
})
.catch(err => {
console.log("Error loading notifications")
})

socket.on("sendNotification", async (data) => {

try{

await axios.post("http://localhost:5000/notifications", data)

io.emit("newNotification", data)

}
catch(err){
console.log("Error saving notification")
}

})
socket.on("disconnect", () => {
console.log("User disconnected")
})
})

server.listen(3000, () => {
    console.log("Server running at: http://localhost:3000");
    console.log("Admin page: http://localhost:3000/admin.html");
    console.log("Dashboard: http://localhost:3000/dashboard.html");
});
