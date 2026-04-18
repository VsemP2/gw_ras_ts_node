import { ModelSchema } from '@/core/orm/ModelGenerator';

export const ReferenceSimpleValueModel: ModelSchema = {
  name: 'gw_reference_simple_value',
  brief: 'Универсальный справочник простых значений и настроек (RSV)',
  altId: false, 
  // Добавляем индекс 7 (tenant_id) согласно Манифесту v4.11
  regularArrIndex: [1, 2, 3, 4, 5, 6, 7], 
  cols: [
    {
      name: 'header_utn', // Тематический якорь (напр. rsv_common)
      type: 'string',
      subType: 60,
      params: [{ name: 'index' }, { name: 'notNullable' }],
      filiable: true,
      selective: true
    },
    {
      name: 'level', // Уровень вложенности относительно header_utn
      type: 'integer',
      params: [{ name: 'defaultTo', value: 0 }],
      filiable: true,
      selective: true
    },
    {
      name: 'parent_utn',
      type: 'string',
      subType: 60,
      params: [{ name: 'index' }],
      filiable: true,
      selective: true
    },
    {
      name: 'utn_value', // Бизнес-код значения
      type: 'string',
      subType: 100,
      params: [{ name: 'index' }, { name: 'unique' }, { name: 'notNullable' }],
      filiable: true,
      selective: true
    },
    {
      name: 'utn_articul', // Дополнительный артикул
      type: 'string',
      subType: 50,
      params: [{ name: 'index' }],
      filiable: true,
      selective: true
    },
    {
      name: 'id_description', // ID из таблицы переводов (для level 0, 1)
      type: 'integer',
      filiable: true,
      selective: true
    },
    {
      name: 'el_data',
      type: 'jsonb',
      filiable: true,
      selective: true
    },
    {
      name: 'addiction',
      type: 'jsonb',
      filiable: true,
      selective: true
    },
    {
      name: 'item_data',
      type: 'jsonb',
      filiable: true,
      selective: true
    }
  ]
};
