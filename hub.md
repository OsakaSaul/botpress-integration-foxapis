# FoxAPIs

Sourced records on people, companies, funding, layoffs and executive changes, from [FoxAPIs](https://foxapis.com/docs).

Source code: https://github.com/OsakaSaul/botpress-integration-foxapis

## Actions

- **Find work email**: the best work email for a person at a company website, with verification status. Charged only when an email is found.
- **Enrich person**: identity and contact fields for a named person.
- **List Form D raises**: SEC Form D private-placement raises, filtered by state, industry, amount and filing date.
- **List layoff notices**: US WARN-notice layoff records.
- **List executive changes**: executive appointments and departures from Form 8-K Item 5.02.

## Configuration

Paste your FoxAPIs API key in the integration settings. A key with free starting credits: https://foxapis.com/trial/?ref=botpress . The key is checked when the integration is added. Each action spends credits from the account of the key; prices are at https://foxapis.com/pricing .

## Limitations

Every action is a single request; list actions return at most the number of records you set as the limit.
