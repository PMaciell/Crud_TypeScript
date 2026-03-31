import * as SQLite from 'expo-sqlite';
// este arquivo estava com modulos sqlite 

async function Banco() {
    try{
    //criar unm banco caso nao exista e fazer a conexao
        const db = await SQLite.openDatabaseAsync("EmersonyMoretoCrias");
        console.log("Banco Criado com sucesso!");
        return db; 
    } catch (error){
        console.log("Erro  ao criar banco, tipo de erro:", error);
    }
}

// criar tabela atraves de funssao
async function CreateTable(db: SQLite.SQLiteDatabase) {
    try {
        await db.execAsync(`PRAGMA journal_mode = WAL;
            CREATE TABLE IF NOT EXISTS usuarios 
            (
            ID_US INTEGER PRIMARY KEY AUTOINCREMENT,
            NOME_US VARCHAR(100),
            EMAIL_US VARCHAR(100)
            );
        `);
    } catch {
        
    }
}

// exportar a funssao para ser visita em todo projeto 
export{ Banco }