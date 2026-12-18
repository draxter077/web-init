import sql from "../../sql.js"

export default async function login(req, res){
    const admin = req.body.admin
    const password = req.body.password
    let status = 400, data = {}
    
    if(admin == "admin"){
        if(password == "admin"){
            let is = await sql(`SELECT * FROM is`);
            is = is.rows

            data = {
                is:is
            }
            status = 200
        }
        else{status = 403} // A senha está incorreta
    }
    else{status = 404} // O admin está incorreto

    console.log(`>> NOME/admin/login ${status} | ${admin}`)
    res.status(status).send(data).end()
}