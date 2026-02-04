const express = require("express");
const passport = require("passport");
const cookieSession = require("cookie-session");
const cors = require("cors");
const app = express();
require("./passport");
require("dotenv").config();


const authRoute = require("./routes/auth");

const PORT = process.env.PORT;

app.use(
    cookieSession({
        maxAge: 24 * 60 * 60 * 1000,
        keys: ["ccloud"],
        name: "session"
    })
);

app.use(cors({
    origin: "http://localhost:3000",
    methods: "GET,POST,PUT,DELETE",
    credentials: true
}));

app.use(passport.initialize());
app.use(passport.session());

app.use("/auth", authRoute);

app.get('/', (req, res) => {
  res.send('Hello world!');
});

app.listen(PORT, () => {
  console.log(`Example app listening at http://localhost:${PORT}`);
});

