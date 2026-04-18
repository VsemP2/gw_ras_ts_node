import { ModelSchema } from '@/core/orm/ModelGenerator';
import { regularSet } from '@/core/orm/regularSet';
import { getObjectsByIndices } from '@/core/utils/commonFn';

/**
 * Универсальный маппер: фильтрует объект на основе любого свойства колонки в схеме.
 * @param payload - Данные с фронта
 * @param schema - Схема модели
 * @param attrName - Имя атрибута в схеме (filiable, selective, и т.д.)
 * @param attrValue - Значение, которое должно быть у этого атрибута (по умолчанию true)
 */
export const mapBySchemaAttr = (
  payload: any, 
  schema: ModelSchema, 
  attrName: string = 'filiable', 
  attrValue: any = true
) => {
  const regularArrIndex = schema.regularArrIndex
  const regularArrObj = regularSet
  const regularCols = getObjectsByIndices(regularArrObj, regularArrIndex || [])
    .filter(col => (col as any)[attrName] === attrValue)
    .map(col => col.name);

  // 1. Собираем разрешенные поля из cols по заданному признаку

  const allowedFields = schema.cols
    .filter(col => (col as any)[attrName] === attrValue)
    .map(col => col.name);

  // 2. Системный "белый список" (то, чего обычно нет в cols, но есть в БД)
  // Можем расширить этот список или тоже вынести в параметры
  // const systemFields = ['active', 'sort_number', 'tenant_id', 'id'];
  const finalWhiteList = new Set([...allowedFields, ...regularCols]);

  const filteredData: Record<string, any> = {};

  // 3. Собираем только то, что есть в payload и разрешено схемой
  for (const key of Object.keys(payload)) {
    console.log(key, finalWhiteList.has(key))
    if (finalWhiteList.has(key)) {
      // ИСПРАВЛЕНИЕ: Проверяем наличие ключа, а не "правдивость" значения
      // Это позволит передать null, false и 0 в базу
      if (payload[key] !== undefined) {
        filteredData[key] = payload[key];
      }
    }
  }
  console.log('-1---finalWhiteList-------', finalWhiteList, attrName, '----------1-')
  console.log('-2---filteredData-------', filteredData, attrName, '----------2-')

  return filteredData;
};