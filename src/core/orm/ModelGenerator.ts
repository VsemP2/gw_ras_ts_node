import { regularSet, ColumnDefinition } from './regularSet';

export interface ModelSchema {
  name: string;
  brief?: string;
  cols: ColumnDefinition[];
  altId?: boolean; // Исключить стандартный id
  regularArrIndex?: number[]; // Кастомный набор из regularSet
}

export class ModelGenerator {
  private schema: ModelSchema;
  private static defaultRegularIndex = [1, 2, 3, 4, 5, 6];

  constructor(input: ModelSchema) {
    this.schema = {
      ...input,
      cols: [] // Очищаем для правильной сборки
    };

    // Сборка по вашему стандарту:
    // 1. Слой идентификации
    if (!input.altId) {
      this.schema.cols.push(regularSet[0]);
    }

    // Автоматически подмешиваем tenant_id для таблиц слоя LVL
    if (input.name.startsWith('lvl_')) {
      this.schema.cols.push(regularSet[7]);
    }    

    // 2. Бизнес-поля
    this.schema.cols.push(...input.cols);

    // 3. Слой жизненного цикла и аудита (regularSet)
    const indices = input.regularArrIndex || ModelGenerator.defaultRegularIndex;
    indices.forEach(idx => {
      if (regularSet[idx]) {
        this.schema.cols.push(regularSet[idx]);
      }
    });
  }

  public getSchema() {
    return this.schema;
  }
}
