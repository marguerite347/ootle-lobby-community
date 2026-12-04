import {useEffect, useState} from 'react';
import {Link} from 'react-router-dom';
import {webImage} from '../imageVariants';
import {NOVEMBER_CONTESTS, novemberContestPhase, novemberContestTiming, type NovemberContest} from '../novemberContests';
import './NovemberContests.css';
import './ContestHologram.css';
import resources from '../../../shared/ecosystemResources.json';

const contestResources = {'launch-creator':'creator-contest-503', 'first-to-launch':'november-first-launch', 'november-mvp':'november-mvp'};

function useContestClock() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {const timer = setInterval(() => setNow(new Date()), 60000); return () => clearInterval(timer);}, []);
  return now;
}

export function NovemberHero() {
  return <section className="november-hero" aria-labelledby="season-title">
    <div><p className="november-eyebrow">NOVEMBER AT TARI</p>
      <h1 id="season-title">Build it. Launch it.<br/><em>Make some noise.</em></h1>
      <p>Three contests. Your next MVP, mainnet debut or story about Tari starts here.</p>
      <a className="season-button" href="#contests">Find your contest</a>
    </div>
    <img src={webImage('/community/agent-builder-scene-v1.webp').src} width="1152" height="768" alt="Tari turtle agent in sunglasses and a purple-trimmed suit, building with a friendly ghost" fetchPriority="high" decoding="async"/>
  </section>;
}

export function NovemberContestCards() {
  const now = useContestClock();
  return <section className="november-contests" id="contests" aria-labelledby="november-contests-title">
    <div className="november-heading"><h2 id="november-contests-title">Pick your <em>play.</em></h2><span>November 2026</span></div>
    <div className="november-grid">{NOVEMBER_CONTESTS.map((contest, index) =>
      <Link className={`november-card november-card-${index + 1} contest-hologram`} key={contest.slug} to={`/challenges/${contest.slug}`}>
        <span className="november-eyebrow">{contest.category}</span>
        <h3>{contest.title}<br/><em>{contest.accent}</em></h3>
        <p>{contest.description}</p>
        <div className="november-prize"><strong>{contest.prize}</strong><span>{contest.prizeNote}</span></div>
        <span className="november-timing">{novemberContestTiming(contest, now)}</span>
        <span className="november-card-action">{novemberContestPhase(contest, now) === 'closed' ? 'View contest & entries' : contest.action}</span>
      </Link>
    )}</div>
    <aside className="ongoing-bounty contest-hologram" id="ongoing-bounty" aria-labelledby="ongoing-bounty-title">
      <div><span className="november-eyebrow">Ongoing</span><h3 id="ongoing-bounty-title">Tari bug <em>bounty.</em></h3><p>Find a security issue? Report it privately.</p></div>
      <div className="ongoing-bounty-reward"><strong>15,000–250,000 XTM</strong><span>Guideline rewards · Eligibility and severity review apply.</span></div>
      <a className="season-button" href="https://github.com/tari-project/tari-ootle/security" target="_blank" rel="noreferrer">View scope &amp; report</a>
    </aside>
  </section>;
}

export function NovemberContestDetail({contest}: {contest: NovemberContest}) {
  const now = useContestClock();
  const closed = novemberContestPhase(contest, now) === 'closed';
  const update = resources.opportunities.find(item => item.id === contestResources[contest.slug as keyof typeof contestResources]);
  const results = update && 'results' in update ? update.results : null;
  return <article className="november-detail">
    <div className="november-detail-navigation"><Link className="november-back" to="/#contests">All contests</Link><Link to={`/#${contest.slug === 'launch-creator' ? 'creator-submissions' : `${contest.slug}-submissions`}`}>View submissions</Link></div>
    <header className="november-detail-heading">
      <div><p className="november-eyebrow">NOVEMBER 2026 · {contest.category}</p><h1>{contest.title}<br/><em>{contest.accent}</em></h1><p>{contest.description}</p></div>
      <aside><strong>{contest.prize}</strong><p>{contest.prizeNote}</p><span>{novemberContestTiming(contest, now)}</span>
        <a className="season-button" href={contest.threadUrl} target="_blank" rel="noreferrer">{closed ? 'View official entries' : contest.slug === 'first-to-launch' ? 'Open bonus thread' : 'Enter on the forum'}</a>
      </aside>
    </header>
    {contest.slug === 'first-to-launch' && <p className="november-cutoff-note">Entries closed November 21 at 11:11:11 UTC. <a href="https://community.tari.com/t/november-bonus-contest-first-to-launch/521/20" target="_blank" rel="noreferrer">Read the organizer’s cutoff clarification</a>.</p>}
    {contest.slug === 'launch-creator' && <p className="november-cutoff-note">The organizer extended submissions to Monday, November 16 at 10 AM EST. <a href="https://community.tari.com/t/ootle-launch-event-creator-contest/503/49" target="_blank" rel="noreferrer">Read the deadline update</a>.</p>}
    {results && update && <section className="november-results" aria-labelledby="contest-results-title">
      <h2 id="contest-results-title">{contest.slug === 'first-to-launch' ? 'First to Launch results' : 'Creator Contest results'}</h2>
      <p>{contest.slug === 'first-to-launch' ? 'Announced December 4, 2026 by Fox.' : 'Announced December 2, 2026 by kinkajou.'}</p>
      <ul>{results.winners.map(name => <li key={name}>{name}</li>)}</ul>
      <p>{results.payoutNote}</p>
      <a href={results.sourceUrl} target="_blank" rel="noreferrer">Original results post</a>
      <figure><video controls muted playsInline preload="none" src={update.preview.video} poster={update.preview.image} aria-label={`${update.title} results recording`}/><figcaption>Announcement</figcaption></figure>
    </section>}
    {contest.slug === 'november-mvp' && update && <section className="november-results" aria-labelledby="mvp-judging-title">
      <h2 id="mvp-judging-title">Judging in progress</h2>
      <p>On December 4, Fox said results were expected after the coming Tari Show. An announcement date has not been confirmed.</p>
      <a href={update.sourceUrl} target="_blank" rel="noreferrer">Original judging update</a>
      <figure><video controls muted playsInline preload="none" src={update.preview.video} poster={update.preview.image} aria-label="November MVP judging update recording"/><figcaption>Announcement</figcaption></figure>
    </section>}
    <div className="november-detail-body">
      <section aria-labelledby="november-entry-title"><h2 id="november-entry-title">{closed ? 'How entries worked' : 'How to enter'}</h2><ol>{contest.steps.map(step => <li key={step}>{step}</li>)}</ol>
        <p className="november-forum-help">New to the forum? <a href="https://community.tari.com/signup" target="_blank" rel="noreferrer">Create an account</a>, then reply in the contest thread.</p>
      </section>
      <aside className="november-detail-aside">
        {contest.slug === 'november-mvp' && <><h2>Give it a head start.</h2><p>Past contest code is fair game this month. Bring something new to it.</p><Link to="/#october-submissions">Explore October’s builds</Link><Link to="/ootle-templates">Find a template</Link><a href="https://community.tari.com/t/ootle-launch-date-and-launch-contest-rules/323/1" target="_blank" rel="noreferrer">General rules & eligibility</a><p>Already posted your entry?</p><Link className="season-button secondary" to="/submit?contest=november">Share it in the Lobby</Link></>}
        {contest.slug === 'first-to-launch' && <><h2>Ready for mainnet?</h2><p>Contract publication time determines placement; a fast forum reply does not. The organizer-confirmed cutoff has passed.</p><a href="https://ootle.tari.com/" target="_blank" rel="noreferrer">Ootle developer docs</a><Link to="/challenges/november-mvp">See the MVP contest</Link></>}
        {contest.slug === 'launch-creator' && <><h2>What earns points?</h2><table aria-label="Creator contest points by platform and format"><thead><tr><th scope="col">Format</th><th scope="col">Points</th></tr></thead><tbody><tr><td>YouTube long-form</td><td>30</td></tr><tr><td>YouTube Shorts</td><td>15</td></tr><tr><td>Reddit, Medium or eligible blog</td><td>10</td></tr><tr><td>Bluesky short-form</td><td>3</td></tr></tbody></table><p>For the blog tier, use your own established blog or a dedicated Tari site. Otherwise, publish long-form on Reddit or Medium.</p><p>Memes and graphics qualify as short-form. X alone earns no points; there is no speed bonus.</p></>}
      </aside>
    </div>
    <p className="november-source-note">{contest.slug === 'launch-creator' ? 'Deadline updated November 12, 2026.' : contest.slug === 'first-to-launch' ? 'Results checked December 4, 2026.' : 'Judging update checked December 4, 2026.'} <a href={contest.threadUrl} target="_blank" rel="noreferrer">Official organizer rules</a> govern eligibility, judging and rewards.</p>
  </article>;
}
