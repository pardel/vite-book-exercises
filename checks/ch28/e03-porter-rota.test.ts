import { writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, test } from 'vitest'
import { clean, exercise, signal } from '../support/rail'
import { buildHandbook, copyOf } from '../support/handbook'

const dir = exercise('ch28/e03-porter-rota')

/** Start `vitepress dev` on a copy, and read the rota the page would get. */
async function withRota(fn: (rota: () => Promise<string>, folder: string) => Promise<void>) {
  const { createServer } = await import('vitepress')
  const copy = copyOf(dir)
  const server = await createServer(copy, { port: 0 })
  server.config.logger.info = () => {}
  try {
    await fn(async () => (await server.environments.client.transformRequest('/rota.data.ts'))?.code ?? '', copy)
  } finally {
    await server.close()
    clean(copy)
  }
}

/**
 * Write a file, then ask again until `ok`, for up to fifteen seconds: the file
 * watcher takes a moment, and longer on a busy machine, such as CI running
 * every check. The file is written again every second, because a write made
 * before the watcher has finished starting is never seen.
 */
async function eventually(
  file: string,
  text: string,
  read: () => Promise<string>,
  ok: (code: string) => boolean,
): Promise<string> {
  let code = ''
  for (let i = 0; i < 150; i++) {
    if (i % 10 === 0) writeFileSync(file, text)
    await new Promise((done) => setTimeout(done, 100))
    code = await read()
    if (ok(code)) break
  }
  return code
}

describe('28.3 The rota', () => {
  test('the rota page lists the weekend', async () => {
    const book = await buildHandbook(dir)
    signal(!book.error, `vitepress build failed: ${book.error?.slice(0, 400)}`)
    const html = book.page('rota.html')
    signal(html.includes('Saturday') && html.includes('Priya'), 'rota.html does not list Saturday and Sunday')
  })

  test('a change to a day shows without restarting the dev server', async () => {
    await withRota(async (rota, folder) => {
      signal((await rota()).includes('Wilf'), 'the rota data does not have Wilf on Saturday to begin with')
      const saturday = '{ "day": "Saturday", "guard": "Edie", "booking": "Margaret", "platform": ["Tomasz", "Ada"] }\n'
      const after = await eventually(join(folder, 'rota/1-saturday.json'), saturday, rota, (code) => code.includes('Margaret'))
      signal(after.includes('Margaret'), "the coordinator changed Saturday's booking clerk to Margaret, and the dev server still serves the old rota: VitePress only reloads a loader's data when a file it watches changes")
    })
  })

  test('a new day shows without restarting the dev server', async () => {
    await withRota(async (rota, folder) => {
      await rota()
      const monday = '{ "day": "Monday", "guard": "Ada", "booking": "Wilf", "platform": [] }\n'
      const after = await eventually(join(folder, 'rota/3-monday.json'), monday, rota, (code) => code.includes('Monday'))
      signal(after.includes('Monday'), 'the coordinator added Monday, and the dev server still serves the old rota')
    })
  })
})
