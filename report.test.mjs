import {test} from 'node:test';
import assert from 'node:assert/strict';
import {complete,slug,markdown,sample} from './report.mjs';
test('starter has no required fields complete',()=>assert.equal(complete({title:'  ',steps:'\n'}),0));
test('sample covers all required fields',()=>assert.equal(complete(sample),4));
test('report preserves expected and actual separately',()=>{const m=markdown(sample);assert.ok(m.includes('## Expected result\n\nThe Swap button'));assert.ok(m.includes('## Actual result\n\nThe button'));assert.ok(m.includes('3. Approve spending'));});
test('existing bullets, carriage returns and blanks normalize',()=>assert.match(markdown({steps:'1) Start\r\n\r\n- Retry\n* Stop'}),/1\. Start\n2\. Retry\n3\. Stop/));
test('unsafe-looking filenames get a safe slug',()=>{assert.equal(slug('../Swap ⚡ / approval?'),'swap-approval');assert.equal(slug('⚡'),'testnet-bug-report');});
test('empty preview has named placeholders',()=>assert.match(markdown({}),/# Untitled bug report/));