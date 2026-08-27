import Database from "better-sqlite3";
import fs from "fs";
import path from "path";

const db = new Database("payroll.db");

const initSqlPath = path.join(__dirname, "db", "init.sql");
const initSql = fs.readFileSync(initSqlPath, "utf-8");

db.exec(initSql);

export function clearDB(): void {
  db.exec("DELETE FROM payroll_logs;");
  db.exec("DELETE FROM sqlite_sequence WHERE name='payroll_logs';");
}
export default db;
