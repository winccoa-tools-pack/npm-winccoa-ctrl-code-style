import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

import { writeChangedFiles } from '../../src/reports';

test('changed-files artifact exports original, formatted and patch copies', () => {
    const root = fs.mkdtempSync(path.join(os.tmpdir(), 'changed-files-'));
    try {
        const outputDir = path.join(root, '.artifacts', 'ctl-style');
        const filePath = path.join(root, 'src', 'example.ctl');
        fs.mkdirSync(path.dirname(filePath), { recursive: true });
        fs.writeFileSync(filePath, 'main(){int a=1;}\n', 'utf8');

        const manifest = writeChangedFiles(outputDir, root, [{
            filePath,
            original: 'main(){int a=1;}\n',
            formatted: 'main()\n{\n  int a = 1;\n}\n',
        }]);

        assert.deepEqual(manifest, [{
            path: 'src/example.ctl',
            original: 'original/src/example.ctl',
            formatted: 'formatted/src/example.ctl',
            diff: 'diffs/src/example.ctl.patch',
        }]);
        assert.equal(fs.existsSync(path.join(outputDir, 'original', 'src', 'example.ctl')), true);
        assert.equal(fs.existsSync(path.join(outputDir, 'formatted', 'src', 'example.ctl')), true);
        assert.equal(fs.existsSync(path.join(outputDir, 'diffs', 'src', 'example.ctl.patch')), true);

        const index = JSON.parse(fs.readFileSync(path.join(outputDir, 'changed-files.json'), 'utf8'));
        assert.deepEqual(index.changedFiles, manifest);
    } finally {
        fs.rmSync(root, { recursive: true, force: true });
    }
});
