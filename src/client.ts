const BASE_URL = 'https://api.foxapis.com'

export type Params = Record<string, string | number | undefined>

export class FoxAPIsClient {
  public constructor(
    private readonly _apiKey: string,
    private readonly _baseUrl: string = BASE_URL
  ) {}

  public async post(path: string, body: Record<string, unknown>): Promise<unknown> {
    return this._request('POST', path, clean(body))
  }

  public async get(path: string, query: Params): Promise<unknown> {
    const search = new URLSearchParams()
    for (const [key, value] of Object.entries(query)) {
      if (value !== undefined && value !== '') search.append(key, String(value))
    }
    const qs = search.toString()
    return this._request('GET', qs ? `${path}?${qs}` : path)
  }

  private async _request(method: 'GET' | 'POST', path: string, body?: Record<string, unknown>): Promise<unknown> {
    const response = await fetch(`${this._baseUrl}${path}`, {
      method,
      headers: {
        Authorization: `Bearer ${this._apiKey}`,
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: body ? JSON.stringify(body) : undefined,
    })
    const text = await response.text()
    if (!response.ok) {
      throw new Error(`FoxAPIs answered ${response.status}: ${text.slice(0, 300)}`)
    }
    return text ? JSON.parse(text) : null
  }
}

export const toRecords = (answer: unknown): Record<string, unknown>[] => {
  const isRecord = (value: unknown): value is Record<string, unknown> =>
    typeof value === 'object' && value !== null && !Array.isArray(value)
  if (Array.isArray(answer)) return answer.filter(isRecord)
  if (!isRecord(answer)) return []
  for (const key of ['records', 'results', 'items', 'data', 'filings', 'raises']) {
    const value = answer[key]
    if (Array.isArray(value)) return value.filter(isRecord)
  }
  return [answer]
}

const clean = (body: Record<string, unknown>): Record<string, unknown> =>
  Object.fromEntries(Object.entries(body).filter(([, value]) => value !== undefined && value !== ''))
