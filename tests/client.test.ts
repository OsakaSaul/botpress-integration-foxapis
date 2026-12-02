import { describe, expect, it, vi, beforeEach } from 'vitest'
import { FoxAPIsClient, toRecords } from '../src/client'

const reply = (body: unknown, status = 200) => ({
  ok: status < 400,
  status,
  text: async () => JSON.stringify(body),
})

describe('FoxAPIsClient', () => {
  const fetchMock = vi.fn()
  beforeEach(() => {
    fetchMock.mockReset()
    vi.stubGlobal('fetch', fetchMock)
  })

  it('posts with the bearer key and drops empty fields', async () => {
    fetchMock.mockResolvedValue(reply({ email: 'a@example.com' }))
    await new FoxAPIsClient('demo').post('/v1/find_email', { website: 'example.com', name: undefined })
    const [url, init] = fetchMock.mock.calls[0]
    expect(url).toBe('https://api.foxapis.com/v1/find_email')
    expect(init.headers.Authorization).toBe('Bearer demo')
    expect(JSON.parse(init.body)).toEqual({ website: 'example.com' })
  })

  it('puts only filled filters in the query string', async () => {
    fetchMock.mockResolvedValue(reply({ records: [] }))
    await new FoxAPIsClient('demo').get('/v1/layoffs/list', { company: 'Acme', state: '', limit: 5 })
    expect(fetchMock.mock.calls[0][0]).toBe('https://api.foxapis.com/v1/layoffs/list?company=Acme&limit=5')
  })

  it('raises the API status in the error', async () => {
    fetchMock.mockResolvedValue(reply({ detail: 'no credits' }, 402))
    await expect(new FoxAPIsClient('demo').get('/v1/layoffs/list', {})).rejects.toThrow('402')
  })
})

describe('toRecords', () => {
  it('reads a list under a known key', () => {
    expect(toRecords({ records: [{ a: 1 }] })).toEqual([{ a: 1 }])
  })
  it('wraps a single object and ignores other values', () => {
    expect(toRecords({ email: 'a@example.com' })).toEqual([{ email: 'a@example.com' }])
    expect(toRecords('text')).toEqual([])
  })
})
