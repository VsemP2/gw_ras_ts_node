import { ModelSchema } from '@/core/orm/ModelGenerator';

export const LvlOrganisationModel: ModelSchema = {
  name: 'lvl_organisation',
  brief: 'Реестр организаций: владельцы, подразделения и контрагенты',
  altId: false, // BaseModel сама добавит id (increments)
  regularArrIndex: [1, 2, 3, 4, 5, 6], // Системный хвост (аудит, актив)
  cols: [
    {
      name: 'utn_organisation',
      type: 'string',
      subType: 50,
      params: [{ name: 'index' }, { name: 'unique' }, { name: 'notNullable' }],
      filiable: true,
      selective: true
    },
    {
      name: 'parent_utn', // Для иерархии (кто кому дочка)
      type: 'string',
      subType: 50,
      params: [{ name: 'index' }],
      filiable: true,
      selective: true
    },
    {
      name: 'display_name', // Понятное название (description из твоего черновика)
      type: 'string',
      subType: 100,
      params: [{ name: 'notNullable' }],
      filiable: true,
      selective: true
    },
    {
      name: 'type_business', // Ссылка на id или utn из gw_reference_simple_value
      type: 'string',
      subType: 30,
      filiable: true,
      selective: true
    },
    {
      name: 'type_activity',
      type: 'string',
      subType: 30,
      filiable: true,
      selective: true
    },
    {
      name: 'role_business',
      type: 'string',
      subType: 30,
      filiable: true,
      selective: true
    },
    {
      name: 'is_owner', // Признак головной компании тенента
      type: 'boolean',
      params: [{ name: 'defaultTo', value: false }],
      filiable: true,
      selective: true
    }
  ]
};