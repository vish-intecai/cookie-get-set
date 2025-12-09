const express = require("express")
const cors = require("cors")
const cookieParser = require("cookie-parser")

const app = express()

app.use(express.json())
app.use(express.urlencoded({ extended: true }))

app.use(
  cors({
    origin: "http://localhost:3000",
    credentials: true
  })
)

app.use(cookieParser())

app.post("/set-cookie", (req, res) => {
try {
    console.log("Setting cookie")
    return res
    .writeHead(200, {
      "Set-Cookie": "sampleCookie=xcovmkcv-cvzxcds-dfdsfds-dsfdsfdsfdsfds; HttpOnly",
      "Access-Control-Allow-Credentials": "true"
    })
    .send();
} catch (error) {
    console.error(error)
    return res.status(500).send("Error setting cookie")
}
})

app.get("/get-cookie", (req, res) => {
  const sampleCookie = req.cookies.sampleCookie
    console.log(sampleCookie)
  if (sampleCookie) {
    return res.status(200).send(`Value of sampleCookie: ${sampleCookie}`)
  } else {
    return res.status(404).send("sampleCookie not found")
  }
})

app.listen(4000, () => {
  console.log("Server running on port 4000")
})