import { Knex } from 'knex';
import { ColumnDefinition } from './regularSet';
import knexInstance from '@/db/knex';

export const tableColsParser = (table: Knex.TableBuilder, cols: ColumnDefinition[]) => {
  return cols.map(col => {
    // В TS мы можем использовать типизацию для динамического вызова методов Knex
    // @ts-ignore - Knex имеет сложную структуру методов, здесь допустимо для динамики
    let c = table[col.type](col.name, col.subType || undefined);

    if (col.params && Array.isArray(col.params)) {
      col.params.forEach(param => {

        if (param.value === undefined) { 
          if (param.name === 'primary') {
            table.primary([col.name]);
          } else {
            if (typeof (c as any)[param.name] === 'function') {
              (c as any)[param.name]();
            }
          }
        } else {
          const val = param.value;
          
          if (val === 'knex.fn.now()') {
            c.defaultTo(knexInstance.fn.now());
          } else if (val === 'gen_random_uuid()') {
            c.defaultTo(knexInstance.raw('gen_random_uuid()'));
          } else if (typeof (c as any)[param.name] === 'function') {
            // Теперь сюда попадет и false, и 0
            (c as any)[param.name](val);
          }
        }

      });
    }
  });
};
