import { z, IntegrationDefinition } from '@botpress/sdk'

const records = z.array(z.record(z.any())).title('Records').describe('Records returned by FoxAPIs')

export default new IntegrationDefinition({
  name: 'foxapis/foxapis',
  version: '0.1.0',
  title: 'FoxAPIs',
  description: 'Sourced records on people, companies, funding, layoffs and executive changes',
  readme: 'hub.md',
  icon: 'icon.svg',
  configuration: {
    schema: z.object({
      apiKey: z
        .string()
        .min(1, 'API key is required')
        .title('API key')
        .describe('Your FoxAPIs API key. A key with free starting credits: https://foxapis.com/trial/?ref=botpress'),
    }),
  },
  actions: {
    findWorkEmail: {
      title: 'Find work email',
      description: 'Find the best work email for a person at a company website. Charged only when an email is found',
      input: {
        schema: z.object({
          website: z.string().title('Company website').describe('Company website or domain, for example example.com'),
          name: z.string().optional().title('Full name').describe('Full name of the person, when known'),
        }),
      },
      output: {
        schema: z.object({
          result: z.record(z.any()).title('Result').describe('Email and verification status as FoxAPIs returns them'),
        }),
      },
    },
    enrichPerson: {
      title: 'Enrich person',
      description: 'Resolve a named person to sourced identity and contact fields',
      input: {
        schema: z.object({
          name: z.string().title('Full name').describe('Full name of the person'),
          company: z.string().optional().title('Company').describe('Their company, if known'),
          title: z.string().optional().title('Job title').describe('Their job title, if known'),
          linkedinUrl: z.string().optional().title('LinkedIn URL').describe('LinkedIn profile address, if known'),
          domain: z.string().optional().title('Company domain').describe('Company web domain, if known'),
        }),
      },
      output: {
        schema: z.object({
          result: z.record(z.any()).title('Result').describe('Person record as FoxAPIs returns it'),
        }),
      },
    },
    listPrivateRaises: {
      title: 'List Form D raises',
      description: 'List SEC Form D private-placement raises, filtered by state, industry, amount and filing date',
      input: {
        schema: z.object({
          state: z.string().optional().title('State').describe('Two-letter US state code'),
          industry: z.string().optional().title('Industry').describe('Industry group text'),
          minimumAmount: z.number().optional().title('Minimum amount').describe('Smallest offering amount in US dollars'),
          filedFrom: z.string().optional().title('Filed from').describe('Filed on or after this date (YYYY-MM-DD)'),
          filedTo: z.string().optional().title('Filed to').describe('Filed on or before this date (YYYY-MM-DD)'),
          limit: z.number().optional().title('Limit').describe('Most records to return; each returned record is charged'),
        }),
      },
      output: { schema: z.object({ records }) },
    },
    listLayoffNotices: {
      title: 'List layoff notices',
      description: 'List US WARN-notice layoff records, filtered by company, state, date and affected employees',
      input: {
        schema: z.object({
          company: z.string().optional().title('Company').describe('Company name words'),
          state: z.string().optional().title('State').describe('Two-letter US state code'),
          noticesFrom: z.string().optional().title('Notices from').describe('Notices on or after this date (YYYY-MM-DD)'),
          noticesTo: z.string().optional().title('Notices to').describe('Notices on or before this date (YYYY-MM-DD)'),
          minimumEmployees: z.number().optional().title('Minimum employees').describe('Smallest number of affected employees'),
          limit: z.number().optional().title('Limit').describe('Most records to return; each returned record is charged'),
        }),
      },
      output: { schema: z.object({ records }) },
    },
    listExecutiveChanges: {
      title: 'List executive changes',
      description: 'Executive appointments and departures reported on SEC Form 8-K Item 5.02, newest first',
      input: {
        schema: z.object({
          company: z.string().optional().title('Company').describe('Words from the company name'),
          person: z.string().optional().title('Person').describe('First and last name of the person'),
          cik: z.number().optional().title('CIK').describe('SEC CIK number'),
          filedFrom: z.string().optional().title('Filed from').describe('Filed on or after this date (YYYY-MM-DD)'),
          filedTo: z.string().optional().title('Filed to').describe('Filed on or before this date (YYYY-MM-DD)'),
          pageSize: z.number().optional().title('Page size').describe('Most filings to return; each returned filing is charged'),
        }),
      },
      output: { schema: z.object({ records }) },
    },
  },
})
