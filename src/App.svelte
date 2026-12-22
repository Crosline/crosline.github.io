<script>
  import {
    hero,
    highScore,
    work,
    doors,
    built,
    skills,
    spoken,
    education,
    links
  } from './lib/content.js';
</script>

<a class="skip" href="#projects">Skip to projects</a>

<nav class="bar" aria-label="Site">
  <div class="shell">
    <div class="bar-row">
      <a class="wordmark" href="#top">İ. Çağkan Çağlayanel</a>
      <a class="bar-link label" href="#projects">Projects</a>
      <a class="bar-link label" href="#experience">Experience</a>
      <a class="bar-link label" href="#contact">Contact</a>
      <a class="bar-link label" href={links.resume}>Résumé</a>
    </div>
  </div>
</nav>

<!-- ------------------------------------------------------------- cabinet -->
<header class="band ground-ink">
  <div class="shell">
    <div class="col-main enter">
      <h1 class="marquee">
        <!-- Two block spans, not <br>: the break is visual. The space between
             them collapses to nothing on screen but keeps the accessible name
             "İ. Çağkan Çağlayanel" rather than one run-together word. -->
        {#each hero.nameLines as line}<span class="marquee-line">{line}</span>{' '}{/each}
      </h1>
      <p class="five-second">
        {hero.role}, in {hero.place}. {hero.proof.before}<a
          class="link"
          href={hero.proof.link.href}
          rel="noopener">{hero.proof.link.label}</a
        >{hero.proof.after}
      </p>
    </div>

    <div class="col-side enter enter-2">
      <h2 class="label score-head">High score</h2>
      <ul class="score">
        {#each highScore as row}
          <li class="score-row">
            <span class="figure score-figure">{row.figure}<span class="score-unit">{row.unit}</span
              ></span>
            <span class="score-cause">
              {row.cause} · {row.source}
              {#if row.now}<span class="now">Now</span>{/if}
            </span>
          </li>
        {/each}
      </ul>
    </div>

    <p class="credit-row enter enter-3">
      <a class="coin" href="#projects" aria-label="1 Credit — start at Projects">
        <svg class="ico" viewBox="0 0 20 20" aria-hidden="true">
          <circle cx="10" cy="10" r="7.5" />
          <path d="M10 6.5v7" />
        </svg>
        <span class="label">1 Credit</span>
      </a>
    </p>
  </div>
</header>

<main>
  <!-- ------------------------------------------------------- projects -->
  <section id="projects" class="band ground-paper bezel">
    <div class="shell">
      <div class="col-main">
        <h2 class="head head-on-paper">Projects</h2>
      </div>
      <div class="doors">
        {#each doors as door, d}
          <!-- Named by title and action: otherwise the pictures' alt text comes first. -->
          <a class="door" href={door.href} aria-labelledby="door-{d} door-{d}-go">
            <span class="door-shots">
              {#each door.shots as shot}
                <img
                  src={shot.src}
                  alt={shot.alt}
                  width={shot.width}
                  height={shot.height}
                  loading="lazy"
                  decoding="async"
                />
              {/each}
            </span>
            <div class="door-top">
              <h3 class="door-title" id="door-{d}">{door.title}</h3>
              <span class="label door-state">{door.state}</span>
            </div>
            <span class="door-blurb">{door.blurb}</span>
            <span class="door-go label" id="door-{d}-go">
              {door.go}
              <svg class="ico" viewBox="0 0 20 20" aria-hidden="true">
                <path d="M4 10h11" />
                <path d="M10.5 5.5 15 10l-4.5 4.5" />
              </svg>
            </span>
          </a>
        {/each}
      </div>
    </div>
  </section>

  <!-- -------------------------------------------------- more projects -->
  <section class="band ground-ink bezel">
    <div class="shell">
      <div class="col-main">
        <h2 class="head head-on-ink">More projects</h2>
      </div>
      <ul>
        {#each built as item}
          <li class="built-row" class:pictured={item.img}>
            {#if item.img}
              <img
                class="built-img"
                src={item.img}
                alt=""
                width="315"
                height="250"
                loading="lazy"
                decoding="async"
              />
            {/if}
            <span class="built-title">
              {#if item.href}
                <a class="link" href={item.href} rel="noopener">{item.title}</a>
              {:else}
                {item.title}
              {/if}
            </span>
            <span class="built-note">{item.note}</span>
            <span class="built-year figure">{item.year}</span>
          </li>
        {/each}
      </ul>
    </div>
  </section>

  <!-- ----------------------------------------------------- experience -->
  <section id="experience" class="band ground-paper bezel">
    <div class="shell">
      <div class="col-main">
        <h2 class="head head-on-paper">Experience</h2>
      </div>
      <div class="stack">
        {#each work as entry}
          <article class="entry">
            <h3 class="entry-head">
              <span class="entry-company">{entry.company}</span>
              <span class="entry-role">{entry.role}</span>
              <span class="entry-dates figure">{entry.dates}</span>
              {#if entry.current}<span class="now">Now</span>{/if}
            </h3>
            <p class="entry-scope">{entry.scope}</p>
            {#if entry.bullets}{@render bulletList(entry.bullets)}{/if}
            {#if entry.more}
              <details class="more">
                <!-- {' '} because Svelte trims a leading space inside a tag. -->
                <summary class="label"
                  >More<span class="sr-only">{' '}about {entry.company}</span></summary
                >
                {@render bulletList(entry.more)}
              </details>
            {/if}
          </article>
        {/each}
      </div>
    </div>
  </section>
</main>

{#snippet bulletList(items)}
  <ul class="bullets">
    {#each items as item}
      <li class="bullet">{item}</li>
    {/each}
  </ul>
{/snippet}

<!-- -------------------------------------------------------------- footer -->
<footer id="contact" class="band ground-ink bezel">
  <div class="shell">
    <div class="col-main">
      <h2 class="head head-on-ink">Contact</h2>
      <p class="section-note">
        You can find me on <a class="link" href={links.github} rel="noopener">GitHub</a>,
        <a class="link" href={links.linkedin} rel="noopener">LinkedIn</a> and
        <a class="link" href={links.itch} rel="noopener">itch.io</a>. I read every
        <a class="link" href={links.email}>email</a>.
      </p>
      <p class="section-note">
        <a class="link" href={links.resume}>Résumé (PDF)</a> · {education}
      </p>
    </div>
    <div class="col-side">
      <h2 class="label score-head">Toolkit</h2>
      <dl class="skills">
        {#each skills as row}
          <dt class="label skills-group">{row.group}</dt>
          <dd class="skills-items">{row.items}</dd>
        {/each}
        <dt class="label skills-group">Spoken</dt>
        <dd class="skills-items">{spoken}</dd>
      </dl>
    </div>
  </div>
</footer>

<style>
  /* Only layout that is specific to this page lives here; every color,
     spacing value and shadow comes from the tokens in app.css. */

  .skip {
    position: absolute;
    left: -9999px;
    top: 0;
    z-index: 10;
    background: var(--color-amber);
    color: var(--color-ink);
    padding: calc(var(--v-space) * 0.5) var(--v-space);
    font-weight: 700;
  }
  .skip:focus {
    left: var(--gutter);
  }

  .band {
    padding-block: calc(var(--v-space) * 4);
  }
  .ground-ink {
    background: var(--color-ink);
    color: var(--color-paper);
  }
  .ground-paper {
    background: var(--color-paper);
    color: var(--color-ink);
  }

  /* ------------------------------------------------------------ cabinet */
  header.band {
    padding-block: calc(var(--v-space) * 4);
    min-height: calc(100vh - var(--bar-h));
    min-height: calc(100dvh - var(--bar-h));
    display: grid;
    align-content: center;
  }

  .marquee-line {
    display: block;
  }

  .marquee {
    margin-bottom: calc(var(--v-space) * 1.5);
  }

  .five-second {
    max-width: 44ch;
    color: var(--color-paper);
  }

  .score-head {
    color: var(--color-paper-muted);
    padding-bottom: calc(var(--v-space) * 0.5);
    border-bottom: 1px solid var(--color-rule-ink);
  }
  .score {
    margin-top: calc(var(--v-space) * 0.5);
  }
  .score-row {
    display: flex;
    flex-wrap: wrap;
    align-items: baseline;
    gap: 0 calc(var(--v-space) * 0.75);
    padding-block: calc(var(--v-space) * 0.5);
    border-bottom: 1px solid var(--color-rule-ink);
  }
  .score-figure {
    font-family: var(--font-display);
    font-size: var(--text-figure);
    line-height: 1;
    letter-spacing: -0.03em;
    color: var(--color-paper);
  }
  .score-unit {
    font-family: var(--font-body);
    font-size: var(--text-label);
    font-weight: 600;
    letter-spacing: 0.02em;
    margin-left: 0.35ch;
    color: var(--color-paper-muted);
  }
  .score-cause {
    font-size: var(--text-label);
    line-height: 1.3;
    color: var(--color-paper-muted);
  }

  /* The one "current" marker: paper on red-deep is 5.89:1 and reads at
     label size, where flat red would not. */
  .now {
    display: inline-block;
    margin-left: calc(var(--v-space) * 0.25);
    padding: 0.1em 0.5em;
    background: var(--color-red-deep);
    color: var(--color-paper);
    border-radius: var(--radius-control);
    font-size: var(--text-label);
    line-height: 1.3;
    font-weight: 700;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    vertical-align: 0.1em;
  }

  .credit-row {
    margin-top: calc(var(--v-space) * 3);
  }
  .coin {
    text-decoration: none;
    transition:
      transform 150ms ease-out,
      background-color 150ms ease-out,
      color 150ms ease-out;
  }
  .coin:hover {
    background: var(--color-amber);
    color: var(--color-ink);
  }
  .coin:active {
    transform: scale(0.96);
  }

  .ico {
    width: 1em;
    height: 1em;
    fill: none;
    stroke: currentColor;
    stroke-width: 1.75;
    stroke-linecap: round;
    stroke-linejoin: round;
    flex: none;
  }

  /* ----------------------------------------------------------- projects */
  .doors {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: calc(var(--v-space) * 2);
  }
  .door:first-child {
    grid-column: 1 / -1;
  }
  .door-shots {
    display: grid;
    gap: calc(var(--v-space) * 0.5);
    margin-bottom: var(--v-space);
  }
  .door:first-child .door-shots {
    grid-template-columns: 2fr 1fr;
  }
  .door:first-child img:first-child {
    grid-row: span 2;
  }
  /* The key art and the gameplay shots differ slightly in shape; cover crops
     the few pixels that would leave their bottom edges uneven. */
  .door-shots img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
  .door-top {
    display: flex;
    flex-wrap: wrap;
    align-items: baseline;
    justify-content: space-between;
    gap: calc(var(--v-space) * 0.5);
  }
  .door-title {
    font-family: var(--font-display);
    font-size: var(--text-head);
    line-height: 0.95;
    letter-spacing: -0.04em;
    text-transform: uppercase;
  }
  .door-state {
    background: var(--color-ink);
    color: var(--color-amber);
    padding: 0.2em 0.6em;
    border-radius: var(--radius-control);
  }
  .door-blurb {
    display: block;
    max-width: 62ch;
    margin-top: var(--v-space);
    color: var(--color-ink-muted);
  }
  .door-go {
    display: inline-flex;
    align-items: center;
    gap: 0.5ch;
    margin-top: auto; /* keeps the two side-by-side doors level */
    padding-top: var(--v-space);
    color: var(--color-red-deep);
  }

  /* ------------------------------------------------------ more projects */
  .built-row {
    display: grid;
    grid-template-columns: 160px minmax(12ch, 20ch) 1fr auto;
    align-items: baseline;
    gap: 0 calc(var(--v-space) * 0.75);
    padding-block: calc(var(--v-space) * 0.75);
    border-top: 1px solid var(--color-rule-ink);
  }
  .built-row:last-child {
    border-bottom: 1px solid var(--color-rule-ink);
  }
  .pictured {
    align-items: center;
  }
  /* Without a picture the title takes its column too, so the notes line up. */
  .built-title {
    grid-column: 1 / span 2;
    font-weight: 700;
  }
  .pictured .built-title {
    grid-column: 2;
  }
  .built-note {
    color: var(--color-paper-muted);
    font-size: var(--text-body);
    max-width: 60ch;
  }
  .built-year {
    font-size: var(--text-label);
    letter-spacing: 0.04em;
    color: var(--color-paper-muted);
  }

  /* --------------------------------------------------------- experience */
  .stack {
    display: flex;
    flex-direction: column;
    gap: calc(var(--v-space) * 2);
  }

  .entry {
    border-top: 1px solid var(--color-rule-paper);
    padding-top: var(--v-space);
  }
  .entry-head {
    display: flex;
    flex-wrap: wrap;
    align-items: baseline;
    gap: 0 calc(var(--v-space) * 0.75);
    font-size: var(--text-body);
    font-weight: 400;
  }
  .entry-company {
    font-family: var(--font-display);
    font-size: var(--text-figure);
    letter-spacing: -0.03em;
    text-transform: uppercase;
  }
  .entry-role {
    font-weight: 600;
  }
  .entry-dates {
    font-size: var(--text-label);
    letter-spacing: 0.04em;
    text-transform: uppercase;
    color: var(--color-ink-muted);
    margin-left: auto;
  }
  .entry-scope {
    margin-top: calc(var(--v-space) * 0.25);
    max-width: 68ch;
  }
  .bullets {
    margin-top: calc(var(--v-space) * 0.75);
  }
  .bullet {
    max-width: 68ch;
    padding-left: var(--v-space);
    padding-block: calc(var(--v-space) * 0.25);
    border-left: 1px solid var(--color-red-deep);
  }
  .more {
    margin-top: calc(var(--v-space) * 0.5);
  }
  .more > summary {
    width: fit-content;
    padding-block: calc(var(--v-space) * 0.5);
    color: var(--color-red-deep);
    cursor: pointer;
  }

  /* ------------------------------------------------------------- footer */
  .section-note {
    max-width: 60ch;
    margin-top: var(--v-space);
    color: var(--color-paper-muted);
  }

  .skills {
    margin: 0;
    padding-top: calc(var(--v-space) * 0.5);
    border-top: 1px solid var(--color-rule-ink);
  }
  .skills-group {
    color: var(--color-paper-muted);
    margin-top: var(--v-space);
  }
  .skills-items {
    margin: 0.2em 0 0;
    font-size: var(--text-label);
    line-height: 1.5;
    letter-spacing: 0;
    text-transform: none;
  }

  @media (width <= 834px) {
    header.band {
      min-height: 0;
    }
    .doors {
      grid-template-columns: 1fr;
    }
    .entry-dates {
      margin-left: 0;
    }
    /* single column: the year stays on the title's line, the note drops
       underneath — otherwise the date orphans on a third row */
    .built-row {
      grid-template-columns: 1fr auto;
      grid-template-areas: 'title year' 'note note';
    }
    .pictured {
      grid-template-columns: min(160px, 40%) 1fr auto;
      grid-template-rows: auto 1fr;
      grid-template-areas: 'img title year' 'img note note';
      align-items: start;
    }
    .built-img {
      grid-area: img;
    }
    .built-title {
      grid-area: title;
    }
    .built-note {
      grid-area: note;
    }
    .built-year {
      grid-area: year;
    }
  }

  /* A third of a phone is too small for a gameplay shot: key art on top, the
     two shots under it. */
  @media (width <= 736px) {
    .door:first-child .door-shots {
      grid-template-columns: 1fr 1fr;
    }
    .door:first-child img:first-child {
      grid-area: auto / span 2;
    }
  }
</style>
