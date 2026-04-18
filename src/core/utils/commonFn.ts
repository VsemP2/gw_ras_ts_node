/**
 * Возвращает элементы массива по указанным индексам
 * @param arrObj - Исходный массив объектов
 * @param arrInd - Массив числовых индексов
 */

export const getObjectsByIndices = (
  arrObj: any[], 
  arrInd: number[]
) => {
  return arrInd
    .map(index => arrObj[index])
    // Фильтр убирает undefined, если индекса не оказалось в массиве
    .filter(item => item !== undefined);
}
