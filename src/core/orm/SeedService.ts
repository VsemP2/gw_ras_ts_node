import knex from '@/db/knex';
import colors from 'ansi-colors';
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

export class SeedService {
  /**
   * Оркестратор: загружает целую ветку данных (напр. 'init') для списка таблиц
   */
  public static async installBranch(branch: string, tables: string[]): Promise<void> {
    // Используем process.cwd() для надежности
    const branchPath = path.resolve(process.cwd(), 'src/db/seeds_data', branch);

    console.log(colors.cyan(`\n🌱 Starting Seed Branch: [${branch}]`));

    for (const tableName of tables) {
      const filePath = path.join(branchPath, `${tableName}.ts`);

      if (fs.existsSync(filePath)) {
        try {
          // 1. Преобразуем путь Windows в валидный URL
          const fileUrl = pathToFileURL(filePath).href;
          
          // 2. Логируем для отладки (потом удалим)
          // console.log(colors.grey(`[Debug] Importing from: ${fileUrl}`));

          // 3. Импортируем через URL
          const module = await import(fileUrl);
          const data = module.default || module;

          await this.seedTable(tableName, data);
        } catch (error) {
          console.error(colors.red(`✖ Error importing seed for ${tableName}:`), error);
        }
      } else {
        console.log(colors.grey(`○ Table ${tableName}: seed file not found in ${branch}`));
      }
    }
  }
  /**
   * Базовый метод: Очистка -> Вставка -> setval
   */
  public static async seedTable(tableName: string, data: any[]): Promise<void> {
    try {
      // 1. Очистка
      await knex(tableName).del();
      
      if (data.length > 0) {
        // 2. Сортировка (как в твоем скрипте)
        const sortedData = [...data].sort((a, b) => (a.id > b.id ? 1 : -1));
        
        // 3. Вставка
        await knex(tableName).insert(sortedData);
        
        // 4. Сброс счетчика Postgres (Критично для Increments)
        const lastItem = sortedData[sortedData.length - 1];
        if (lastItem && lastItem.id) {
          await knex.raw(`SELECT setval('${tableName}_id_seq', ?, true)`, [lastItem.id]);
        }
        
        console.log(colors.green(`[Seed] Table "${tableName}" DONE [${data.length}]`));
      }
    } catch (error) {
      console.error(colors.red(`[Seed] Error in ${tableName}:`), error);
    }
  }
}
