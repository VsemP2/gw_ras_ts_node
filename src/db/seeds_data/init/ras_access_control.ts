/**
 * Seed data for ras_access_control
 * Generated: 2026-04-14T18:01:31.356Z
 */

export default [
	{
	  id: 1,
	  utn_role: "admin_app",
	  type_app: "desc",
	  utn_organisation: "app",
	  target_access: "organizations",
	  can_create: true,
	  can_read: true,
	  can_update: true,
	  can_delete: true,
	  can_system: true,
	  sort_number: null,
	  active: true,
	  created_at: "2026-04-12T23:36:45.414Z",
	  updated_at: "2026-04-12T23:36:45.414Z",
	  updated_user_id: null
	},
	{
	  id: 2,
	  utn_role: "admin_app",
	  type_app: "tbot",
	  utn_organisation: "app",
	  target_access: "organizations",
	  can_create: true,
	  can_read: true,
	  can_update: true,
	  can_delete: false,
	  can_system: true,
	  sort_number: null,
	  active: true,
	  created_at: "2026-04-12T23:36:45.414Z",
	  updated_at: "2026-04-12T23:36:45.414Z",
	  updated_user_id: null
	},
	{
	  id: 3,
	  utn_role: "manager_gp",
	  type_app: "tbot",
	  utn_organisation: "gp",
	  target_access: "organizations",
	  can_create: false,
	  can_read: true,
	  can_update: false,
	  can_delete: false,
	  can_system: false,
	  sort_number: null,
	  active: true,
	  created_at: "2026-04-12T23:36:45.414Z",
	  updated_at: "2026-04-12T23:36:45.414Z",
	  updated_user_id: null
	}
];
