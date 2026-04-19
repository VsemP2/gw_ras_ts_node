import express, { Application } from 'express'
import colors from 'ansi-colors'
import { port, mode } from '@/settings/env'
import { Handlers } from './Handlers'
import { NavigationController } from '@/api/ras/NavigationController';
import knex from '@/db/knex';
import universalRouter from '@/routes/universal.routes';

// 1. Импортируем саму схему (SSOT)
import { ReferenceSimpleValueModel } from '@/modules/ras/gw_reference_simple_value'; 

// 2. Импортируем наш универсальный маппер
import { mapBySchemaAttr } from '@/core/orm/SchemaMapper'; 


export class RasServer {
  private app: Application

  constructor() {
    this.app = express()
    this.setupMiddlewares()
    this.setupRoutes()
    this.setupErrorHandling()
  }

  private setupMiddlewares() {
    this.app.use(express.json()) // Замена body-parser
    this.app.use(express.urlencoded({ extended: true }))
    
    // Логгер запросов для инженера
    this.app.use((req, _res, next) => {
      if (mode === 'development') {
        console.log(`${colors.grey(new Date().toLocaleTimeString())} ${colors.green(req.method)} ${req.url}`)
      }
      next()
    })
  }

  private setupRoutes() {
    this.app.use('/gwapi/ras/universal', universalRouter);

    // Специфический роут для карты навигации (для фронтенд-стора)
    this.app.get('/gwapi/ras/nav/map', async (req, res, next) => { // ++++++++++????
      try {
        const data = await knex('gw_nav_blueprint')
          .where({ active: true })
          .orderBy('sort_number', 'asc');
        res.json(data);
      } catch (e) { next(e); }
    });

    // 1. Авторизация (Тестовая заглушка)
    this.app.post('/gwapi/ras/login', (req, res) => { // '/gwapi/login'
      // Добавляем безопасную проверку через опциональную цепочку ?.
      const email = req.body?.email || 'test-session';      
      // В TS используем наш кастомный логгер ccc, если ты его уже портировал, 
      // или просто console.log
      console.log(colors.cyan(`[Auth] Login attempt: ${email}`));

      // Возвращаем тестовые данные
      res.json({
        token: '111-222-111-222', 
        user: {
          id: 1, 
          name: 'test', 
          email: 'user@example.com'
        }
      });
    });
    
    // Эндпоинт для навигации ++++++++++????????
    this.app.get('/gwapi/ras/manifest/nav', NavigationController.getDesktopManifest);

    this.app.get('/gwapi/ras/lvl/organizations', async (req, res, next) => {
      try {
        const tenantId = 'gp'; // В будущем из токена
        const data = await knex('lvl_organisation')
          .where({ tenant_id: tenantId })
          .orderBy('id', 'asc');
        res.json(data);
      } catch (error) {
        next(error);
      }
    });

    // this.app.get('/gwapi/ras/gw/rsv/headers', async (req, res, next) => {
    //   try {
    //     const headers = await knex('gw_reference_simple_value')
    //       .distinct('header_utn')
    //       .where({ active: true, parent_utn: 'rsv_root' }) // или твоя логика корня
    //       .orderBy('header_utn', 'asc');
    //     res.json(headers);
    //   } catch (error) { next(error); }
    // });
    
    // this.app.get('/gwapi/ras/gw/rsv/items/:header', async (req, res, next) => {
    //   try {
    //     const { header } = req.params;
    //     const { parent } = req.query;
    //     const { cii } = req.query; // Идентификатор текущего пользователя (для фильтрации по тенанту)
    //     let query = knex('gw_reference_simple_value')
    //     // const isSuperUser = true; // TODO: Брать из Auth Middleware
    //     if (!cii) {
    //     query.where({ 
    //       active: true,
    //       tenant_id: 'app' // регулярно app & префикс овнера
    //     });
    //     } else {
    //       query.where({ 
    //         tenant_id: 'app' // регулярно app & префикс овнера
    //       });
    //     }

    //     // Если не 'all', фильтруем по конкретному якорю
    //     if (header !== 'all') {
    //       query = query.where({ header_utn: header });
    //     }

    //     // Если передан родитель, фильтруем по нему
    //     if (parent) {
    //       query = query.where({ parent_utn: parent });
    //     }        

    //     const data = await query.orderBy('sort_number', 'asc');
    //     // console.log(data)
    //     res.json(data);
    //   } catch (error) { next(error); }
    // });
    
    // // 1. СОЗДАНИЕ (POST)
    // this.app.post('/gwapi/ras/gw/rsv', async (req, res, next) => {
    //   try {
    //     // Автоматический маппинг на основе твоей ModelSchema
    //     const cleanData = mapBySchemaAttr(req.body, ReferenceSimpleValueModel);

    //     // Дополняем системными данными
    //     cleanData.created_at = knex.fn.now();
    //     if (!cleanData.tenant_id) cleanData.tenant_id = 'app'; // ++++++++++++++++

    //     const [id] = await knex(ReferenceSimpleValueModel.name)
    //       .insert(cleanData)
    //       .returning('id');

    //     res.status(201).json({ id, message: 'Запись создана' });
    //   } catch (error) { 
    //     console.error('Ошибка в POST /rsv:', error);
    //     next(error); 
    //   }
    // });

    // // 2. ОБНОВЛЕНИЕ (PATCH)
    // interface RsvParams {
    //   id: string;
    //   action?: string; // restore
    // }
    // this.app.patch('/gwapi/ras/gw/rsv/:id/:action', handleRsvPatch);
    // this.app.patch('/gwapi/ras/gw/rsv/:id', handleRsvPatch);
    // async function handleRsvPatch (req: any, res: any, next: any) {
    //   try {
    //     const { id, action } = req.params  as unknown as RsvParams;
    //     const attrName = action ? action : 'filiable'; // for restore
    //     // 1. Фильтруем данные через наш универсальный маппер
    //     const updateData = mapBySchemaAttr(req.body, ReferenceSimpleValueModel, attrName, true);

    //     // 2. Добавляем метку времени
    //     updateData.updated_at = knex.fn.now();

    //     // 3. Выполняем апдейт
    //     const rowsAffected = await knex(ReferenceSimpleValueModel.name)
    //       .where({ id })
    //       .update(updateData);

    //     if (rowsAffected === 0) {
    //       return res.status(404).json({ message: 'Запись не найдена' });
    //     }
              
    //     res.json({ message: 'Запись обновлена', id });
    //   } catch (error) { 
    //     console.error('Ошибка в PATCH /rsv:', error);
    //     next(error); 
    //   }
    // };
    
    // this.app.delete('/gwapi/ras/gw/rsv/:id', async (req, res, next) => {
    //   try {
    //     const { id } = req.params;
    //     const isSuperUser = true; // TODO: Интегрировать Auth+++++++++++++

    //     const item = await knex(ReferenceSimpleValueModel.name).where({ id }).first();
    //     if (!item) return res.status(404).json({ message: 'Запись не найдена' });

    //     // ПРОВЕРКА НА ДЕТЕЙ (Всегда, для любой роли)
    //     const hasChildren = await knex(ReferenceSimpleValueModel.name)
    //       .where({ parent_utn: item.utn_value, deleted_at: null })
    //       .first();
        
    //     if (hasChildren) {
    //       return res.status(400).json({ message: 'Нельзя удалить: узел содержит активные дочерние элементы' });
    //     }

    //     // ЛОГИКА УДАЛЕНИЯ
    //     if (item.deleted_at && isSuperUser) {
    //       // Это второй клик от админа — СТИРАЕМ СОВСЕМ
    //       await knex(ReferenceSimpleValueModel.name).where({ id }).delete();
    //       console.log(`🔥 [HARD DELETE] ID: ${id} permanent removed by Admin`);
    //       return res.json({ message: 'Запись удалена физически' });
    //     } else {
    //       // Первый клик или обычный юзер — В АРХИВ
    //       await knex(ReferenceSimpleValueModel.name).where({ id }).update({
    //         active: false,
    //         deleted_at: knex.fn.now()
    //       });
    //       console.log(`📦 [SOFT DELETE] ID: ${id} moved to archive`);
    //       return res.json({ message: 'Запись перемещена в архив' });
    //     }
    //   } catch (error) { next(error); }
    // });
  }

  private setupErrorHandling() {
    // 1. Сначала ловим 404
    this.app.use(Handlers.catchNotFound)
    
    // 2. Затем ловим все остальные ошибки (Error Middleware должен быть последним!)
    this.app.use(Handlers.handleError)
  }
    
  public listen() {
    return this.app.listen(port, () => {
      console.log(colors.blue(`[Express] API Server is running on port ${port}`))
    })
  }
}
