import { ModelSchema } from '@/core/orm/ModelGenerator';

export const RasAccessControlModel: ModelSchema = {
  name: 'ras_access_control',
  brief: 'Матрица контроля доступа (Web + Bot)',
  altId: false,
  regularArrIndex: [1, 2, 3, 4, 5],
  cols: [
    {
      name: 'utn_role', // Ссылка на роль (superuser, admin_org, etc.)
      type: 'string',
      subType: 30,
      params: [{ name: 'index' }, { name: 'notNullable' }],
      filiable: true,
      selective: true
    },
    {
      name: 'type_app', // general, tbot, desc
      type: 'string',
      subType: 20,
      params: [{ name: 'notNullable' }],
      filiable: true,
      selective: true
    },
    {
      name: 'utn_organisation', // app или конкретный gp
      type: 'string',
      subType: 30,
      params: [{ name: 'index' }, { name: 'notNullable' }],
      filiable: true,
      selective: true
    },
    {
      name: 'target_access', // На что даем права (таблица или модуль)
      type: 'string',
      subType: 50,
      params: [{ name: 'notNullable' }],
      filiable: true,
      selective: true
    },
    // Права CRUD + System (ds)
    { name: 'can_create', type: 'boolean', params: [{ name: 'defaultTo', value: false }], filiable: true, selective: true },
    { name: 'can_read',   type: 'boolean', params: [{ name: 'defaultTo', value: true  }], filiable: true, selective: true },
    { name: 'can_update', type: 'boolean', params: [{ name: 'defaultTo', value: false }], filiable: true, selective: true },
    { name: 'can_delete', type: 'boolean', params: [{ name: 'defaultTo', value: false }], filiable: true, selective: true },
    { name: 'can_system', type: 'boolean', params: [{ name: 'defaultTo', value: false }], filiable: true, selective: true }
  ]
};
