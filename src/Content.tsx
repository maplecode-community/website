import { For } from "solid-js";
import "./Content.css";

// Copy is drawn from Maple Code's Meetup group and Mob Programming event
// pages. Stats are rounded down so they don't go stale too quickly.
const MEETUP = "https://www.meetup.com/maple-code/";
const LUMA = "https://luma.com/maplecode";
const LINKEDIN = "https://www.linkedin.com/company/maplecode-toronto/";
const DISCORD = "https://discord.gg/xwjDdVSw3E";

const STATS = [
  { value: "1,900+", label: "members" },
  { value: "140+", label: "events hosted" },
  { value: "4.8★", label: "on Meetup" },
];

const STEPS = [
  {
    title: "Bring a project",
    body: "Something you're stuck on, or a half-done project you're a bit embarrassed to share. Or just join someone else's.",
  },
  {
    title: "One types, everyone codes",
    body: "One person drives the keyboard while the rest research, brainstorm and suggest. We share screens and snippets on Discord.",
  },
  {
    title: "Ship something",
    body: "About two hours of writing real code together, and learning a lot by watching how others think.",
  },
];

const RULES = [
  "Zero tolerance for harassment.",
  "No private work: school assignments, interview tasks or trade secrets.",
  "The goal is to write code, so no pitches, code reviews or planning sessions.",
];

const LINKS = [
  { href: MEETUP, label: "Join on Meetup", primary: true },
  { href: LUMA, label: "Follow on Luma" },
  { href: LINKEDIN, label: "LinkedIn" },
  { href: DISCORD, label: "Discord" },
];

export function Content() {
  return (
    <main class="content">
      <section id="about" class="section about">
        <p class="eyebrow">Toronto · in person & online</p>
        <h2 class="section__title">Hello, Canadian software scene</h2>
        <p class="lead">
          Maple Code hosts in-person and online events for people in the Canadian software scene.
          It's run by a group of volunteers, and we strive to kindle organic growth of our members.
        </p>
        <ul class="stats">
          <For each={STATS}>
            {(s) => (
              <li class="stat">
                <span class="stat__value">{s.value}</span>
                <span class="stat__label">{s.label}</span>
              </li>
            )}
          </For>
        </ul>
      </section>

      <section class="section mob">
        <div class="mob__intro">
          <p class="eyebrow">Our regular session</p>
          <h2 class="section__title">Mob Programming</h2>
          <p class="lead">
            Here, we write code together. And we mean <em>together</em> together.
          </p>
          <dl class="details">
            <div>
              <dt>When</dt>
              <dd>Saturdays, 4–6 PM</dd>
            </div>
            <div>
              <dt>Where</dt>
              <dd>A café at 33 Yonge St, Toronto</dd>
            </div>
            <div>
              <dt>Bring</dt>
              <dd>A laptop and a project, or curiosity</dd>
            </div>
          </dl>
          <a class="button button--primary" href={MEETUP}>
            See the next session
          </a>
        </div>

        <ol class="steps">
          <For each={STEPS}>
            {(step) => (
              <li class="step">
                <h3 class="step__title">{step.title}</h3>
                <p>{step.body}</p>
              </li>
            )}
          </For>
        </ol>

        <div class="rules">
          <h3 class="rules__title">Ground rules</h3>
          <ul>
            <For each={RULES}>{(rule) => <li>{rule}</li>}</For>
          </ul>
        </div>
      </section>

      <section class="section start">
        <p class="eyebrow">Got an idea?</p>
        <h2 class="section__title">Start something</h2>
        <p class="lead">
          Maple Code is a place where we experiment with new event formats all the time. But it's
          not a genie in a lamp: if you want a new event to exist, take charge and we'll help you
          run it.
        </p>
        <ul class="links">
          <For each={LINKS}>
            {(link) => (
              <li>
                <a class={link.primary ? "button button--primary" : "button"} href={link.href}>
                  {link.label}
                </a>
              </li>
            )}
          </For>
        </ul>
      </section>

      <footer class="footer">
        <p>Maple Code · Toronto, Canada · Run by volunteers</p>
      </footer>
    </main>
  );
}
