import React from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {MemoryRouter} from 'react-router-dom';
import {describe, it, expect} from 'vitest';
import {NOVEMBER_CONTESTS, novemberContestPhase, novemberContestTiming} from './novemberContests';
import {NovemberContestCards, NovemberContestDetail} from './components/NovemberContests';

describe('November contest routes and closing boundaries', () => {
  it('keeps announced creator results and their source recording visible after entries close', () => {
    const creator = NOVEMBER_CONTESTS.find(contest => contest.slug === 'launch-creator')!;
    const detail = renderToStaticMarkup(<MemoryRouter><NovemberContestDetail contest={creator}/></MemoryRouter>);
    expect(detail).toContain('Creator Contest results');
    for (const winner of ['davidj_builds', 'c7b', 'kinichi', 'hannahkrypt', 'terence', 'okz', 'hycorange', 'rajeshmullippa', 'shelley', 'mussadiq_0x']) expect(detail).toContain(`<li>${winner}</li>`);
    expect(detail).toContain('href="https://community.tari.com/t/ootle-launch-event-creator-contest/503/52"');
    expect(detail).toContain('resource-creator-results-20261203.mp4');
    expect(detail).toContain('Payment completion has not been announced.');
  });
  it('keeps the bonus results separate from pending MVP judging', () => {
    const bonus = renderToStaticMarkup(<MemoryRouter><NovemberContestDetail contest={NOVEMBER_CONTESTS[1]}/></MemoryRouter>);
    expect(bonus).toContain('First to Launch results');
    expect(bonus).toContain('<li>Og.boy</li>');
    expect(bonus).toContain('<li>geniusendy</li>');
    expect(bonus).toContain('https://community.tari.com/t/november-bonus-contest-first-to-launch/521/29');
    expect(bonus).toContain('resource-first-launch-results-20261204.mp4');
    expect(bonus).not.toContain('Creator Contest results');
    const mvp = renderToStaticMarkup(<MemoryRouter><NovemberContestDetail contest={NOVEMBER_CONTESTS[0]}/></MemoryRouter>);
    expect(mvp).toContain('Judging in progress');
    expect(mvp).toContain('An announcement date has not been confirmed.');
    expect(mvp).toContain('https://community.tari.com/t/november-build-contest-thread-mvp/520/75');
    expect(mvp).not.toContain('Original results post');
  });
  it('closes each dated contest at its own UTC cutoff, including the clarified bonus cutoff', () => {
    const [mvp, bonus, creator] = NOVEMBER_CONTESTS;
    expect(novemberContestPhase(mvp, new Date('2026-11-01T12:00:00Z'))).toBe('upcoming');
    expect(novemberContestPhase(mvp, new Date('2026-11-30T23:59:59Z'))).toBe('open');
    expect(novemberContestPhase(mvp, new Date('2026-12-01T00:00:00Z'))).toBe('closed');
    expect(novemberContestPhase(creator, new Date('2026-11-11T23:59:59Z'))).toBe('open');
    expect(novemberContestPhase(creator, new Date('2026-11-12T00:00:00Z'))).toBe('open');
    expect(novemberContestPhase(creator, new Date('2026-11-16T14:59:59Z'))).toBe('open');
    expect(novemberContestTiming(creator, new Date('2026-11-16T15:00:00Z'))).toBe('Entries closed');
    expect(novemberContestPhase(bonus, new Date('2026-11-21T11:11:10Z'))).toBe('open');
    expect(novemberContestPhase(bonus, new Date('2026-11-21T11:11:11Z'))).toBe('closed');
  });
  it('gives all three cards distinct briefs with the correct official entry path', () => {
    const cards = renderToStaticMarkup(<MemoryRouter><NovemberContestCards/></MemoryRouter>);
    for (const contest of NOVEMBER_CONTESTS) {
      expect(cards).toContain(`href="/challenges/${contest.slug}"`);
      const detail = renderToStaticMarkup(<MemoryRouter><NovemberContestDetail contest={contest}/></MemoryRouter>);
      expect(detail).toContain(`href="${contest.threadUrl}"`);
      expect(detail).toContain(`href="/#${contest.slug === 'launch-creator' ? 'creator-submissions' : `${contest.slug}-submissions`}"`);
      expect(detail).toContain('href="https://community.tari.com/signup"');
      expect(detail.includes('/submit?contest=november')).toBe(contest.slug === 'november-mvp');
      expect(detail).not.toContain('<form');
    }
  });
});
