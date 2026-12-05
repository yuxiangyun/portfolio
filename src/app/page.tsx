import BlurFade from "@/components/magicui/blur-fade";
import { DATA } from "@/data/resume";
import { allPosts } from "content-collections";
import { ArrowDown, ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import Link from "next/link";

const recentPosts = [...allPosts]
  .sort((a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt))
  .slice(0, 4);

export default function Page() {
  return (
    <main className="flex min-h-dvh flex-col gap-16">
      <section id="hero" className="pt-4 sm:pt-10">
        <BlurFade delay={0.04}>
          <p className="mb-4 text-sm font-medium text-muted-foreground">软件工程 · 本科</p>
          <h1 className="max-w-2xl text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
            你好，我是{DATA.name}。
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-8 text-muted-foreground">
            {DATA.description}
          </p>
          <Link
            href="/blog"
            className="mt-8 inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-muted"
          >
            阅读文章 <ArrowDown className="size-4" aria-hidden="true" />
          </Link>
        </BlurFade>
      </section>

      <section id="about" className="space-y-4">
        <BlurFade delay={0.08}>
          <h2 className="text-xl font-semibold tracking-tight text-foreground">关于我</h2>
          <p className="max-w-2xl text-pretty leading-7 text-muted-foreground">
            {DATA.summary}
          </p>
        </BlurFade>
      </section>

      <section id="education" className="space-y-4">
        <BlurFade delay={0.1}>
          <h2 className="text-xl font-semibold tracking-tight text-foreground">教育经历</h2>
          <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 rounded-xl border border-border bg-card/60 p-4">
            <div>
              <h3 className="font-medium text-foreground">{DATA.education.school}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{DATA.education.degree}</p>
            </div>
            <p className="text-sm tabular-nums text-muted-foreground">
              {DATA.education.start} — {DATA.education.end}
            </p>
          </div>
        </BlurFade>
      </section>

      <section id="projects" className="space-y-5">
        <BlurFade delay={0.14}>
          <h2 className="text-xl font-semibold tracking-tight text-foreground">项目经历</h2>
          <div className="space-y-4">
            {DATA.projects.map((project) => (
              <article key={project.title} className="rounded-xl border border-border bg-card/60 p-5">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-semibold text-foreground">{project.title}</h3>
                  <span className="text-sm text-muted-foreground">{project.period}</span>
                </div>
                <p className="mt-3 text-sm leading-6 text-muted-foreground">{project.summary}</p>
                <ul className="mt-4 flex flex-wrap gap-2" aria-label={`${project.title} 技术栈`}>
                  {project.technologies.map((technology) => (
                    <li key={technology} className="rounded-full bg-muted px-2.5 py-1 text-xs text-foreground">
                      {technology}
                    </li>
                  ))}
                </ul>
                <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2">
                  {project.links.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
                    >
                      {link.label}<ArrowUpRight className="size-3.5" aria-hidden="true" />
                    </a>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </BlurFade>
      </section>

      <section id="interests" className="space-y-4">
        <BlurFade delay={0.12}>
          <h2 className="text-xl font-semibold tracking-tight text-foreground">技术栈</h2>
          <ul className="flex flex-wrap gap-2">
            {DATA.skills.map((skill) => (
              <li
                key={skill}
                className="rounded-full border border-border bg-card px-3 py-1.5 text-sm text-foreground"
              >
                {skill}
              </li>
            ))}
          </ul>
        </BlurFade>
      </section>

      <section id="contact" className="space-y-4">
        <BlurFade delay={0.18}>
          <h2 className="text-xl font-semibold tracking-tight text-foreground">联系我</h2>
          <div className="flex flex-wrap gap-x-6 gap-y-3 text-sm text-muted-foreground">
            <a className="inline-flex items-center gap-2 hover:text-foreground" href={`mailto:${DATA.email}`}>
              <Mail className="size-4" aria-hidden="true" />{DATA.email}
            </a>
            <a className="inline-flex items-center gap-2 hover:text-foreground" href={`tel:${DATA.phone}`}>
              <Phone className="size-4" aria-hidden="true" />{DATA.phone}
            </a>
            <span className="inline-flex items-center gap-2">
              <MapPin className="size-4" aria-hidden="true" />{DATA.location}
            </span>
          </div>
        </BlurFade>
      </section>

      <section id="recent-posts" className="space-y-5">
        <BlurFade delay={0.16}>
          <div className="flex items-baseline justify-between gap-4">
            <h2 className="text-xl font-semibold tracking-tight text-foreground">最近写的</h2>
            <Link href="/blog" className="text-sm text-muted-foreground hover:text-foreground">
              全部文章 <ArrowUpRight className="ml-1 inline size-3.5" aria-hidden="true" />
            </Link>
          </div>
          <div className="mt-2 divide-y divide-border">
            {recentPosts.map((post) => {
              const slug = post._meta.path.replace(/\.mdx$/, "");
              return (
                <Link
                  key={slug}
                  href={`/blog/${slug}`}
                  className="group flex items-center justify-between gap-4 py-4"
                >
                  <span className="font-medium text-foreground transition-colors group-hover:text-primary">
                    {post.title}
                  </span>
                  <time className="shrink-0 text-sm text-muted-foreground">{post.publishedAt}</time>
                </Link>
              );
            })}
          </div>
        </BlurFade>
      </section>
    </main>
  );
}
