import { describe, expect, it } from 'vitest'
import { bindTestReaderLocale } from 'eigen-sdk/official/test-kernel'
import { setup } from './test-setup'
import { createReposTools } from './tools'

const person = (id: string) => ({ principal: { id, kind: 'human' as const, roles: ['admin'] }, requestId: 'r' })
const agent = { principal: { id: 'agent:1', kind: 'agent' as const, roles: ['agent'] }, requestId: 'r' }

describe('repos refusals in the reader’s language', () => {
  const copyMode = async () => {
    const t = setup()
    await t.connect()
    return createReposTools({ service: async () => t.service }).find((x) => x.name === 'repos.set_copy_mode')!
  }

  it('a German person reads the refusal in German, an English one in English', async () => {
    bindTestReaderLocale('en', { people: { ana: 'de' } })
    const tool = await copyMode()
    await expect(tool.handler(person('ana'), { repoId: 999, mode: 'docs' })).rejects.toThrow(
      'Dieses Repo ist nicht verbunden. repos.list zeigt die verbundenen.',
    )
    await expect(tool.handler(person('bob'), { repoId: 999, mode: 'docs' })).rejects.toThrow('That repo is not connected.')
  })

  it("an agent reads the company's language", async () => {
    bindTestReaderLocale('en', { company: 'de' })
    const tool = await copyMode()
    await expect(tool.handler(agent, { repoId: 999, mode: 'docs' })).rejects.toThrow('Dieses Repo ist nicht verbunden.')
  })
})
