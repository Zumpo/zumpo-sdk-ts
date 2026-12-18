import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';

import { ZumpoApiError, toApiError } from '../src/errors.js';
import type { ZumpoApiErrorFields } from '../src/errors.js';
import type { components } from '../src/generated/types.js';

// SDK hata zarfi -> ZumpoApiError esleme kapisi.
//
// NEDEN AYRI DOSYA: client.test.ts istemcinin TELINI olcer (istek kurulumu,
// yeniden deneme, sayfalama) ve hatayi oradan yalnizca ucundan gorur. Buradaki
// iddialar `toApiError`in kendisine ait -- govde sozlesmeye uymadiginda ne
// olacagi dahil.
//
// OLCULDU (2026-08-18): bu dosya eklenmeden ONCE `ZumpoApiError`in yapicisinda
// `this.details = fields.details` satirini `= undefined` yapmak TAM SUITI
// yesil birakti (57/57). Yani yayinlanan bir alani cagirana acmamak icin hicbir
// detektor yoktu; asagidaki iddialar o boslugu kapatiyor.

const generatedTypes = fileURLToPath(new URL('../src/generated/types.ts', import.meta.url));

type Equal<Left, Right> =
  (<Value>() => Value extends Left ? 1 : 2) extends
  (<Value>() => Value extends Right ? 1 : 2)
    ? true
    : false;

describe('toApiError — details', () => {
  it('details tasiyan bir zarfta alani cagirana acar', () => {
    // Alanin tasidigi tek somut yuk: kismi basarisizlik defteri. Sekli
    // `ZumpoErrorInit.details` uzerinde yazili -- KENDI urettigimiz
    // tanimlayicilar, saglayici metni degil.
    const error = toApiError(409, {
      error: 'Ad set created, ad creation failed.',
      type: 'platform_error',
      code: 'ad_create_partial_failure',
      requestId: 'req_0123456789abcdef',
      details: {
        created: [{ kind: 'adSet', platformId: '120210000000000002' }],
      },
    });

    expect(error).toBeInstanceOf(ZumpoApiError);
    expect(error.details).toEqual({
      created: [{ kind: 'adSet', platformId: '120210000000000002' }],
    });
    // Ic ice yapiyi cagiran gercekten OKUYABILMELIDIR; yoksa alani acmanin
    // anlami yok (mesaja duz metin olarak gomulmus olurdu).
    const created = error.details?.['created'] as Array<{ platformId: string }>;
    expect(created[0]?.platformId).toBe('120210000000000002');
  });

  it('details tasimayan zarfta undefined kalir ve baska hicbir alan degismez', () => {
    const withDetails = {
      error: 'nope',
      type: 'permission_error',
      code: 'permission_denied',
      param: 'accountId',
      requestId: 'req_0123456789abcdef',
      docUrl: 'https://docs.zumpo.io/errors/permission_denied',
    };
    const bare = toApiError(403, withDetails);

    expect(bare.details).toBeUndefined();
    // Alanin EKLENMESI eskisini kirmamalidir: ayni govde, ayni cikti.
    expect({
      status: bare.status,
      type: bare.type,
      code: bare.code,
      message: bare.message,
      param: bare.param,
      requestId: bare.requestId,
      docUrl: bare.docUrl,
      retryAfterMs: bare.retryAfterMs,
      retryable: bare.retryable,
    }).toEqual({
      status: 403,
      type: 'permission_error',
      code: 'permission_denied',
      message: 'nope',
      param: 'accountId',
      requestId: 'req_0123456789abcdef',
      docUrl: 'https://docs.zumpo.io/errors/permission_denied',
      retryAfterMs: undefined,
      retryable: false,
    });
    // Ozellik VAR olmalidir (degeri undefined) -- `param`in kalibi. Sinifi
    // `Object.keys` ile gezen bir cagiran icin ikisi ayni sey degildir.
    expect('details' in bare).toBe(true);
  });

  it('sozlesmeye uymayan details ilkel/dizi/null degerlerde undefined a duser', () => {
    // Araya giren bir proxy ya da eski bir surum nesne OLMAYAN bir sey
    // koyabilir. `e.details` gorunurse cagiran anahtar okuyabilecegine
    // guvenmelidir; dizi ya da dize bu sozu tutmaz.
    for (const value of ['metin', 42, true, null, ['a'], [{ kind: 'adSet' }]]) {
      expect(toApiError(500, { error: 'x', details: value }).details).toBeUndefined();
    }
    // Bos nesne KABUL EDILIR: sunucu alani yoksa hic yazmiyor, ve var olmayan
    // bir "bos sayilir" kurali icat etmek davranis eklemek olurdu.
    expect(toApiError(500, { error: 'x', details: {} }).details).toEqual({});
    // Govdenin kendisi zarf bile olmasa alan yine undefined olur, patlamaz.
    expect(toApiError(502, '<html>502 Bad Gateway</html>').details).toBeUndefined();
  });
});

describe('details tipi uretilmis semaya baglidir', () => {
  // Compile-time type contract verified by `tsc --noEmit` alongside the runtime check below.
  it('ZumpoApiError.details uretilmis ZumpoErrorDto.details ile AYNI tiptir', () => {
    type Generated = components['schemas']['ZumpoErrorDto']['details'];
    const compileTimeProof: [
      Equal<ZumpoApiError['details'], Generated>,
      Equal<ZumpoApiErrorFields['details'], Generated>,
    ] = [true, true];

    expect(compileTimeProof).toEqual([true, true]);
  });

  it('uretilmis sema alani hala tasir (calisma zamaninda konusan es)', () => {
    // Uretilmis dosya ELLE duzenlenmez; burada okunan sey emit'in ciktisidir.
    // Alan emit'ten dusrse `Equal` da bozulur ama o yalnizca typecheck'te
    // gorunur -- bu iddia ayni kopuklugu suit icinde sesli yapar.
    const source = readFileSync(generatedTypes, 'utf8');
    const schema = /ZumpoErrorDto: \{([^}]*)\}/u.exec(source)?.[1];
    expect(schema, 'ZumpoErrorDto uretilmis types.ts icinde bulunamadi').toBeDefined();
    expect(schema).toContain('details?: Record<string, unknown>;');
  });
});

describe('toApiError — platform / platformError', () => {
  // Karar defteri "ZNP-2026-12-02c" madde 3. `details` kapisinin ayni gerekcesi:
  // yapicida alani `undefined`a cekmek bu iddialar olmadan sessiz kalirdi.
  it('saglayici ciftini cagirana acar', () => {
    const error = toApiError(422, {
      error: 'Instagram restricted this publishing action as suspected spam',
      type: 'platform_rejected',
      code: 'instagram_spam_restricted',
      platform: 'instagram',
      platformError: { code: 100, error_subcode: 2207051, message: 'Blocked' },
    });
    expect(error.platform).toBe('instagram');
    expect(error.platformError).toEqual({ code: 100, error_subcode: 2207051, message: 'Blocked' });
  });

  it('cift yoksa ya da bicimsizse undefined birakir', () => {
    const plain = toApiError(404, { error: 'x', type: 'not_found', code: 'post_not_found' });
    expect(plain.platform).toBeUndefined();
    expect(plain.platformError).toBeUndefined();
    const malformed = toApiError(502, { platform: 42, platformError: ['x'] });
    expect(malformed.platform).toBeUndefined();
    expect(malformed.platformError).toBeUndefined();
  });
});
