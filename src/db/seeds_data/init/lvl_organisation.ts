/**
 * Seed data for lvl_organisation
 * Generated: 2026-04-14T18:01:31.370Z
 */

export default [
	{
	  id: 1,
	  tenant_id: "gp",
	  utn_organisation: "gp",
	  parent_utn: null,
	  display_name: "GrainPrise Holding",
	  type_business: "agricultural",
	  type_activity: "holder_org",
	  role_business: "holder",
	  is_owner: true,
	  sort_number: 10,
	  active: true,
	  created_at: "2026-04-12T23:36:45.435Z",
	  updated_at: "2026-04-12T23:36:45.435Z",
	  updated_user_id: null,
	  deleted_at: null
	},
	{
	  id: 2,
	  tenant_id: "gp",
	  utn_organisation: "gp_agro_cpt_buyer",
	  parent_utn: "gp",
	  display_name: "GP Agro CPT Buy",
	  type_business: "agricultural",
	  type_activity: "cpt",
	  role_business: "buyer",
	  is_owner: false,
	  sort_number: 20,
	  active: true,
	  created_at: "2026-04-12T23:36:45.435Z",
	  updated_at: "2026-04-12T23:36:45.435Z",
	  updated_user_id: null,
	  deleted_at: null
	},
	{
	  id: 3,
	  tenant_id: "gp",
	  utn_organisation: "gw",
	  parent_utn: null,
	  display_name: "Global Weal Ltd",
	  type_business: "logistics",
	  type_activity: "fob",
	  role_business: "seller",
	  is_owner: false,
	  sort_number: 100,
	  active: true,
	  created_at: "2026-04-12T23:36:45.435Z",
	  updated_at: "2026-04-12T23:36:45.435Z",
	  updated_user_id: null,
	  deleted_at: null
	}
];
