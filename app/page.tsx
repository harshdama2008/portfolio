import { Mail } from "lucide-react";
import { siGithub } from "simple-icons";
import { Cat } from "@/components/cat";
import { Credits } from "@/components/credits";
import { DemoButton } from "@/components/demo-button";
import { IconLinks } from "@/components/links";
import { PixelArt } from "@/components/pixel-art";
import { Floaty, SpaceMargins } from "@/components/space";
import { ThemeToggle } from "@/components/theme-toggle";
import { experience, inProgress, projects, site, type Project } from "@/lib/content";
import { catBack, catCoats, cup, cupPalette, lamp, lampPalette } from "@/lib/pixels";

export default function Home() {
  return (
    <>
      <a
        href="#projects"
        className="btn absolute left-4 top-4 z-10 -translate-y-24 focus:translate-y-0"
      >
        Skip to projects
      </a>
      <SpaceMargins />
      <Hero />
      <main>
        <Projects />
        <InProgress />
        <Experience />
        <Contact />
      </main>
      <footer className="cinema">
        <div className="section relative pb-10">
          <Floaty sprite="star" className="left-[10%] top-12 w-3 sm:w-4" />
          <Floaty sprite="planet" className="left-[6%] top-28 w-14 sm:left-[14%] sm:w-20" delay={2} />
          <Floaty sprite="star" className="right-[18%] top-10 w-3 sm:w-4" delay={2} />
          <Floaty sprite="ufo" className="right-[6%] top-24 w-14 sm:right-[14%] sm:w-20" delay={4} />
          <Floaty sprite="star" className="right-[8%] top-48 w-3" delay={1} />
          <Credits />
          <Audience />
          <IconLinks label="Footer links" className="mx-auto max-w-md" />
        </div>
      </footer>
    </>
  );
}

/** Three cats with their backs to us, watching the credits roll. */
function Audience() {
  return (
    <div
      aria-hidden="true"
      className="mx-auto mb-6 flex max-w-md items-end justify-center gap-6 border-b-4 border-[#4d3f36]"
    >
      <PixelArt rows={catBack} palette={catCoats.gray} className="w-11" />
      <PixelArt rows={catBack} palette={catCoats.orange} className="w-14" />
      <PixelArt rows={catBack} palette={catCoats.cream} className="w-11" />
    </div>
  );
}

function Lamp({ className }: { className: string }) {
  return (
    <div className={`absolute top-0 flex flex-col items-center ${className}`}>
      <div className="w-0.5 flex-1 bg-[#8a6f5c]" />
      <PixelArt rows={lamp} palette={lampPalette} className="relative z-[1] w-full" />
      <div className="lamp-glow absolute bottom-0 aspect-square w-[420%] translate-y-1/2" />
    </div>
  );
}

function Hero() {
  return (
    <header className="relative overflow-hidden">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="relative mx-auto h-full max-w-5xl">
          <Lamp className="left-6 h-16 w-14 sm:left-auto sm:right-[34%] sm:h-24 sm:w-18" />
          <Lamp className="left-[42%] h-12 w-14 sm:left-auto sm:right-[14%] sm:h-40 sm:w-22" />
        </div>
      </div>

      <div className="section relative">
        <div className="flex justify-end pt-4">
          <ThemeToggle />
        </div>
        <div className="max-w-xl pt-8 sm:pb-16 sm:pt-20">
          <h1 className="text-4xl font-extrabold tracking-tight sm:text-6xl">{site.name}</h1>
          <p className="mt-3 text-xl font-semibold leading-snug text-pretty sm:mt-5 sm:text-2xl">
            {site.tagline}
          </p>
          <p className="mt-3 text-pretty text-muted sm:text-lg">{site.status}</p>
          <IconLinks label="Profile links" className="mt-5 sm:mt-8" />
        </div>
        <Floaty sprite="planet" className="bottom-3 left-6 w-16 sm:bottom-auto sm:left-auto sm:right-[28%] sm:top-48 sm:w-24 sm:max-lg:hidden" />
        <Floaty sprite="star" className="bottom-10 left-[30%] w-3 sm:bottom-auto sm:left-auto sm:right-[25%] sm:top-20 sm:w-4" delay={1} />
        <Floaty sprite="rocket" className="bottom-2 left-[46%] w-9 sm:bottom-auto sm:left-auto sm:right-8 sm:top-36 sm:w-14" delay={3} />
        <Floaty sprite="star" className="bottom-4 left-[64%] w-2.5 max-sm:hidden sm:bottom-24 sm:left-auto sm:right-6 sm:w-4" delay={2} />
        <Cat
          pose="sit"
          coat="gray"
          label="A gray tabby cat sitting on the counter by the coffee"
          className="absolute bottom-0 right-28 w-14 sm:right-[calc(12%+9rem)] sm:w-12 lg:w-24"
        />
        <CoffeeCup />
      </div>
      <div aria-hidden="true" className="counter h-4" />
    </header>
  );
}

function CoffeeCup() {
  return (
    <div
      aria-hidden="true"
      className="ml-auto mt-4 w-16 sm:absolute sm:bottom-0 sm:right-[12%] sm:w-32"
    >
      <svg viewBox="0 0 16 6" shapeRendering="crispEdges" className="steam w-full" fill="var(--muted)">
        <path d="M3 4h1v1H3zM4 2h1v2H4zM3 0h1v2H3zM8 4h1v1H8zM9 2h1v2H9zM8 0h1v2H8z" />
      </svg>
      <PixelArt rows={cup} palette={cupPalette} className="w-full" />
    </div>
  );
}

function Projects() {
  return (
    <section id="projects" aria-labelledby="projects-title" className="section pt-12 sm:pt-20">
      <div className="flex items-end justify-between gap-4">
        <h2 id="projects-title" className="section-title pb-5">
          Projects
        </h2>
        {/* The cat sleeps on the top edge of the first save file. */}
        <Cat
          label="A small orange tabby cat napping on the projects"
          className="mr-4 w-32 shrink-0 sm:mr-10 sm:w-44"
        />
      </div>
      <div className="grid gap-6 lg:grid-cols-2">
        {projects.map((project, i) => (
          <SaveFile key={project.name} project={project} slot={i + 1} />
        ))}
      </div>
    </section>
  );
}

function SaveFile({ project, slot }: { project: Project; slot: number }) {
  const stats = [
    ["Stack", project.stack.join(", ")],
    ["Status", project.status],
    ["Year", project.year],
  ];
  return (
    <article className="flex flex-col rounded-3xl border-2 border-line bg-surface p-5 sm:p-7">
      <p className="text-sm font-bold text-accent">Save file {slot}</p>
      <h3 className="mt-1 text-2xl font-extrabold">{project.name}</h3>

      <dl className="mt-4 space-y-1.5 rounded-xl bg-well px-4 py-3 text-sm">
        {stats.map(([key, value]) => (
          <div key={key} className="grid grid-cols-[4rem_1fr] gap-2">
            <dt className="text-muted">{key}</dt>
            <dd className="font-bold">{value}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-4 space-y-3 leading-relaxed">
        {project.summary.map((text) => (
          <p key={text}>{text}</p>
        ))}
      </div>
      <ul className="mb-6 mt-4 list-disc space-y-1.5 pl-5 leading-relaxed marker:text-accent">
        {project.highlights.map((text) => (
          <li key={text}>{text}</li>
        ))}
      </ul>

      <div className="mt-auto flex flex-wrap gap-3">
        <DemoButton name={project.name} demo={project.demo} />
        <a
          href={project.repo}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`View code for ${project.name} (opens in a new tab)`}
          className="btn-quiet"
        >
          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="size-4">
            <path d={siGithub.path} />
          </svg>
          View code
        </a>
      </div>
    </article>
  );
}

function InProgress() {
  return (
    <section aria-labelledby="wip-title" className="section relative pt-16 sm:pt-24">
      <Floaty sprite="ufo" className="right-8 top-5 w-16 sm:right-16 sm:top-16 sm:w-24" delay={2} />
      <Floaty sprite="star" className="right-32 top-8 w-3 sm:right-56 sm:top-20 sm:w-4" delay={1} />
      <h2 id="wip-title" className="section-title">
        Currently working on
      </h2>
      <div className="relative mt-5 grid gap-4 md:grid-cols-3">
        <Cat
          pose="peek"
          coat="tuxedo"
          label="A tuxedo cat dozing on top of a project card"
          className="absolute bottom-full left-[54%] hidden w-24 md:block"
        />
        {inProgress.map(({ name, stack, label, text }) => (
          <article key={name} className="rounded-2xl border-2 border-dashed border-line bg-surface p-4">
            <p className="text-sm font-bold text-accent">{label}</p>
            <div aria-hidden="true" className="loading-bar mt-2" />
            <h3 className="mt-3 text-lg font-extrabold">{name}</h3>
            <p className="mt-1 leading-relaxed">{text}</p>
            {stack.length > 0 && <p className="mt-2 text-sm text-muted">{stack.join(", ")}</p>}
          </article>
        ))}
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section aria-labelledby="experience-title" className="section relative pt-16 sm:pt-24">
      <Floaty sprite="asteroid" className="right-44 top-6 w-9 sm:right-80 sm:top-20 sm:w-14" delay={1} />
      <Floaty sprite="coin" className="right-10 top-4 w-6 sm:right-16 sm:top-8 sm:w-8" delay={4} />
      <div className="flex items-end justify-between gap-4">
        <h2 id="experience-title" className="section-title pb-5">
          Experience
        </h2>
        <Cat
          coat="cream"
          label="A cream cat napping on the experience list"
          className="mr-4 w-28 shrink-0 sm:mr-24 sm:w-36"
        />
      </div>
      <ul className="divide-y divide-line border-y border-line">
        {experience.map(({ org, role, dates, text }) => (
          <li key={org} className="gap-6 py-4 sm:grid sm:grid-cols-[11rem_1fr]">
            <p className="text-sm text-muted sm:pt-0.5">{dates}</p>
            <div>
              <p>
                <strong className="font-extrabold">{org}</strong>, {role}
              </p>
              <p className="mt-0.5 text-muted">{text}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Contact() {
  return (
    <section aria-labelledby="contact-title" className="section relative py-16 sm:py-24">
      <Floaty sprite="astronaut" className="right-8 top-6 w-16 sm:top-28 sm:w-24 lg:right-24 lg:w-32" delay={3} />
      <Floaty sprite="star" className="right-28 top-10 w-3 sm:right-64 sm:top-32 sm:w-5 sm:max-lg:hidden" delay={2} />
      <Floaty sprite="star" className="right-4 top-4 w-2.5 sm:right-12 sm:top-56 sm:w-4" />
      <h2 id="contact-title" className="section-title">
        Contact
      </h2>
      <p className="mt-4 max-w-xl text-xl text-pretty">
        Want to grab a coffee and talk about building something?
      </p>
      <a href={`mailto:${site.email}`} className="btn mt-6 max-w-full sm:px-8 sm:py-4 sm:text-lg">
        <Mail aria-hidden="true" className="size-5 shrink-0" />
        <span className="min-w-0 break-words">{site.email}</span>
      </a>
      <IconLinks label="Contact links" className="mt-6" />
    </section>
  );
}
