import { randomUUID } from 'node:crypto';
import type { components } from './generated/types.js';

type SendEventsDto = components['schemas']['SendEventsDto'];
type EventInputDto = components['schemas']['EventInputDto'];
type EventUserDto = components['schemas']['EventUserDto'];
type EventClickIdsDto = components['schemas']['EventClickIdsDto'];
type EventConsentDto = components['schemas']['EventConsentDto'];
type SendEventsResponseDto = components['schemas']['SendEventsResponseDto'];

export type TrackClickIds = EventClickIdsDto;

type DirectUserField = Exclude<keyof EventUserDto, 'clickIds'>;

export interface TrackUser
  extends Omit<EventUserDto, 'clickIds'>,
    TrackClickIds {
  /** Shorthand alias mapped to `ipAddress`. */
  ip?: string;
  /** Optional extra click identifiers merged with top-level click ID fields. */
  clickIds?: TrackClickIds;
}

export interface TrackOptions {
  profileId: SendEventsDto['profileId'];
  eventId?: string;
  orderId?: string;
  eventTime?: Date | number;
  value?: EventInputDto['value'];
  currency?: EventInputDto['currency'];
  user?: TrackUser;
  items?: EventInputDto['items'];
  sourceUrl?: EventInputDto['sourceUrl'];
  campaign?: EventInputDto['campaign'];
  actionSource?: EventInputDto['actionSource'];
  consent?: EventConsentDto;
  destinations?: SendEventsDto['destinations'];
  /** Mapped to `platformData` on the event payload. */
  properties?: EventInputDto['platformData'];
  idempotencyKey?: string;
  signal?: AbortSignal;
}

export interface TrackResult {
  eventId: string;
  response: SendEventsResponseDto;
}

export interface BuiltTrackRequest {
  eventId: string;
  body: SendEventsDto;
  idempotencyKey: string | undefined;
  signal: AbortSignal | undefined;
}

const SHA256_HEX_RE = /^[0-9a-f]{64}$/i;
const MAX_UNIX_SECONDS = 1e11;

// Exhaustive maps derived from generated DTO keys so schema additions fail
// typecheck here instead of silently dropping fields at runtime.
const USER_FIELD_KEYS: Record<DirectUserField, true> = {
  city: true,
  country: true,
  dob: true,
  email: true,
  externalId: true,
  firstName: true,
  gender: true,
  ipAddress: true,
  lastName: true,
  leadId: true,
  phone: true,
  state: true,
  userAgent: true,
  visitorId: true,
  zip: true,
};

const CLICK_ID_KEYS: Record<keyof EventClickIdsDto, true> = {
  adct: true,
  adroll_fpc: true,
  alart: true,
  aleid: true,
  awc: true,
  axwrt: true,
  dclid: true,
  epik: true,
  fbc: true,
  fbp: true,
  gbraid: true,
  gclid: true,
  irclickid: true,
  li_fat_id: true,
  msclkid: true,
  ndclid: true,
  ob_click_id: true,
  qclid: true,
  rdt_cid: true,
  rdt_uuid: true,
  sccid: true,
  scid: true,
  tblci: true,
  tdid: true,
  ttclid: true,
  ttp: true,
  twclid: true,
  uid2: true,
  uid2Token: true,
  wbraid: true,
};

function resolveEventTime(eventTime: Date | number | undefined): number {
  if (eventTime === undefined) return Math.floor(Date.now() / 1000);
  if (eventTime instanceof Date) {
    const ms = eventTime.getTime();
    if (Number.isNaN(ms)) {
      throw new TypeError('eventTime must be a valid Date.');
    }
    return Math.floor(ms / 1000);
  }
  if (typeof eventTime !== 'number' || !Number.isFinite(eventTime)) {
    throw new TypeError(
      'eventTime must be a finite Unix timestamp in seconds or a Date.',
    );
  }
  if (eventTime > MAX_UNIX_SECONDS) {
    throw new TypeError(
      'eventTime exceeds 1e11 and looks like milliseconds. Pass Unix seconds or a Date instance.',
    );
  }
  return Math.floor(eventTime);
}

function buildEventUser(user: TrackUser | undefined): EventUserDto {
  if (!user) return {};

  if (typeof user.email === 'string' && SHA256_HEX_RE.test(user.email.trim())) {
    throw new TypeError(
      'user.email looks like a 64-character SHA-256 hex digest. Pass the raw email; Zumpo normalizes and hashes identifiers per platform.',
    );
  }
  if (typeof user.phone === 'string' && SHA256_HEX_RE.test(user.phone.trim())) {
    throw new TypeError(
      'user.phone looks like a 64-character SHA-256 hex digest. Pass the raw phone number; Zumpo normalizes and hashes identifiers per platform.',
    );
  }

  const result: EventUserDto = {};

  for (const key of Object.keys(USER_FIELD_KEYS) as DirectUserField[]) {
    const value = user[key];
    if (value !== undefined) result[key] = value;
  }

  if (result.ipAddress === undefined && user.ip !== undefined) {
    result.ipAddress = user.ip;
  }

  const clickIds: Record<string, string> = {};
  if (user.clickIds) {
    for (const [key, value] of Object.entries(user.clickIds)) {
      if (value !== undefined) clickIds[key] = value;
    }
  }
  for (const key of Object.keys(CLICK_ID_KEYS) as Array<keyof EventClickIdsDto>) {
    const value = user[key];
    if (value !== undefined) clickIds[key] = value;
  }

  if (Object.keys(clickIds).length > 0) {
    result.clickIds = clickIds as EventClickIdsDto;
  }

  return result;
}

export function buildTrackRequest(
  eventName: string,
  options: TrackOptions,
): BuiltTrackRequest {
  if (typeof eventName !== 'string' || eventName.trim() === '') {
    throw new TypeError('eventName must be a non-empty string.');
  }
  if (
    !options ||
    typeof options.profileId !== 'string' ||
    options.profileId.trim() === ''
  ) {
    throw new TypeError('profileId must be a non-empty string.');
  }

  const eventTime = resolveEventTime(options.eventTime);
  const user = buildEventUser(options.user);
  const eventId = options.eventId ?? options.orderId ?? randomUUID();

  const event: EventInputDto = {
    eventName: eventName.trim(),
    eventId,
    eventTime,
    user,
  };
  if (options.value !== undefined) event.value = options.value;
  if (options.currency !== undefined) event.currency = options.currency;
  if (options.items !== undefined) event.items = options.items;
  if (options.sourceUrl !== undefined) event.sourceUrl = options.sourceUrl;
  if (options.campaign !== undefined) event.campaign = options.campaign;
  if (options.actionSource !== undefined) event.actionSource = options.actionSource;
  if (options.consent !== undefined) event.consent = options.consent;
  if (options.properties !== undefined) event.platformData = options.properties;

  const body: SendEventsDto = {
    profileId: options.profileId.trim(),
    events: [event],
  };
  if (options.destinations !== undefined) body.destinations = options.destinations;

  return {
    eventId,
    body,
    idempotencyKey: options.idempotencyKey,
    signal: options.signal,
  };
}
