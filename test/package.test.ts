import { execFileSync } from 'node:child_process';
import {
  existsSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  readdirSync,
  rmSync,
  symlinkSync,
} from 'node:fs';
import { createRequire } from 'node:module';
import { tmpdir } from 'node:os';
import { join, relative } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';

// Packaging test: verifies the tarball produced by `npm pack` resolves cleanly
// in both ESM (`import`) and CommonJS (`require`) consumers with zero runtime
// dependencies and no leaked source or test files.

const sdkRoot = fileURLToPath(new URL('..', import.meta.url));

let workDir: string;
let packageDir: string;
let packedFiles: string[];
let packedManifest: {
  name: string;
  version: string;
  private?: boolean;
  license?: string;
  exports?: Record<string, unknown>;
  main?: string;
  types?: string;
  dependencies?: Record<string, string>;
  publishConfig?: Record<string, unknown>;
};

function walk(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = join(dir, entry.name);
    return entry.isDirectory() ? walk(full) : [relative(packageDir, full)];
  });
}

// `exports` agacindaki her hedef yolu toplar (kosullu nesneler dahil).
function exportTargets(node: unknown): string[] {
  if (typeof node === 'string') return [node];
  if (node && typeof node === 'object') return Object.values(node).flatMap(exportTargets);
  return [];
}

beforeAll(() => {
  workDir = mkdtempSync(join(tmpdir(), 'zumpo-sdk-pack-'));
  // `prepack` -> `build` (runs `clean` first), so stale dist files cannot leak into the tarball.
  execFileSync('npm', ['pack', '--pack-destination', workDir], {
    cwd: sdkRoot,
    stdio: 'pipe',
  });
  const tarball = readdirSync(workDir).find((name) => name.endsWith('.tgz'));
  if (!tarball) throw new Error(`npm pack did not produce a tarball in ${workDir}`);
  execFileSync('tar', ['-xzf', join(workDir, tarball), '-C', workDir]);
  packageDir = join(workDir, 'package');
  mkdirSync(join(workDir, 'node_modules', '@zumpo'), { recursive: true });
  symlinkSync(packageDir, join(workDir, 'node_modules', '@zumpo', 'sdk'), 'dir');
  packedFiles = walk(packageDir).sort();
  packedManifest = JSON.parse(readFileSync(join(packageDir, 'package.json'), 'utf8'));
}, 120_000);

afterAll(() => {
  if (workDir) rmSync(workDir, { recursive: true, force: true });
});

describe('npm pack', () => {
  it('olcum aleti gercekten okuyor', () => {
    // Pozitif kontrol: bos bir liste asagidaki "GIRMEZ" iddialarini bos yere
    // yesil yapardi.
    expect(packedManifest.name).toBe('@zumpo/sdk');
    expect(packedFiles).toContain('package.json');
    expect(packedFiles.length).toBeGreaterThan(5);
  });

  it('yayinlanabilir: private yok, erisim public, lisans var', () => {
    expect(packedManifest.private).toBeUndefined();
    expect(packedManifest.license).toBe('MIT');
    expect(packedFiles).toContain('LICENSE');
    expect(packedFiles).toContain('README.md');
  });

  it('tarball manifestinin her exports/main/types hedefi tarball icinde var', () => {
    const targets = [
      ...exportTargets(packedManifest.exports),
      packedManifest.main,
      packedManifest.types,
    ].filter((t): t is string => typeof t === 'string');
    // `./src/index.ts`e bakan bir manifest burada kirmizidir: npm ile
    // paketlenmis hali tam olarak bu sekilde bozuk.
    expect(packedManifest.version).toBe('0.4.0');
    expect(targets).toContain('./dist/index.js');
    expect(targets).toContain('./dist/cjs/index.js');
    expect(targets).toContain('./dist/index.d.ts');
    expect(
      JSON.parse(readFileSync(join(packageDir, 'dist/cjs/package.json'), 'utf8')),
    ).toEqual({ type: 'commonjs' });
    for (const target of targets) {
      expect(existsSync(join(packageDir, target)), `${target} tarball'da yok`).toBe(true);
    }
  });

  it('has zero runtime dependencies', () => {
    expect(packedManifest.dependencies ?? {}).toEqual({});
  });

  it('excludes source, tests, scripts, and source maps from tarball', () => {
    const leaked = packedFiles.filter(
      (p) =>
        p.startsWith('src/') ||
        p.startsWith('test/') ||
        p.startsWith('scripts/') ||
        p.endsWith('.map') ||
        p.endsWith('tsconfig.json') ||
        p.endsWith('tsconfig.build.json') ||
        p.endsWith('tsconfig.cjs.json'),
    );
    expect(leaked).toEqual([]);
    expect(packedFiles.some((p) => p.startsWith('dist/generated/'))).toBe(true);
    expect(packedFiles.some((p) => p.startsWith('dist/cjs/generated/'))).toBe(true);
  });

  it('hem ESM import() hem CJS createRequire() tarball uzerinden calisir', async () => {
    const esmUrl = pathToFileURL(join(packageDir, 'dist/index.js')).href;
    const esmMod = (await import(esmUrl)) as Record<string, unknown>;
    expect(typeof esmMod.ZumpoClient).toBe('function');
    expect(typeof esmMod.Zumpo).toBe('function');
    expect(typeof esmMod.default).toBe('function');
    expect(typeof esmMod.verifyWebhookSignature).toBe('function');

    const EsmClient = esmMod.ZumpoClient as new (opts: {
      apiKey: string;
    }) => { track: unknown; download: unknown; request: unknown };
    const esmClient = new EsmClient({ apiKey: 'sk_test_' + 'a'.repeat(64) });
    expect(typeof esmClient.track).toBe('function');
    expect(typeof esmClient.download).toBe('function');
    expect(typeof esmClient.request).toBe('function');

    // Node's real ESM package resolver must select the "import" condition.
    const esmCheck = execFileSync(
      process.execPath,
      [
        '--input-type=module',
        '-e',
        "import { ZumpoClient, OPERATIONS } from '@zumpo/sdk'; const c = new ZumpoClient({ apiKey: 'sk_test_' + 'a'.repeat(64) }); console.log(JSON.stringify({ track: typeof c.track, download: typeof c.download, ops: Object.keys(OPERATIONS).length }));",
      ],
      { cwd: workDir, encoding: 'utf8' },
    );
    const parsedEsm = JSON.parse(esmCheck) as {
      track: string;
      download: string;
      ops: number;
    };
    expect(parsedEsm.track).toBe('function');
    expect(parsedEsm.download).toBe('function');
    expect(parsedEsm.ops).toBeGreaterThan(100);

    // Node's CJS resolver via createRequire must select the "require" condition (dist/cjs/index.js).
    const req = createRequire(join(workDir, 'consumer.cjs'));
    const resolvedCjsPath = req.resolve('@zumpo/sdk');
    expect(resolvedCjsPath.replace(/\\/g, '/')).toMatch(/\/dist\/cjs\/index\.js$/);

    const cjsMod = req('@zumpo/sdk') as Record<string, unknown>;
    expect(typeof cjsMod.ZumpoClient).toBe('function');
    expect(typeof cjsMod.Zumpo).toBe('function');
    expect(typeof cjsMod.default).toBe('function');
    expect(typeof cjsMod.verifyWebhookSignature).toBe('function');

    const CjsClient = cjsMod.ZumpoClient as new (opts: {
      apiKey: string;
    }) => { track: unknown; download: unknown; request: unknown };
    const cjsClient = new CjsClient({ apiKey: 'sk_test_' + 'a'.repeat(64) });
    expect(typeof cjsClient.track).toBe('function');
    expect(typeof cjsClient.download).toBe('function');
    expect(typeof cjsClient.request).toBe('function');
  });
});
