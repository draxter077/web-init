import { makePassword } from "../../data.js"
import sql from "../../sql.js"
import sendEmail from "../../sendEmail.js"

export default async function forgotPassword(req, res){
    const email = req.body.email
    let r = await sql(`SELECT 1 FROM table WHERE email='${email}'`);
    let status = 400

    if(r.rows != 0){
        let newPass = await makePassword()
        await sql(`UPDATE table SET password='${newPass}' WHERE email='${email}'`)
        
        await sendEmail(email,
            "Sua senha de acesso temporária",
            "Você esqueceu sua senha",
            `Sua senha de acesso temporária: ${newPass}<br>
            <br>
            Uma senha de acesso temporária é enviada para o usuário quando ele esquece sua senha de acesso.
            Caso você não tenha feito esse pedido, contate-nos imediatamente pelos meios abaixo.`
        )
        status = 200
    }
    else{status = 404} // E-mail não encontrado

    console.log(`>> NOME/client/forgotPassword ${status} | ${email.split("@")[0]}`)
    res.status(status).end()
}