import sql from "./sql.js"

export async function makeId(n, type){
    let table = ""
    if(type == "a"){table = "table1"}
    else if(type == "b"){table = "table2"}

    const chars = ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L", "M", "N", "O", "P", "Q", "R", "S", "T", "U", "V", "W", "X", "Y", "Z", 
                    "a", "b", "c", "d", "e", "f", "g", "h", "i", "j", "k", "l", "m", "n", "o", "p", "q", "r", "s", "t", "u", "v", "w", "x", "y", "z",
                    "0", "1", "2", "3", "4", "5", "6", "7", "8", "9"]
    let id = ""

    while(id == ""){
        id += type
        for(let i = 0; i < n; i++){
            let c = Math.floor((chars.length)*Math.random())
            id += chars[c]
        }

        let q = await sql(`SELECT 1 FROM ${table} WHERE id='${id}' LIMIT 1`)
        if(q.rows != 0){id = ""}
    }
    return(id)
}

export async function makePassword(){
    const chars = ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L", "M", "N", "O", "P", "Q", "R", "S", "T", "U", "V", "W", "X", "Y", "Z", 
                    "a", "b", "c", "d", "e", "f", "g", "h", "i", "j", "k", "l", "m", "n", "o", "p", "q", "r", "s", "t", "u", "v", "w", "x", "y", "z",
                    "0", "1", "2", "3", "4", "5", "6", "7", "8", "9", "!", "@", "$", "&", "?"]
    let password = ""
    for(let i = 0; i < 10; i++){
        let c = Math.floor((chars.length)*Math.random())
        password += chars[c]
    }

    return(password)
}