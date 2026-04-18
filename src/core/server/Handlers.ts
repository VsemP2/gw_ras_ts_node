import { Request, Response, NextFunction } from 'express'
import colors from 'ansi-colors'

export class Handlers {
  // Обработка 404
  public static catchNotFound(req: Request, res: Response) {
    console.log(colors.yellow(`[404] Not Found: ${req.method} ${req.url}`))
    res.status(404).json({
      error: 'Not Found',
      message: `Путь ${req.url} не существует в системе RAS`
    })
  }

  // Глобальный обработчик ошибок
  public static handleError(err: any, req: Request, res: Response, next: NextFunction) {
    console.error(colors.red(`[Error]`), err.stack)
    
    res.status(err.status || 500).json({
      error: 'Server Error',
      message: err.message || 'Внутренняя ошибка сервера'
    })
  }
}
