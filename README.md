# botpress-integration-foxapis

Botpress integration for [FoxAPIs](https://foxapis.com/docs?ref=gh-botpress): find a work email, enrich a person, list SEC Form D raises, list US WARN layoff notices, list Form 8-K executive changes. The user pastes their own FoxAPIs key in the integration settings.

## Build and test

```
npm install
npx vitest --run     # 5 tests, HTTP mocked
npx tsc --noEmit
npx bp build         # Botpress CLI 7.x needs Node 22 or newer
```

## Publish to the Botpress Hub

Needs a Botpress workspace login (not stored here).

1. `npx bp login`, choose the workspace.
2. `npx bp deploy` (the integration is private to the workspace until made public).
3. Hub review, per https://botpress.com/docs/integrations/sdk/integration/publish-your-integration-on-botpress-hub/: display information set, configuration asks for the key, an example bot that uses the integration, then send it to the Hub team for approval. The title must not contain "Botpress" and the icon must not use the Botpress logo.

MIT licence.

---

Part of the Fox family, made by one developer: [FoxAPIs](https://foxapis.com), [FoxPlug](https://foxplug.com/?utm_source=github&utm_medium=readme&utm_campaign=botpress-integration-foxapis), [GetFoxChat](https://getfoxchat.com/?utm_source=github&utm_medium=readme&utm_campaign=botpress-integration-foxapis) and [MentionFox](https://mentionfox.com/?utm_source=github&utm_medium=readme&utm_campaign=botpress-integration-foxapis). Every product is listed at https://github.com/OsakaSaul/OsakaSaul .
