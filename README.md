# @zumpo/sdk

Official Node.js and TypeScript SDK for the [Zumpo](https://zumpo.io) social publishing, inbox, analytics, ads, and conversion events API.

> **Pricing note:** Your first 2 connected accounts are free permanently. Live X (Twitter) publishing is billed separately.

## Install

```bash
npm install @zumpo/sdk
```

Requires Node.js 22 or newer. The package ships both ESM (`import`) and CommonJS (`require`) builds with zero runtime dependencies, using Node's built-in `fetch`. TypeScript users need `@types/node` (or the DOM lib) in their project because the declarations reference the global `AbortSignal` and `Response` types.

## Quickstart

```ts
import { ZumpoClient, type Schemas } from '@zumpo/sdk';

const zumpo = new ZumpoClient({ apiKey: process.env.ZUMPO_API_KEY });

const profile = await zumpo.request<Schemas['ProfileDto']>('createProfile', {
  body: { name: 'Acme Corp', timezone: 'Europe/Istanbul' },
});

for await (const p of zumpo.paginate<Schemas['ProfileDto']>('listProfiles')) {
  console.log(p.id, p.name);
}
```

Full documentation: https://docs.zumpo.io

## Authenticate

Provide exactly one credential per client — an API key (`sk_...`) **or** a session token. Passing both is rejected at construction time, because the server treats ambiguous credentials as `400 ambiguous_credentials`.

```ts
import { ZumpoClient } from '@zumpo/sdk';

// Reads ZUMPO_API_KEY automatically if apiKey is omitted.
const zumpo = new ZumpoClient({ apiKey: process.env.ZUMPO_API_KEY });
```

Webhook-management operations (`/v1/webhooks/**`) require a team-wide API key (or a key covering every profile in the workspace). A narrower profile-scoped key is rejected with `403 scope_not_allowed`, because webhook endpoints receive workspace-wide events and cannot enforce a single-profile boundary. The generated `OPERATIONS` metadata exposes this as `apiKeyScope: 'full-profile-coverage'` on those operations.

## Call an operation

Every operation in the API is inventoried by its `operationId` in `OPERATIONS`, generated from the Zumpo OpenAPI specification. You can call operations either via typed resource namespaces (`zumpo.profiles.listProfiles()`, `zumpo.posts.createPost(...)`) or via the generic `request` method.

```ts
import type { Schemas } from '@zumpo/sdk';

const profile = await zumpo.request<Schemas['ProfileDto']>('createProfile', {
  body: { name: 'Acme Corp', timezone: 'Europe/Istanbul' },
});

const one = await zumpo.request<Schemas['ProfileDto']>('getProfile', {
  path: { profileId: profile.id },
});

const pin = await zumpo.request<Schemas['CreatePostResponseDto']>('createPost', {
  body: {
    content: 'A typed Pinterest Pin',
    publishNow: true,
    platforms: [{
      platform: 'pinterest',
      accountId: 'a1b2c3d4e5f6a7b8c9d0e1f2',
      options: { boardId: '200000000000000001' },
    }],
  },
});

const location = await zumpo.request<
  Schemas['GoogleBusinessLocationDetailsResponseDto']
>('getGoogleBusinessLocationDetails', {
  path: { accountId: 'a1b2c3d4e5f6a7b8c9d0e1f2' },
  query: { readMask: 'title,regularHours,profile,websiteUri' },
});

await zumpo.request<Schemas['GoogleBusinessLocationUpdateResponseDto']>(
  'updateGoogleBusinessLocationDetails',
  {
    path: { accountId: 'a1b2c3d4e5f6a7b8c9d0e1f2' },
    body: {
      updateMask: 'profile.description,websiteUri',
      profile: { description: 'Freshly roasted coffee every day.' },
      websiteUri: location.websiteUri ?? 'https://example.com',
    },
  },
);

const foodMenus = await zumpo.request<
  Schemas['GoogleBusinessFoodMenusResponseDto']
>('getGoogleBusinessFoodMenus', {
  path: { accountId: 'a1b2c3d4e5f6a7b8c9d0e1f2' },
});

const templates = await zumpo.request<Schemas['WhatsAppTemplateListDto']>(
  'getWhatsAppTemplates',
  {
    query: {
      accountId: 'a1b2c3d4e5f6a7b8c9d0e1f2',
      limit: 50,
    },
  },
);

const createdTemplate = await zumpo.request<
  Schemas['WhatsAppTemplateCreateResultDto']
>('createWhatsAppTemplate', {
  body: {
    accountId: 'a1b2c3d4e5f6a7b8c9d0e1f2',
    name: 'order_ready',
    category: 'UTILITY',
    language: 'en',
    components: [{
      type: 'BODY',
      text: 'Your order {{1}} is ready.',
      example: { body_text: [['A-123']] },
    }],
  },
});

await zumpo.request<Schemas['WhatsAppTemplateDeleteResultDto']>(
  'deleteWhatsAppTemplate',
  {
    path: { templateName: templates.templates[0]!.name },
    query: {
      accountId: 'a1b2c3d4e5f6a7b8c9d0e1f2',
      templateId: templates.templates[0]!.id,
    },
  },
);
```

Google Business `locationId`, when supplied, targets another location accessible to the same connected Google account; it cannot cross that provider-account boundary. Location updates are exact desired-state writes: a field named by `updateMask` but omitted from the body is cleared, while a field present outside the mask is rejected. Food-menu updates similarly replace the complete `menus` collection atomically; passing an empty array intentionally clears it.

WhatsApp template deletion deliberately requires both the canonical name and the language-specific Meta template id. Name-only deletion is not exposed because Meta would remove every language variant sharing that name. Template creation is dispatched at most once: if the result is ambiguous, reconcile `name + language` before attempting a manual retry.

The generic `T` in `request<T>(...)` describes only the response promise. The request body is selected independently from the generated `OperationRequestBodies` map by the literal `operationId`: required JSON bodies must be present, bodyless operations reject a body, and platform-specific fields such as Pinterest `options.boardId` are checked at the call site. You can name one of those option types directly as `OperationRequestOptions<'createPost'>` when building request options outside the call.

Multipart and raw-binary operations keep an `unknown` entry in `OperationRequestBodies` and are excluded from generic JSON `request` calls. Dynamic callers that bypass the type boundary receive a `TypeError` before `fetch`.

When choosing a posting hour, check the [Instagram follower activity limits](https://docs.zumpo.io/reference/getInstagramOnlineFollowers) before interpreting gaps in the data. To compare acquisition channels over time, use [buyer cohorts](https://docs.zumpo.io/reference/getLtvCohorts) grouped by first purchase month.

For a connected Reddit account, [read the feed](https://docs.zumpo.io/reference/getRedditFeed) and keep the pagination cursor. For WhatsApp, [list phone numbers](https://docs.zumpo.io/reference/getWhatsAppPhoneNumbers) by profile and status before choosing a sender. When you [cancel a scheduled email](https://docs.zumpo.io/reference/cancelScheduledEmail), handle HTTP 409 separately. The message may already be sending.

## Pagination

`paginate` follows the cursor automatically and yields rows one at a time. Its operation id is the generated `PaginatedOperationId` subset: only bodyless `GET` operations that expose a `cursor` query parameter are callable. Mutations and single-resource GETs are rejected by TypeScript; dynamic bypass attempts receive a `TypeError` before `fetch`.

```ts
for await (const profile of zumpo.paginate<Schemas['ProfileDto']>('listProfiles', {
  query: { limit: 50 },
})) {
  console.log(profile.name);
}
```

## Idempotency

Every non-`GET` request gets an `Idempotency-Key` automatically. The same key is reused across retries — that is what makes retrying a write safe. Pass your own when you want to retry across process restarts:

```ts
await zumpo.request('createPost', {
  body: { /* ... */ },
  idempotencyKey: `post-${yourJobId}`,
});
```

## Errors

```ts
import { ZumpoApiError, ZumpoConnectionError } from '@zumpo/sdk';

try {
  await zumpo.request('createProfile', { body: { name: '', timezone: 'UTC' } });
} catch (error) {
  if (error instanceof ZumpoApiError) {
    console.error(error.status, error.code, error.requestId);
  } else if (error instanceof ZumpoConnectionError) {
    // The API was never reached.
  }
}
```

`429` and `5xx` responses are retried automatically (honoring `Retry-After`); `4xx` responses are not retried.

## Webhooks

Verify with the **raw** request body. A body that has been parsed and re-serialized may reorder keys or change whitespace, and the signature will not match — this is the most common integration mistake.

```ts
import { constructWebhookEvent, ZumpoSignatureError } from '@zumpo/sdk';

app.post('/webhooks/zumpo', (req, res) => {
  try {
    const event = constructWebhookEvent({
      rawBody: req.rawBody,
      headers: req.headers,
      secret: process.env.ZUMPO_WEBHOOK_SECRET!,
    });
    // handle event.type
    res.status(200).end();
  } catch (error) {
    if (error instanceof ZumpoSignatureError) return res.status(400).end();
    throw error;
  }
});
```

Signatures are `HMAC-SHA256(timestamp + "." + rawBody)` in lowercase hex, with a five-minute tolerance window checked in **both** directions.

## Development

```bash
npm install
npm run typecheck
npm run build
npm test
```

## License

[MIT](./LICENSE)
