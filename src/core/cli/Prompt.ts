import { MigrationService } from '@/core/orm/MigrationService';
import { ReferenceSimpleValueModel } from '@/modules/ras/gw_reference_simple_value';
import { RasAccessControlModel } from '@/modules/ras/ras_access_control';
import { RasNavigationManifestModel } from '@/modules/ras/ras_navigation_manifest';
import { ReferenceNavBlueprintModel } from '@/modules/ras/gw_nav_blueprint';
import { LvlOrganisationModel } from '@/modules/gw/lvl_organisation';
import { SeedService } from '@/core/orm/SeedService'
import { BackupService } from '@/core/orm/BackupService';
import knex from '@/db/knex';


import readline from 'node:readline'
import colors from 'ansi-colors'
import { mode } from '@/settings/env'

export class RasPrompt {
  private rl: readline.Interface

  constructor() {
    this.rl = readline.createInterface({
      input: process.stdin,
      output: process.stdout,
      terminal: false,
      prompt: this.getPromptText()
    })
  }

  private getPromptText(): string {
    return `GW_RAS${colors.grey(` (${mode})`)} => `
  }

  public start() {
    console.log(colors.yellow('\n\t***** RAS Interactive CLI Ready *****\n'))
    
    this.rl.prompt()

    this.rl.on('line', async (line) => {
      const input = line.trim().toLowerCase()

      switch (input) {
        case 'rs':
        case 'restart':
          console.log(colors.magenta('🔄 Restarting RAS server...'));
          // Посылаем сигнал SIGUSR2 - это стандартный сигнал для перезагрузки nodemon
          process.kill(process.pid, 'SIGUSR2'); 
          break
        case 'write':
          // Для теста пока фиксированная ветка 'init', потом добавим выбор как в prompt_data
          await BackupService.dumpConfigToSeeds('init');
          break;

        case 'drop':
          console.log(colors.red('🧨 Rolling back all migrations...'));
          const tablesToDrop = [
            'ras_navigation_manifest', // Удаляем в порядке зависимости (сначала те, где FK)
            'lvl_organisation',
            'ras_access_control',
            'gw_reference_simple_value',
            'gw_nav_blueprint'
          ];

          for (const table of tablesToDrop) {
            await knex.schema.dropTableIfExists(table);
          }

          console.log(colors.yellow('DB is clean.'));
          break;          
          
        case 'make':
          console.log(colors.cyan('🚀 Starting migrations...'));
          
          // Список всех системных моделей ядра
          const coreModels = [
            ReferenceSimpleValueModel,
            RasAccessControlModel, // права доступа
            LvlOrganisationModel,
            RasNavigationManifestModel,
            ReferenceNavBlueprintModel
          ];

          for (const model of coreModels) {
            await MigrationService.createTable(model);
          }

          console.log(colors.cyan('✅ All migrations processed.'));
          break;         
        case 'seed':
          console.log(colors.yellow('🌱 Starting seeding process...'))
          // Пока 'init' и массив таблиц вручную для теста. 
          // Позже автоматический выбор веток, как старом проекте.
          const tablesToSeed = [
            'gw_reference_simple_value', 
            'ras_access_control',
            'lvl_organisation',
            'ras_navigation_manifest',
            'gw_nav_blueprint'
          ];
          await SeedService.installBranch('init', tablesToSeed);
          console.log(colors.cyan('✅ Seeding finished.'));
          break;
        case 'help':
        case 'h':
          this.showHelp()
          break
        case 'state':
          console.log(colors.cyan('[State] Core is running, DB connection pending...'))
          break
        case 'clear':
          console.clear()
          break
        case 'exit':
          console.log(colors.yellow('Shutting down...'))
          process.exit(0)
        default:
          if (input) console.log(colors.red(`Unknown command: ${input}`))
          break
      }
      this.rl.prompt()
    })
  }

  private showHelp() {
    console.log(`
    ${colors.bold('Available commands:')}
    rs, restart - Force restart server
    help, h     - Show this help
    write       - Dump current DB state to seeds (for backup or new branch)
    drop        - Drop all tables (use with caution, no confirmation)
    make        - Run migrations (currently only ReferenceSimpleValueModel)
    seed        - Populate tables with initial data
    state       - Current system status
    clear       - Clear console
    exit        - Shutdown server
    `)
  }
}
