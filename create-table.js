import { sql } from "./db.js";

sql`DROP TABLE IF EXISTS videos;`.then(() => console.log('Tabela deletada com sucesso!'));

sql`
    CREATE TABLE videos (
        id integer PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
        title varchar(255) NOT NULL,
        description text NOT NULL,
        duration interval NOT NULL
    );
`.then(() => console.log('Tabela criada com sucesso!'));