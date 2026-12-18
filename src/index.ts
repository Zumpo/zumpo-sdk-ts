// @zumpo/sdk — zumpo API icin resmi Node.js istemcisi.
//
// Yuzey bilerek kucuktur: uretilmis tipler + ince bir runtime. Her cagri
// canonical API'ye gider; SDK'nin kendi is mantigi ya da paralel bir yolu
// YOKTUR.

export { ZumpoClient, ZumpoClient as Zumpo } from './client.js';
export { ZumpoClient as default } from './client.js';
export type {
  DownloadResponse,
  FetchLike,
  OperationRequestOptions,
  Page,
  RequestOptions,
  ResourceMethod,
  ResourcePaginateMethod,
  WaitForJobOptions,
  ZumpoClientOptions,
  ZumpoResourceApi,
} from './client.js';
export type {
  TrackClickIds,
  TrackOptions,
  TrackResult,
  TrackUser,
} from './track.js';
export { RESOURCE_OPERATIONS, RESOURCE_PAGINATED_OPERATIONS } from './generated/resources.js';
export type { ResourceName, ResourceOperationId } from './generated/resources.js';

export {
  ZumpoApiError,
  ZumpoConnectionError,
  ZumpoError,
  ZumpoJobError,
  ZumpoSignatureError,
} from './errors.js';
export type {
  ZumpoApiErrorFields,
  ZumpoJobErrorReason,
  ZumpoJobSnapshot,
  ZumpoJobStatus,
} from './errors.js';

export {
  WEBHOOK_EVENT_ID_HEADER,
  WEBHOOK_SIGNATURE_HEADER,
  WEBHOOK_TIMESTAMP_HEADER,
  constructWebhookEvent,
  verifyWebhookSignature,
} from './webhooks.js';
export type { ZumpoWebhookEvent } from './webhooks.js';

export { OPERATIONS } from './generated/operations.js';
export type {
  GetOperationId,
  OperationId,
  OperationMeta,
  OperationPaginatedItems,
  OperationRequestBodies,
  PaginatedOperationId,
} from './generated/operations.js';
export type { Schemas, components } from './generated/types.js';
