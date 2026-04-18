import knex from '@/db/knex';
import { tableColsParser } from './tableColsParser';
import { ModelGenerator, ModelSchema } from './ModelGenerator';
import colors from 'ansi-colors';

export class MigrationService {
  /**
   * Создание таблицы на основе схемы модели
   */
  public static async createTable(inputSchema: ModelSchema): Promise<void> {

    const generator = new ModelGenerator(inputSchema);
    const schema = generator.getSchema(); 

    const exists = await knex.schema.hasTable(schema.name);
    
    if (exists) {
      console.log(colors.yellow(`[Migration] Table "${schema.name}" already exists. Skipping.`));
      return;
    }

    try {
      await knex.schema.createTable(schema.name, (table) => {
        // Вызываем парсер для построения колонок
        tableColsParser(table, schema.cols);
        
        console.log(colors.green(`[Migration] Table "${schema.name}" created successfully.`));
      });
    } catch (error) {
      console.error(colors.red(`[Migration] Error creating table "${schema.name}":`), error);
      throw error;
    }
  }
}
