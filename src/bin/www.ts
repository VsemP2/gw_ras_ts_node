import net from 'node:net'
import { port, mode } from '@/settings/env'
import colors from 'ansi-colors'
import { RasPrompt } from '@/core/cli/Prompt'
import { RasServer } from '@/core/server/App'

function isPortTaken(port: number): Promise<boolean> {
  return new Promise((resolve) => {
    const tester = net.createServer()
      .once('error', (err: any) => {
        if (err.code === 'EADDRINUSE') resolve(true)
        else resolve(false)
      })
      .once('listening', () => {
        tester.once('close', () => resolve(false)).close()
      })
      .listen(port)
  })
}

async function bootstrap() {
  console.log(colors.cyan(`[RAS] Starting in ${mode} mode...`))

  const busy = await isPortTaken(port)
  if (busy) {
    console.error(colors.red(`[Error] Port ${port} is already in use!`))
    process.exit(1)
  }

  // 1. Запуск API
  const server = new RasServer()
  server.listen()

  // 2. Запуск консоли управления
  const prompt = new RasPrompt()
  prompt.start()

  console.log(colors.green(`[RAS] Ready to accept connections on port ${port}`))
}

bootstrap().catch(err => {
  console.error(colors.red('[Fatal] Startup error:'), err)
})
