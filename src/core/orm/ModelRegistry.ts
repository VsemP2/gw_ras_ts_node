import { ReferenceSimpleValueModel } from '@/modules/ras/gw_reference_simple_value';
import { ReferenceNavBlueprintModel } from '@/modules/ras/gw_nav_blueprint';

export const modelRegistry: Record<string, any> = {
  'gw_reference_simple_value': ReferenceSimpleValueModel,
  'gw_nav_blueprint': ReferenceNavBlueprintModel
  // Сюда добавляем новые модели (Organizations, и т.д.)
};
