export default [
  // ГРУППА: РЕЕСТРЫ
  {
    nav_type: "sidebar",
    type_group: "group",
    parent_utn: "rsv_root",
    utn_value: "registry_root",
    sort_number: 10,
    route_path: "/registry",
    zones_config: { icon: "mdi-domain" },
    tenant_id: "app",
    active: true
  },
  // ПУНКТ: ОРГАНИЗАЦИИ
  {
    nav_type: "sidebar",
    type_group: "item",
    parent_utn: "registry_root",
    utn_value: "lvl_organizations",
    sort_number: 10,
    route_path: "/organizations",
    component_name: "UniversalTreeRegistry.vue",
    init_context: { target_model: "gw_organizations", api_base: "/gwapi/ras/mco" },
    zones_config: { icon: "mdi-office-building-marker-outline" },
    tenant_id: "app",
    active: true
  },
  // ГРУППА: КЛАССИФИКАТОРЫ
  {
    nav_type: "sidebar",
    type_group: "group",
    parent_utn: "rsv_root",
    utn_value: "classifiers_root",
    sort_number: 20,
    route_path: "/system",
    zones_config: { icon: "mdi-database-settings-outline" },
    tenant_id: "app",
    active: true
  },
  // ПУНКТ: РЕЕСТР RSV (Наш текущий проект)
  {
    nav_type: "sidebar",
    type_group: "item",
    parent_utn: "classifiers_root",
    utn_value: "rsv_manager",
    sort_number: 10,
    route_path: "/references",
    component_name: "UniversalTreeRegistry.vue",
    init_context: { target_model: "gw_reference_simple_value", api_base: "/gwapi/ras/gw/rsv" },
    zones_config: { icon: "mdi-format-list-bulleted-type" },
    tenant_id: "app",
    active: true
  }
];
