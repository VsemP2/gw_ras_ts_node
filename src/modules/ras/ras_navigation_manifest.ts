import { ModelSchema } from '@/core/orm/ModelGenerator';

export const RasNavigationManifestModel: ModelSchema = {
  name: 'ras_navigation_manifest',
  brief: 'Манифест навигации: меню, роутинг и метаданные интерфейса',
  altId: false, // id increments
  regularArrIndex: [1, 2, 3, 4, 5, 6, 7], // С тенентом (tenant_id)
  cols: [
    {
      name: 'parent_utn', // Иерархия через UTN для гибкости
      type: 'string',
      subType: 60,
      params: [{ name: 'index' }],
      filiable: true,
      selective: true
    },
    {
      name: 'unique_technical_name', // UTN самого пункта
      type: 'string',
      subType: 60,
      params: [{ name: 'notNullable' }, { name: 'unique' }],
      filiable: true,
      selective: true
    },
    {
      name: 'type', // left_menu, tool_button, form_tab и т.д.
      type: 'string',
      subType: 60,
      params: [{ name: 'notNullable' }, { name: 'index' }],
      filiable: true,
      selective: true
    },
    {
      name: 'router_name', // Имя роута во Vue
      type: 'string',
      subType: 60,
      filiable: true,
      selective: true
    },
    {
      name: 'route_path', // URL путь
      type: 'string',
      subType: 100,
      filiable: true,
      selective: true
    },
    {
      name: 'components_json', // Какие компоненты рендерить
      type: 'jsonb',
      filiable: true,
      selective: true
    },
    {
      name: 'attributes_json', // Иконки, стили, флаги (is_pinable)
      type: 'jsonb',
      filiable: true,
      selective: true
    },
    {
      name: 'content_manifest', // Замена set_content - данные для формы/страницы
      type: 'jsonb',
      filiable: true,
      selective: true
    }
  ]
};
