import { db } from "@/db";
import { createServerFn } from "@tanstack/react-start";
import { sql } from "drizzle-orm";

export const getServerData = createServerFn().handler(async () => {
    let DATABASE_URL = process.env.DATABASE_URL;
    let DB_DATABASE = DATABASE_URL?.split("/")?.pop();

    let result = await db.execute(
        sql`SELECT TABLE_NAME FROM INFORMATION_SCHEMA.TABLES WHERE TABLE_TYPE = 'BASE TABLE' AND TABLE_CATALOG = ${DB_DATABASE}`
    );

    let tables = result.rows.map((row) => ({
        TABLE_NAME: row.table_name as string,
        COLUMNS: [] as {
            column_name: string;
            data_type: string;
            character_maximum_length: string;
            is_nullable: string;
            column_default: string;
        }[],
    }));

    console.log("DB_DATABASE", DB_DATABASE);
    console.log("tables", tables);

    for (let index = 0; index < tables.length; index++) {
        const element = tables[index];

        let result = await db.execute(
            sql`SELECT COLUMN_NAME, DATA_TYPE, CHARACTER_MAXIMUM_LENGTH, IS_NULLABLE, COLUMN_DEFAULT
        FROM INFORMATION_SCHEMA.COLUMNS
        WHERE TABLE_CATALOG = ${DB_DATABASE}
        AND TABLE_NAME = ${element.TABLE_NAME};`
        );

        let COLUMNS = result.rows.map((row) => ({
            column_name: row.column_name as string,
            data_type: row.data_type as string,
            character_maximum_length: row.character_maximum_length as string,
            is_nullable: row.is_nullable as string,
            column_default: row.column_default as string,
        }));

        element.COLUMNS = COLUMNS;
    }

    return { tables };
});
