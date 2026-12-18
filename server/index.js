import express from 'express'
import rateLimit from 'express-rate-limit'
import cors from 'cors'

import adminLogin from "./pages/admin/login.js"
import adminSqlQuery from "./pages/admin/sqlQuery.js"
import clientSignUp from "./pages/client/signup.js"
import clientLogin from "./pages/client/login.js"
import clientForgotPassword from "./pages/client/forgotPassword.js"

const app = express()
app.use(express.json())
app.use(cors(
    {
        origin:[
            "https://www.example.com.br"
        ],
        optionsSuccessStatus:200
    }
))

// Admin Page
app.post("/ph/admin/login", adminLogin)
app.post("/ph/admin/sqlQuery", adminSqlQuery)
// Client Page
app.post("/ph/client/signup", clientSignUp)
app.post("/ph/client/login", clientLogin)
app.post("/ph/client/forgotPassword", clientForgotPassword)

app.listen(5001, () => console.log("\nRunning on port 5001"));