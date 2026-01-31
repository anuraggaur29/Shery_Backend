const express = require("express")
const app = express() // server instance create krna

app.get('/', (req,res) => {
    res.send("Hii Computer jii!!")
})
app.get('/anuragdotcom', (req,res) => {
    res.send("This is anuragdotcom")
})
app.get('/home', (req,res) => {
    res.send("This is Home of anuragdotcom")
})
app.listen(3000) // server start krna
