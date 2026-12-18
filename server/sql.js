import PG from 'pg'

const client = new PG.Pool({
    user: "postgres",
    host: "localhost",
    database: "NOME",
    password: "vR4j9^@kçAop90S%h",
    port: "5432"
})
client.connect(function(err){if(err){console.log(err)}else{console.log("NOME // Connected to SQL")}})

export default async function sql(q){
    const r = await client.query(q)
    return(r)
}

export async function createTables(){
    await sql(`CREATE TABLES clients (id VARCHAR PRIMARY KEY, name VARCHAR, email INT, password FLOAT`)
}

// sudo -u postgres pg_dump -Fc -t trades iph > trades.dump
// sudo chown $USER:$USER trades.dump && sudo -u postgres pg_restore -d iph trades.dump