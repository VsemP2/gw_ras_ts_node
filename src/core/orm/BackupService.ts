import fs from 'node:fs';
import path from 'node:path';
import colors from 'ansi-colors';
import knex from '@/db/knex';

export class BackupService {
  /**
   * Красивое форматирование JSON (без кавычек у ключей)
   */
  private static basicDataToJSON(data: any): string {
    const json = JSON.stringify(data, null, 2);
    // Регулярка для очистки ключей от кавычек для красоты JS/TS файла
    return json.replace(/"([^"]+)":/g, '$1:').replace(/\n/g, '\n\t');
  }

  /**
   * Выгрузка данных всех таблиц в файлы сидов
   */
  public static async dumpConfigToSeeds(branchName: string): Promise<void> {
    const seedsDir = path.resolve(process.cwd(), 'src/db/seeds_data', branchName);

    if (!fs.existsSync(seedsDir)) {
      fs.mkdirSync(seedsDir, { recursive: true });
    }

    try {
      // Получаем список всех таблиц (кроме системных knex)
      const tables = await knex('information_schema.tables')
        .select('table_name')
        .where('table_schema', 'public')
        .whereNotIn('table_name', ['knex_migrations', 'knex_migrations_lock']);

      for (const table of tables) {
        const tableName = table.table_name;
        const data = await knex(tableName).select('*');

        if (data.length > 0) {
          const filePath = path.join(seedsDir, `${tableName}.ts`);
          const content = `/**\n * Seed data for ${tableName}\n * Generated: ${new Date().toISOString()}\n */\n\nexport default [\n\t${data.map(row => this.basicDataToJSON(row)).join(',\n\t')}\n];\n`;

          fs.writeFileSync(filePath, content);
          console.log(colors.yellow(`\t[Backup] Table [${tableName}] -> ${branchName}/${tableName}.ts [${data.length} rows]`));
        }
      }
      console.log(colors.green(`\n✅ Backup to branch "${branchName}" finished successfully.`));
    } catch (error) {
      console.error(colors.red('[Backup Error]'), error);
    }
  }
}
