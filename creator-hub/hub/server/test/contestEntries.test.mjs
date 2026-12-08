import test from 'node:test';
import assert from 'node:assert/strict';
import {contestRegistry,contestCreators,withContestEntries} from '../contestEntries.mjs';
import {previewFor} from '../previews.mjs';

test('Outruna uses the creator description and Tari L1 screenshot', () => {
 const [outruna] = withContestEntries([{id:'tari-ootle:app:outruna',summary:'Old description',preview:{video:'/previews/old.mp4'}}]);
 assert.match(outruna.summary, /^Hey Tari community!/);
 assert.match(outruna.summary, /built-in Tari L1 faucet/);
 assert.equal(previewFor(outruna).image, '/previews/outruna-tari-l1.poster.png');
 assert.equal(previewFor(outruna).video, null);
});
test('all fourteen reviewed submissions have unique profiles and attributed creators',()=>{
 assert.equal(contestRegistry.entries.length,14);
 assert.equal(contestRegistry.streamPostIds.length,contestRegistry.totalPosts);
 const original={id:'tari-ootle:app:shadowtix',title:'ShadowTix',tags:['wiki'],summary:'Latest wiki information',license:null};
 const records=withContestEntries([original]);
 assert.equal(records.length,14);
 assert.equal(new Set(records.map(record=>record.id)).size,14);
 const shadow=records.find(record=>record.id===original.id);
 assert.ok(shadow.summary.startsWith(original.summary));
 assert.match(shadow.summary,/November 19, 2026:/);
 assert.equal(withContestEntries(records).find(record=>record.id===original.id).summary,shadow.summary,'enrichment adds the dated note only once');
 assert.equal(shadow.contest.socialUrl,null);
 assert.equal(shadow.contest.paymentAddressPresent,true);
 assert.equal(contestCreators.length,12);
 assert.ok(records.every(record=>contestCreators.some(creator=>record.creator.url==='/creators/'+creator.id)));
 assert.ok(records.every(record=>!JSON.stringify(record.contest).includes('12N4M9')),'payment addresses stay in source posts');
 assert.equal(withContestEntries(records).length,14,'repeated enrichment does not duplicate entries');
});

test('late entries keep distinct submissions, shared creators and follow-up provenance', () => {
 const records = withContestEntries([]);
 const seal = contestCreators.find(creator => creator.id === 'forum-sealclubber');
 assert.equal(seal.projects.filter(url => url.startsWith('/resource/')).length, 2);
 assert.equal(new Set(contestCreators.map(creator => creator.id)).size, contestCreators.length);
 assert.deepEqual(records.find(record => record.contest.slug === 'wunschswap').contest.updates.map(update => update.postNumber), [23, 26, 34, 38]);
 assert.deepEqual(records.find(record => record.contest.slug === 'ootle-surveys').contest.updates.map(update => update.postNumber), [22, 28]);
 assert.equal(records.find(record => record.contest.slug === 'outruna').network, 'Ootle mainnet (TARI) · Tari L1 mainnet (XTM)');
 assert.match(records.find(record => record.contest.slug === 'threshold-bounties').contest.notes, /historical proof archive/);
});

test('announced September placements retain the moderator source and attributed follow-ups', () => {
 const records = withContestEntries([]);
 for (const [slug, placement] of [['sapient', '1st'], ['signal-vault', '2nd'], ['wunschswap', '3rd']]) {
  const entry = records.find(record => record.contest.slug === slug);
  assert.ok(entry, slug);
  assert.match(entry.contest.status, new RegExp(placement));
  assert.ok(entry.contest.updates.some(update => update.postNumber === 38));
 }
 assert.ok(records.find(record => record.contest.slug === 'signal-vault').contest.updates.some(update => update.postNumber === 39));
 assert.equal(records.find(record => record.contest.slug === 'wunschswap').demoUrl, 'https://git.disroot.org/comiama/wunschswap/releases');
});
