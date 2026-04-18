// src/core/orm/regularSet.ts

export type ColumnType = 

  | 'increments' | 'bigIncrements' | 'integer' | 'bigInteger' 
  | 'string' | 'boolean' | 'timestamp' | 'jsonb' | 'uuid' | 'double';

export interface ColumnParam {
  name: string;
  value?: any;
}

export interface ColumnDefinition {
  name: string;
  type: ColumnType;
  subType?: any;
  params?: ColumnParam[] | false;
  filiable: boolean;    // Разрешено ли массовое заполнение (mass assignment)
  selective: boolean;   // Участвует ли в выборках по умолчанию
  restore?: boolean;   // Разрешает ли восстановление при soft delete
  valid?: any;          // Метаданные валидации для RAS
  value?: any;          // Текущее/дефолтное значение
}

export const regularSet: ColumnDefinition[] = [
  { // 0: id
    name: 'id',
    type: 'increments',
    params: [{ name: 'primary' }, { name: 'unique' }],
    filiable: false,
    selective: true
  },
  { // 1: sort_number
    name: 'sort_number',
    type: 'integer',
    params: [{ name: 'index' }],
    valid: { type: 'numeric', maxLength: 7 },
    filiable: true,
    selective: true
  },
  { // 2: active
    name: 'active',
    type: 'boolean',
    subType: true,
    params: [
      { name: 'notNullable' },
      { name: 'defaultTo', value: true },
      { name: 'index' }
    ],
    filiable: true,
    selective: true,
    restore: true,
  },
  { // 3: created_at
    name: 'created_at',
    type: 'timestamp',
    subType: { useTz: true },
    params: [
      { name: 'notNullable' },
      { name: 'defaultTo', value: 'knex.fn.now()' }
    ],
    filiable: false,
    selective: true
  },
  { // 4: updated_at
    name: 'updated_at',
    type: 'timestamp',
    subType: { useTz: true },
    params: [
      { name: 'notNullable' },
      { name: 'defaultTo', value: 'knex.fn.now()' }
    ],
    filiable: false,
    selective: true
  },
  { // 5: updated_user_id
    name: 'updated_user_id',
    type: 'integer',
    filiable: false,
    selective: true
  },
  { // 6: deleted_at
    name: 'deleted_at',
    type: 'timestamp',
    subType: { useTz: true },
    filiable: false,
    selective: false,
    restore: true
  },
  { 
    // 7: Идентификатор владельца данных (Тенента)
    name: 'tenant_id',
    type: 'string',
    subType: 30,
    params: [{ name: 'index' }, { name: 'notNullable' }],
    filiable: true, // Заполняется только системно через токен ++++++++ временно true
    selective: true
  }
];
