/**
 * Seed data for ras_navigation_manifest
 * Generated: 2026-04-14T18:01:31.382Z
 */

export default [
	{
	  id: 1,
	  parent_utn: null,
	  unique_technical_name: "registry_root",
	  type: "left_menu_group",
	  router_name: null,
	  route_path: null,
	  components_json: null,
	  attributes_json: {
	    icon: "mdi-domain",
	    is_group: true
	  },
	  content_manifest: null,
	  sort_number: 10,
	  active: true,
	  created_at: "2026-04-12T23:36:45.459Z",
	  updated_at: "2026-04-12T23:36:45.459Z",
	  updated_user_id: null,
	  deleted_at: null,
	  tenant_id: "app"
	},
	{
	  id: 2,
	  parent_utn: "registry_root",
	  unique_technical_name: "lvl_organizations",
	  type: "left_menu_item",
	  router_name: "organizations",
	  route_path: "/organizations",
	  components_json: null,
	  attributes_json: {
	    icon: "mdi-office-building-marker-outline",
	    is_pinable: true
	  },
	  content_manifest: null,
	  sort_number: 10,
	  active: true,
	  created_at: "2026-04-12T23:36:45.459Z",
	  updated_at: "2026-04-12T23:36:45.459Z",
	  updated_user_id: null,
	  deleted_at: null,
	  tenant_id: "app"
	},
	{
	  id: 3,
	  parent_utn: "registry_root",
	  unique_technical_name: "lvl_assets",
	  type: "left_menu_item",
	  router_name: "assets",
	  route_path: "/assets",
	  components_json: null,
	  attributes_json: {
	    icon: "mdi-truck-cargo-container",
	    is_pinable: true
	  },
	  content_manifest: null,
	  sort_number: 20,
	  active: true,
	  created_at: "2026-04-12T23:36:45.459Z",
	  updated_at: "2026-04-12T23:36:45.459Z",
	  updated_user_id: null,
	  deleted_at: null,
	  tenant_id: "app"
	},
	{
	  id: 20,
	  parent_utn: null,
	  unique_technical_name: "classifiers_root",
	  type: "left_menu_group",
	  router_name: null,
	  route_path: null,
	  components_json: null,
	  attributes_json: {
	    icon: "mdi-database-settings-outline",
	    is_group: true
	  },
	  content_manifest: null,
	  sort_number: 20,
	  active: true,
	  created_at: "2026-04-12T23:36:45.459Z",
	  updated_at: "2026-04-12T23:36:45.459Z",
	  updated_user_id: null,
	  deleted_at: null,
	  tenant_id: "app"
	},
	{
	  id: 21,
	  parent_utn: "classifiers_root",
	  unique_technical_name: "rsv_manager",
	  type: "left_menu_item",
	  router_name: "references",
	  route_path: "/references",
	  components_json: null,
	  attributes_json: {
	    icon: "mdi-format-list-bulleted-type",
	    is_pinable: true
	  },
	  content_manifest: null,
	  sort_number: 10,
	  active: true,
	  created_at: "2026-04-12T23:36:45.459Z",
	  updated_at: "2026-04-12T23:36:45.459Z",
	  updated_user_id: null,
	  deleted_at: null,
	  tenant_id: "app"
	},
	{
	  id: 30,
	  parent_utn: null,
	  unique_technical_name: "system_root",
	  type: "left_menu_group",
	  router_name: null,
	  route_path: null,
	  components_json: null,
	  attributes_json: {
	    icon: "mdi-shield-cog-outline",
	    is_group: true
	  },
	  content_manifest: null,
	  sort_number: 30,
	  active: true,
	  created_at: "2026-04-12T23:36:45.459Z",
	  updated_at: "2026-04-12T23:36:45.459Z",
	  updated_user_id: null,
	  deleted_at: null,
	  tenant_id: "app"
	},
	{
	  id: 31,
	  parent_utn: "system_root",
	  unique_technical_name: "ras_permissions",
	  type: "left_menu_item",
	  router_name: "permissions",
	  route_path: "/permissions",
	  components_json: null,
	  attributes_json: {
	    icon: "mdi-account-lock-open-outline",
	    is_pinable: false
	  },
	  content_manifest: null,
	  sort_number: 10,
	  active: true,
	  created_at: "2026-04-12T23:36:45.459Z",
	  updated_at: "2026-04-12T23:36:45.459Z",
	  updated_user_id: null,
	  deleted_at: null,
	  tenant_id: "app"
	}
];
