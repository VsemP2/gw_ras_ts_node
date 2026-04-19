import { Router } from 'express';
import { modelRegistry } from '../core/orm/ModelRegistry';
import { mapBySchemaAttr } from '../core/orm/SchemaMapper';
import knex from '../db/knex';

const router = Router({ mergeParams: true });

// Middleware: Определяет контекст по URL
router.use('/:modelKey', (req: any, res, next) => {
  const { modelKey } = req.params;
  const model = modelRegistry[modelKey];
  console.log(`[UniversalRouter] Model:`, model, modelKey);
  
  if (!model) {
    console.error(`[UniversalRouter] Model not found: ${modelKey}`);
    return res.status(404).json({ error: `Model ${modelKey} not registered` });
  }  
  req.currentModel = model;
  next();
});

// Универсальный GET (с учетом cii)
router.get('/:modelKey/all', async (req: any, res, next) => { // /:modelKey/all
  try {
    const { cii } = req.query;
    const model = req.currentModel;
    
    let query = knex(model.name);
    if (!cii) query.where({ active: true });
    
    const data = await query.orderBy('sort_number', 'asc');
    res.json(data);
  } catch (e) { next(e); }
});

// Универсальный PATCH
// Сначала длинный путь (с действием)
router.patch('/:modelKey/:id/:action', handlePatch);

// Затем короткий путь (без действия)
router.patch('/:modelKey/:id', handlePatch);

// Сама функция-обработчик
async function handlePatch(req: any, res: any, next: any) {
  try {
    const { id, action } = req.params;
    const attrName = action || 'filiable';
    const model = req.currentModel;

    const updateData = mapBySchemaAttr(req.body, model, attrName, true);
    updateData.updated_at = knex.fn.now();

    await knex(model.name).where({ id }).update(updateData);
    res.json({ success: true, id });
  } catch (e) {
    next(e);
  }
}

// Универсальный GET с фильтрацией (заменяет /items/:header)
router.get('/:modelKey/items', async (req: any, res, next) => {
  try {
    const { cii, header, parent } = req.query; // Теперь передаем header через query, а не params
    const model = req.currentModel;
    let query = knex(model.name);

    // 1. Фильтр Active/Tenant
    if (!cii) query.where({ active: true });
    query.where({ tenant_id: 'app' });

    // 2. Специфические фильтры (если они есть в модели)
    if (header) query.where({ header_utn: header });
    if (parent) query.where({ parent_utn: parent });

    const data = await query.orderBy('sort_number', 'asc');
    res.json(data);
  } catch (e) { next(e); }
});

// Универсальный DELETE (с твоей логикой Hard/Soft)
router.delete('/:modelKey/:id', async (req: any, res, next) => {
  try {
    const { id } = req.params;
    const model = req.currentModel;
    const isSuperUser = true; // TODO: Auth

    const item = await knex(model.name).where({ id }).first();
    if (!item) return res.status(404).json({ message: 'Запись не найдена' });

    // Проверка детей (универсальная)
    const hasChildren = await knex(model.name)
      .where({ parent_utn: item.utn_value, deleted_at: null }).first();
    
    if (hasChildren) return res.status(400).json({ message: 'Узел не пуст' });

    if (item.deleted_at && isSuperUser) {
      await knex(model.name).where({ id }).delete();
      res.json({ message: 'Удалено физически' });
    } else {
      await knex(model.name).where({ id }).update({ active: false, deleted_at: knex.fn.now() });
      res.json({ message: 'В архиве' });
    }
  } catch (e) { next(e); }
  });

export default router;
