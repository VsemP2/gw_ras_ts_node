import { ModelSchema } from '@/core/orm/ModelGenerator';

export const ReferenceNavBlueprintModel: ModelSchema = {
  name: 'gw_nav_blueprint',
  brief: 'Универсальная карта навигации и роутинга',
  regularArrIndex: [1, 2, 3, 4, 5, 7], // Без 6 (deleted_at), с 7 (tenant_id)
  cols: [
    {
      name: 'nav_type', // sidebar, topbar, tool
      type: 'string',
      subType: 60,
      params: [{ name: 'index' }, { name: 'notNullable' }],
      filiable: true, selective: true
    },
    {
      name: 'type_group', // group (папка), item (ссылка)
      type: 'string',
      subType: 20,
      params: [{ name: 'defaultTo', value: "'item'" }],
      filiable: true, selective: true
    },
    {
      name: 'parent_utn', // Иерархия
      type: 'string',
      subType: 100,
      params: [{ name: 'index' }],
      filiable: true, selective: true
    },
    {
      name: 'utn_value', // Он же router_name
      type: 'string',
      subType: 100,
      params: [{ name: 'index' }, { name: 'unique' }, { name: 'notNullable' }],
      filiable: true, selective: true
    },
    // {
    //   name: 'sort_number',
    //   type: 'integer',
    //   params: [{ name: 'defaultTo', value: 10 }],
    //   filiable: true, selective: true
    // },
    {
      name: 'route_path', // URL (напр. /organizations)
      type: 'string',
      subType: 255,
      filiable: true, selective: true
    },
    {
      name: 'component_name', // Layout (напр. UniversalTreeRegistry.vue)
      type: 'string',
      subType: 100,
      filiable: true, selective: true
    },
    {
      name: 'zones_config', // Карта компонентов
      type: 'jsonb',
      filiable: true, selective: true
    },
    {
      name: 'init_context', // Целевая модель и api_base
      type: 'jsonb',
      filiable: true, selective: true
    },
    {
      name: 'utnd_id', // Ссылка на переводы (i18n)
      type: 'string',
      subType: 100,
      filiable: true, selective: true
    }
  ]
};

