import sql from "../../sql.js"
import { makeId } from "../../data.js"
import sendEmail from "../../sendEmail.js"

export default async function userCreation(req, res){
    let userName = req.body.name
    let userEmail = req.body.email
    let userPassword = req.body.password
    let status, data = {}

    let c = await sql(`SELECT * FROM users WHERE email='${userEmail}'`)
    
    if(c.rows != 0){status = 409} // O email já está cadastrado
    else{
        let userId = await makeId(5, "a")
        await sql(`INSERT INTO table VALUES('${userId}', '${userName}', '${userEmail}', '${userPassword}')`)
        
        sendEmail(userEmail,
            "Sua conta foi criada",
            "Estamos felizes por termos você conosco",
            `Olá, ${userName.split(" ")[0]}!<br>
            <br>
            Estamos muito felizes por estar conosco!`
        )

        data = {
            id:userId,
            name:userName,
            email:userEmail
        }
        status = 200
    }

    console.log(`>> NOME/client/signup ${status} | ${userEmail.split("@")[0]}`)
    res.status(status).send(data).end()
}