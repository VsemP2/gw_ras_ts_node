import { Request, Response, NextFunction } from 'express';
import knex from '@/db/knex';
import { TreeBuilder } from '@/core/utils/TreeBuilder';

export class NavigationController {
  public static async getDesktopManifest(req: Request, res: Response, next: NextFunction) {
    try {
      // 1. Тянем навигацию "из коробки" (app) и кастомную для тенента (например, gp)
      // В будущем tenantId придет из JWT токена
      const tenantId = 'gp'; 

      const navItems = await knex('ras_navigation_manifest')
        .where({ active: true })
        .andWhere((builder) => {
          builder.where('tenant_id', 'app')
                 .orWhere('tenant_id', tenantId);
        })
        .orderBy('sort_number', 'asc');

      // 2. Строим дерево
      const tree = TreeBuilder.build(navItems);

      // 3. Отдаем в формате Манифеста
      res.json(tree);
    } catch (error) {
      next(error);
    }
  }
}
