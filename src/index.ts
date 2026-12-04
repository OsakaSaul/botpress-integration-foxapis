import { RuntimeError } from '@botpress/sdk'
import { FoxAPIsClient, toRecords } from './client'
import * as bp from '.botpress'

const run = async <T>(action: () => Promise<T>): Promise<T> => {
  try {
    return await action()
  } catch (error) {
    throw new RuntimeError(error instanceof Error ? error.message : String(error))
  }
}

export default new bp.Integration({
  register: async ({ ctx }) => run(() => new FoxAPIsClient(ctx.configuration.apiKey).checkKey()),
  unregister: async () => {},
  actions: {
    findWorkEmail: async ({ ctx, input }) =>
      run(async () => {
        const answer = await new FoxAPIsClient(ctx.configuration.apiKey).post('/v1/find_email', {
          website: input.website,
          name: input.name,
        })
        return { result: toRecords(answer)[0] ?? {} }
      }),
    enrichPerson: async ({ ctx, input }) =>
      run(async () => {
        const answer = await new FoxAPIsClient(ctx.configuration.apiKey).post('/v1/enrich_person', {
          name: input.name,
          company: input.company,
          title: input.title,
          linkedin_url: input.linkedinUrl,
          domain: input.domain,
          mode: 'light',
        })
        return { result: toRecords(answer)[0] ?? {} }
      }),
    listPrivateRaises: async ({ ctx, input }) =>
      run(async () => {
        const answer = await new FoxAPIsClient(ctx.configuration.apiKey).get('/v1/raises/form-d/list', {
          state: input.state,
          industry: input.industry,
          amount_min: input.minimumAmount,
          date_from: input.filedFrom,
          date_to: input.filedTo,
          limit: input.limit ?? 10,
        })
        return { records: toRecords(answer) }
      }),
    listLayoffNotices: async ({ ctx, input }) =>
      run(async () => {
        const answer = await new FoxAPIsClient(ctx.configuration.apiKey).get('/v1/layoffs/list', {
          company: input.company,
          state: input.state,
          date_from: input.noticesFrom,
          date_to: input.noticesTo,
          min_employees: input.minimumEmployees,
          limit: input.limit ?? 10,
        })
        return { records: toRecords(answer) }
      }),
    listExecutiveChanges: async ({ ctx, input }) =>
      run(async () => {
        const answer = await new FoxAPIsClient(ctx.configuration.apiKey).post('/v1/executive_changes', {
          company: input.company,
          person: input.person,
          cik: input.cik,
          filed_from: input.filedFrom,
          filed_to: input.filedTo,
          page_size: input.pageSize ?? 10,
        })
        return { records: toRecords(answer) }
      }),
  },
  channels: {},
  handler: async () => {},
})
