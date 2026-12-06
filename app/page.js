"use client";

import { useMemo, useState } from "react";
import { PHASES, PROJECTS, STATS, allTags, filterProjects, phaseCounts, repoUrl } from "@/lib/logic";

export default function Page() {
  const [phase, setPhase] = useState("all");
  const [tag, setTag] = useState("all");
  const [q, setQ] = useState("");

  const visible = useMemo(() => filterProjects(PROJECTS, { phase, tag, q }), [phase, tag, q]);
  const counts = phaseCounts(PROJECTS);
  const tags = allTags(PROJECTS);

  return (
    <div>
      <header className="top"><span className="brand">Manzi</span><nav><a href="#projects">Projects</a><a href="#about">About</a></nav></header>
      <main className="wrap">
        <h1>One hundred projects, shipped in public.</h1>
        <p className="muted">A roadmap of small, real applications: CLIs, web apps, AI tools and full-stack systems. Every repo has code, tests and a README.</p>
        <div className="grid">
          <div className="card stat"><span className="muted">Projects</span><div className="n">{STATS.projects}</div></div>
          <div className="card stat"><span className="muted">Phases</span><div className="n">{STATS.phases}</div></div>
          <div className="card stat"><span className="muted">Languages</span><div className="n">{STATS.languages}</div></div>
          <div className="card stat"><span className="muted">Visible here</span><div className="n">{visible.length}</div></div>
        </div>

        <div className="grid" style={{ marginTop: 6 }}>
          {counts.map((row) => <div className="card" key={row.phase}><div className="toolbar" style={{ margin: 0 }}><span className="muted">{row.phase}</span><strong>{row.count}</strong></div></div>)}
        </div>

        <div className="toolbar" id="projects" style={{ marginTop: 26 }}>
          <h2 style={{ margin: 0 }}>Featured builds</h2>
          <div className="chips">
            <button className={"chip " + (phase === "all" ? "active" : "")} onClick={() => setPhase("all")}>all phases</button>
            {PHASES.map((name) => <button key={name} className={"chip " + (phase === name ? "active" : "")} onClick={() => setPhase(name)}>{name}</button>)}
          </div>
        </div>

        <div className="row">
          <div><input placeholder="Search projects, tags or summaries" value={q} onChange={(event) => setQ(event.target.value)} /></div>
          <div style={{ maxWidth: 220 }}><select value={tag} onChange={(event) => setTag(event.target.value)}>
            <option value="all">all tags</option>
            {tags.map((name) => <option key={name} value={name}>{name}</option>)}
          </select></div>
        </div>

        <div className="grid" style={{ marginTop: 16 }}>
          {visible.map((project) => (
            <div className="card" key={project.num}>
              <div className="toolbar"><span className="badge">#{String(project.num).padStart(3, "0")}</span><span className="muted">{project.phase}</span></div>
              <h3 style={{ marginTop: 10 }}>{project.name}</h3>
              <p className="muted">{project.summary}</p>
              <p>{project.tags.map((name) => <span key={name} className="badge" style={{ marginRight: 6 }}>{name}</span>)}</p>
              <a className="btn ghost" href={repoUrl(project)} target="_blank" rel="noreferrer">Open on GitHub</a>
            </div>
          ))}
          {!visible.length ? <div className="card muted">No projects match those filters.</div> : null}
        </div>

        <div className="card" id="about" style={{ marginTop: 28 }}>
          <h2>About this roadmap</h2>
          <p className="muted">Built by Manzi in Kigali. Each project is intentionally small, but complete: working code, a passing test suite and a README that explains how to run it. AI projects fall back to deterministic logic so they work without a key.</p>
          <p><a href="https://github.com/Manzi-ol">github.com/Manzi-ol</a></p>
        </div>
      </main>
      <footer>Project #100 - Built by Manzi</footer>
    </div>
  );
}
