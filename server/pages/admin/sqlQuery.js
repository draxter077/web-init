import sql from "../../sql.js"

export default async function sqlQuery(req, res){
    const query = req.body.query
    let status = 400, data = {}

    if( (query.includes("DELETE FROM") || query.includes("SELECT") || query.includes("UPDATE")) 
        && query.includes("WHERE")
        && !query.includes('"')
    ){
        let q = await sql(query)

        data = {
            data:q
        }
        status = 200
    }
    else{status = 406} // Comando incorreto
    
    console.log(`>> NOME/admin/sqlQuery ${status} | ${query.split(" ")[0]}`)
    res.status(status).data(data).end()
}