'use client';

import { useEffect, useRef, useState } from 'react';
import { BookOpen, Bookmark, Check, ChevronRight, Code2, FolderOpen, Search, Terminal, X } from 'lucide-react';
import { chapters, first, sections, videos, type Lesson, type Video } from '../content/course';
import { rest } from '../content/lessons';
import { projects } from '../content/projects';
import { Playground } from './Playground';

const lessons = [first, ...rest];
type Section = keyof typeof sections;
type Position = { id: string; section: Section; offset: number };
type Study = { bookmarks: string[]; done: string[]; notes: Record<string, string>; drafts: Record<string, string>; last?: Position; project?: string };
const empty: Study = { bookmarks: [], done: [], notes: {}, drafts: {} };
const store = 'python-in-plain-sight-study';
const lessonURL = (id: string, section?: Section) => '#lesson/' + id + (section ? '/' + section : '');
const notebookURL = (id: string) => '#notes/' + id;
const levels = ['Beginner', 'Intermediate', 'Advanced'];
const normalize = (value: string) => value.toLowerCase().replace(/[^a-z0-9 ]/g, ' ').replace(/ +/g, ' ').trim();
function matches(text: string, query: string) {
  const haystack = normalize(text);
  const stop = new Set(['a', 'an', 'the', 'how', 'do', 'i', 'my', 'did', 'why', 'to', 'in', 'of', 'it']);
  return normalize(query).split(' ').filter(word => !stop.has(word)).every(word => haystack.includes(word));
}
function strings(value: unknown): value is string[] {
  return Array.isArray(value) && value.every(item => typeof item === 'string');
}
function stringMap(value: unknown): value is Record<string, string> {
  return Boolean(value && typeof value === 'object' && !Array.isArray(value) && Object.values(value).every(item => typeof item === 'string'));
}
function isStudy(value: unknown): value is Study {
  if (!value || typeof value !== 'object') return false;
  const s = value as Study;
  return strings(s.bookmarks) && strings(s.done) && stringMap(s.notes) && stringMap(s.drafts) &&
    (s.project === undefined || typeof s.project === 'string') &&
    (s.last === undefined || Boolean(s.last && lessons.some(l => l.id === s.last?.id) &&
      Object.hasOwn(sections, s.last.section) && Number.isFinite(s.last.offset)));
}
function VideoPlayer({ video }: { video: Video }) {
  const [playing, play] = useState(false);
  const [alternate, setAlternate] = useState(false);
  return <>
    {alternate ? <video className="video-frame" controls playsInline preload="metadata" src="https://cdn.cs50.net/python/2022/x/lectures/0/lecture0-360p.mp4" aria-label={video.title} /> : playing ? <iframe className="video-frame" src={'https://video.cs50.io/' + video.code} title={video.title} allow="autoplay; fullscreen; encrypted-media; picture-in-picture" allowFullScreen />
      : <div className="video-cover"><span>Harvard CS50 · David J. Malan</span><strong>{video.title}</strong><button className="button inverted" onClick={() => play(true)}>Load video player</button></div>}
    <p className="video-link"><a href={'https://video.cs50.io/' + video.code} target="_blank" rel="noreferrer">Open original video</a><span>Use C in the player to toggle captions.</span></p>
    {video.week === 0 && playing && <p><button className="button secondary" onClick={() => setAlternate(value => !value)}>{alternate ? 'Use CS50 player' : 'Use Harvard MP4 player'}</button>{alternate && <> <a href="https://cdn.cs50.net/python/2022/x/lectures/0/lang/en/lecture0.srt" target="_blank" rel="noreferrer">English captions file</a></>}</p>}
    <p><strong>Watch for.</strong> {video.watch}</p><p><strong>Try afterward.</strong> {video.try}</p>
  </>;
}
function ChapterList({ selected, done }: { selected?: Lesson; done: string[] }) {
  return <>{chapters.map((title, index) => <details className="chapter-list" key={title} open={selected ? selected.chapter === index : index === 0 ? true : undefined}>
    <summary>{title}</summary>
    {lessons.filter(l => l.chapter === index).map(l => <a key={l.id} aria-current={selected?.id === l.id ? 'page' : undefined} href={lessonURL(l.id)}>{done.includes(l.id) && <Check size={14} />}{l.title}</a>)}
  </details>)}</>;
}
export default function Home() {
  const [route, setRoute] = useState('');
  const [study, setStudy] = useState<Study>(empty);
  const [ready, setReady] = useState(false);
  const [search, setSearch] = useState(false);
  const [query, setQuery] = useState('');
  const [noteQuery, setNoteQuery] = useState('');
  const [level, setLevel] = useState('');
  const [topic, setTopic] = useState('');
  const [message, setMessage] = useState('');
  const [input, setInput] = useState<Record<string, string>>({});
  const dialog = useRef<HTMLDialogElement>(null);
  const current = useRef(study);
  const resume = useRef<Position | undefined>(undefined);
  const [page, id, part, mode] = route.split('/');
  const lesson = page === 'lesson' ? lessons.find(l => l.id === id) : undefined;
  const project = page === 'project' ? projects.find(p => p.id === id) : undefined;
  const note = page === 'notes' && id ? lessons.find(l => l.id === id) : undefined;
  const video = videos.find(v => v.lesson === lesson?.id);
  const next = lesson ? lessons[lessons.indexOf(lesson) + 1] : undefined;

  useEffect(() => {
    const sync = () => setRoute(window.location.hash.slice(1));
    try {
      const saved: unknown = JSON.parse(localStorage.getItem(store) ?? 'null');
      if (isStudy(saved)) {
        current.current = saved; setStudy(saved);
        const [page, id, part, mode] = window.location.hash.slice(1).split('/');
        if (page === 'lesson' && mode !== 'lookup' && saved.last?.id === id && (!part || part === saved.last.section)) {
          resume.current = saved.last;
        }
      }
    } catch { setMessage('Saved study data could not be read.'); }
    sync();
    setReady(true);
    const shortcuts = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault(); setSearch(true);
      }
    };
    window.addEventListener('hashchange', sync);
    window.addEventListener('keydown', shortcuts);
    return () => {
      window.removeEventListener('hashchange', sync);
      window.removeEventListener('keydown', shortcuts);
    };
  }, []);
  useEffect(() => {
    if (search) dialog.current?.showModal();
    else dialog.current?.close();
  }, [search]);
  function save(patch: Partial<Study>, render = true) {
    const updated = { ...current.current, ...patch };
    current.current = updated;
    if (render) setStudy(updated);
    try { localStorage.setItem(store, JSON.stringify(updated)); }
    catch { setMessage('Browser storage is unavailable. Export your study history before leaving.'); }
  }
  useEffect(() => {
    if (!ready) return;
    if (project) save({ project: project.id });
    if (!lesson) { setStudy(current.current); window.scrollTo(0, 0); return; }
    if (mode === "lookup") setStudy(current.current);
    const target = resume.current;
    resume.current = undefined;
    const anchor = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 90;
    const restore = target?.id === lesson.id && (!part || target.section === part);
    const section = restore ? target.section : part;
    const heading = section && Object.hasOwn(sections, section) ? document.getElementById(section) : null;
    if (restore) {
      window.scrollTo(0, (heading?.getBoundingClientRect().top ?? -window.scrollY) + window.scrollY + target.offset - anchor);
    } else if (heading) heading.scrollIntoView();
    else window.scrollTo(0, 0);
    function record() {
      if (mode === "lookup" || dialog.current?.open || !lesson || location.hash.slice(1).split('/')[1] !== lesson.id) return;
      const candidates = Array.from(document.querySelectorAll<HTMLElement>('[data-reading-section]'));
      const atEnd = window.scrollY > 0 && window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      const active = atEnd ? candidates.at(-1) : candidates.findLast(el => el.getBoundingClientRect().top <= anchor + 15) ?? candidates[0];
      if (active) save({ last: { id: lesson.id, section: active.id as Section, offset: Math.round(anchor - active.getBoundingClientRect().top) } }, false);
    }
    record();
    window.addEventListener('scroll', record, { passive: true });
    window.addEventListener('pagehide', record);
    return () => {
      window.removeEventListener('scroll', record);
      window.removeEventListener('pagehide', record);
    };
  }, [route, lesson, part, project, ready, mode]);
  function toggle(key: 'bookmarks' | 'done', value: string) {
    const items = current.current[key];
    save({ [key]: items.includes(value) ? items.filter(i => i !== value) : [...items, value] });
  }
  function personal(key: string) {
    const saved = study.bookmarks.includes(key);
    return <div className="personal">
      <button className="button secondary" aria-pressed={saved} onClick={() => toggle('bookmarks', key)}><Bookmark size={16} fill={saved ? 'currentColor' : 'none'} />{saved ? 'Bookmarked' : 'Bookmark'}</button>
      <label htmlFor="personal-note">Your note</label>
      <textarea id="personal-note" placeholder="Write a reminder for next time…" value={study.notes[key] ?? ''} onChange={e => save({ notes: { ...current.current.notes, [key]: e.target.value } })} />
      <small>Saved in this browser as you type.</small>
    </div>;
  }
  function editor(l: Lesson, key = l.id) {
    return <Playground key={key} initial={l.example} code={study.drafts[key] ?? l.example} input={input[key] ?? l.stdin}
      update={code => save({ drafts: { ...current.current.drafts, [key]: code } })} />;
  }
  function exportStudy() {
    const url = URL.createObjectURL(new Blob([JSON.stringify(current.current, null, 2)], { type: 'application/json' }));
    const link = document.createElement('a');
    link.href = url; link.download = 'python-study-history.json'; link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
  const last = lessons.find(l => l.id === study.last?.id);
  const searchLessons = lessons.filter(l => matches([l.topic, l.title, l.goal, l.aliases, l.mistake, ...l.explanation, study.notes['note:' + l.id], study.notes['lesson:' + l.id]].join(' '), query))
    .sort((a,b) => Number(matches(b.aliases ?? '', query)) - Number(matches(a.aliases ?? '', query)));
  const searchProjects = projects.filter(p => matches([p.title, p.summary, ...p.steps.flat()].join(' '), query));
  const searchVideos = videos.filter(v => matches(v.title + ' David J Malan Harvard ' + v.level, query));
  const lookup = (lookupId: string) => lessonURL(lookupId, 'explain') + '/lookup';
  const activeProject = projects.find(p => p.id === study.project);
  const bookmarked = study.bookmarks.flatMap(key => {
    const l = lessons.find(item => item.id === key.split(':')[1]);
    return l ? [{ key, l, href: key.startsWith('note:') ? notebookURL(l.id) : lessonURL(l.id) }] : [];
  });
  return <>
    <header className="header"><div className="header-inner">
      <a className="brand" href="#"><span className="brand-icon"><Terminal size={17} /></span><span>Python <span className="brand-muted">in Plain Sight</span></span></a>
      <nav aria-label="Main navigation">{[['Learn', 'learn'], ['Tutorials', 'tutorials'], ['Notes', 'notes'], ['Projects', 'projects']].map(([label, path]) =>
        <a key={path} data-active={page === path || (path === 'learn' && (!page || page === 'lesson')) || (path === 'projects' && page === 'project')} href={'#' + path}>{label}</a>)}</nav>
      <button className="search-trigger" aria-label="Search" onClick={() => { setQuery(''); setSearch(true); }}><Search size={17} /><span>Search</span><kbd>⌘ K</kbd></button>
    </div></header>

    {!page && <main className="container">
      <div className="desk-heading"><div><p className="eyebrow">Your workspace</p><h1>Study desk</h1></div><a className="button secondary" href="#learn"><BookOpen size={17} /> Curriculum</a></div>
      <section className="hero">
        <div><p className="eyebrow">{last ? 'Pick up where you left off' : 'Getting started'}</p>
          <h2>{last?.title ?? first.title}</h2>
          <p>{last && study.last ? chapters[last.chapter] + ' · ' + sections[study.last.section] : first.goal}</p>
          <a className="button solid" href={lessonURL(last?.id ?? first.id, study.last?.section)} onClick={() => { resume.current = current.current.last; }}>{last ? 'Continue' : 'Start lesson'}</a>
        </div>
        {last ? <div className="resume-card"><span className="tile"><BookOpen size={22} /></span><h3>Course progress</h3><p>{study.done.filter(id => lessons.some(l => l.id === id)).length} of {lessons.length} lessons completed</p><progress max={lessons.length} value={study.done.filter(id => lessons.some(l => l.id === id)).length} /></div> : editor(first)}
      </section>
      <section className="desk-outline"><h2>Chapter outline</h2><div>{chapters.map((chapter, index) => <a key={chapter} href={lessonURL(lessons.find(l => l.chapter === index)!.id)}><BookOpen size={16} />{chapter}</a>)}</div></section>
      <div className="desk-grid">
        <section className="desk-card"><span className="tile"><Bookmark size={20} /></span><h2>Bookmarked notes</h2>{bookmarked.length ? bookmarked.map(({ key, l, href }) => <p key={key}><a href={href}>{key.startsWith('note:') ? l.topic : l.title}</a></p>) : <p>Your bookmarked lessons and notes will appear here.</p>}<a className="text-link" href="#notes">Open notebook <ChevronRight size={16} /></a></section>
        <section className="desk-card"><span className="tile"><FolderOpen size={20} /></span><h2>{activeProject?.title ?? 'Current project'}</h2><p>{activeProject?.summary ?? 'Open a guided project when you’re ready to practice.'}</p><a className="text-link" href={activeProject ? '#project/' + activeProject.id : '#projects'}>{activeProject ? 'Open project' : 'Browse projects'} <ChevronRight size={16} /></a></section>
      </div>
    </main>}

    {page === 'learn' && <main className="container inner-page narrow"><h1>Curriculum</h1><p className="lede">Six chapters, from your first script to processing data efficiently.</p><ChapterList done={study.done} /></main>}

    {lesson && <main className="container lesson-layout">
      <aside className="sidebar"><a className="text-link" href="#learn">Full curriculum</a><ChapterList selected={lesson} done={study.done} /></aside>
      <article className="lesson-content" key={lesson.id}>
        <details className="mobile-contents"><summary>Contents</summary><ChapterList selected={lesson} done={study.done} /></details>
        {mode === 'lookup' && last && study.last && <p><a href={lessonURL(last.id, study.last.section)} onClick={() => { resume.current = current.current.last; }}>Back to current lesson</a></p>}
        <p className="eyebrow">{chapters[lesson.chapter]}</p><h1>{lesson.title}</h1><p className="lede">{lesson.goal}</p>
        <nav className="section-nav" aria-label="Lesson sections">{Object.entries(sections).filter(([key]) => key !== 'watch' || video).map(([key, label]) =>
          <a key={key} href={lessonURL(lesson.id, key as Section) + (mode === "lookup" ? "/lookup" : "")}>{label}</a>)}</nav>
        {video && <section id="watch" data-reading-section><h2>Tutorial</h2><VideoPlayer video={video} /></section>}
        <section id="example" data-reading-section><h2>Example</h2><pre>{lesson.example}</pre><h3>Expected output</h3><pre>{lesson.output}</pre></section>
        <section id="explain" data-reading-section><h2>How it works</h2>{lesson.explanation.map(line => <p key={line}>{line}</p>)}<p className="callout"><strong>Common mistake.</strong> {lesson.mistake}</p><a href={lesson.docs} target="_blank" rel="noreferrer">Read the official documentation</a></section>
        <section id="practice" data-reading-section><h2>Practice</h2><p>{lesson.change}</p>
          {lesson.terminal ? <><p>Run this example in a local terminal.</p><pre>{lesson.terminal}</pre></> : <>
            {lesson.stdin !== undefined && <label className="input-label">Program input <textarea value={input[lesson.id] ?? lesson.stdin} onChange={event => setInput({ ...input, [lesson.id]: event.target.value })} /></label>}
            {editor(lesson)}
          </>}
          {['variables', 'loops', 'csv', 'tests'].includes(lesson.id) && <p className="project-revisit"><a href="#project/spending">Revisit the spending report</a>. {{ variables: 'Calculate a subtotal in cents before working with a collection.', loops: 'Replace one calculation per expense with a running total.', csv: 'Read the expenses from a file so you can change the inputs independently.', tests: 'Check that repeat categories and empty input produce the right totals.' }[lesson.id]}</p>}
          <h3>Your turn</h3><p>{lesson.task}</p>
          <details className="reveal"><summary>Show hint</summary><p>{lesson.hint}</p></details>
          <details className="reveal"><summary>Show worked solution</summary><pre>{lesson.solution}</pre>{!lesson.terminal && <button className="button secondary" onClick={() => save({ drafts: { ...current.current.drafts, [lesson.id]: lesson.solution } })}>Load solution in editor</button>}</details>
        </section>
        <section id="notes" data-reading-section><h2>Personal note</h2>{personal('lesson:' + lesson.id)}</section>
        <div className="lesson-actions"><button className="button secondary" aria-pressed={study.done.includes(lesson.id)} onClick={() => toggle('done', lesson.id)}><Check size={17} />{study.done.includes(lesson.id) ? 'Completed' : 'Mark complete'}</button>{next && <a className="button solid" href={lessonURL(next.id)}>Next lesson</a>}</div>
      </article>
    </main>}

    {page === 'tutorials' && <main className="container inner-page"><h1>Tutorials</h1><p className="lede">Find a video by topic or level. Each tutorial links to the lesson where you can practice.</p>
      <div className="filters"><label>Topic<select value={topic} onChange={e => setTopic(e.target.value)}><option value="">All topics</option>{videos.map(v => <option key={v.code} value={v.lesson}>{lessons.find(l => l.id === v.lesson)?.topic}</option>)}</select></label>
      <label>Level<select value={level} onChange={e => setLevel(e.target.value)}><option value="">All levels</option>{levels.map(l => <option key={l}>{l}</option>)}</select></label></div>
      {videos.filter(v => (!topic || v.lesson === topic) && (!level || v.level === level)).map(v => <article className="list-item" key={v.code}><p className="eyebrow">{v.level} · David J. Malan, Harvard CS50</p><h2>{v.title}</h2><p><a href={lessonURL(v.lesson, 'watch')}>{lessons.find(l => l.id === v.lesson)?.title}</a></p><a href={'https://video.cs50.io/' + v.code} target="_blank" rel="noreferrer">Open original video</a></article>)}
      {!videos.some(v => (!topic || v.lesson === topic) && (!level || v.level === level)) && <p>No tutorials match these filters.</p>}
    </main>}

    {page === 'notes' && <main className="container inner-page narrow">
      {note ? <><a href="#notes">All notes</a><h1>{note.topic}</h1><p className="lede">{note.goal}</p>{note.explanation.map(line => <p key={line}>{line}</p>)}{note.terminal ? <pre>{note.example}</pre> : editor(note)}<p><strong>Common mistake.</strong> {note.mistake}</p><a href={lookup(note.id)}>Read the lesson</a><h2>Personal note</h2>{personal('note:' + note.id)}</> : <>
        <h1>Notes</h1><p className="lede">Look up a Python concept or a question you remember asking.</p>
        <label className="input-label">Search notebook<input value={noteQuery} onChange={e => setNoteQuery(e.target.value)} placeholder="combine list into text" /></label>
        {lessons.filter(l => matches([l.topic, l.title, l.aliases, l.mistake, study.notes['note:' + l.id]].join(' '), noteQuery)).map(l => <article className="list-item" key={l.id}><h2><a href={notebookURL(l.id)}>{l.topic}</a></h2><p>{l.goal}</p></article>)}
        {!lessons.some(l => matches([l.topic, l.title, l.aliases, l.mistake, study.notes['note:' + l.id]].join(' '), noteQuery)) && <p>No notes match that search.</p>}
      </>}
    </main>}

    {page === 'projects' && <main className="container inner-page"><h1>Projects</h1><p className="lede">Build a small program with sample data and check your results at each step.</p>
      <div className="project-grid">{projects.map(p => <a className="desk-card" key={p.id} href={'#project/' + p.id}><span className="tile"><Code2 size={20} /></span><h2>{p.title}</h2><p>{p.summary}</p><span className="text-link">Open project <ChevronRight size={16} /></span></a>)}</div>
    </main>}

    {project && <main className="container inner-page narrow"><a href="#projects">All projects</a><h1>{project.title}</h1><p className="lede">{project.summary}</p>
      <h2>Before you start</h2><ul>{project.prerequisites.map(key => <li key={key}><a href={lessonURL(key)}>{lessons.find(l => l.id === key)?.title}</a></li>)}</ul>
      <h2>Files and setup</h2><p>Download the files into the same folder, then open that folder in your terminal.</p><ul>
        <li><a download href={'/projects/' + project.id + '/starter.py'}>starter.py</a></li>
        <li><a download href={'/projects/' + project.id + '/' + project.data}>{project.data}</a></li>
      </ul><pre>{project.commands}</pre>
      <h2>Milestones</h2><ol className="project-steps">{project.steps.map(([action, result]) => <li key={action}><p>{action}</p><p><strong>Check.</strong> {result}</p></li>)}</ol>
      <h2>Expected result</h2><pre>{project.output}</pre>
      <details className="reveal"><summary>Reveal reference solution</summary><p><a download href={'/projects/' + project.id + '/solution.py'}>Download solution.py</a></p><pre>{project.commands.replaceAll('starter.py', 'solution.py')}</pre>{project.id === 'spending' && <><p><a download href="/projects/spending/test_report.py">Download test_report.py</a></p><pre>python3 -m unittest test_report</pre></>}</details>
    </main>}

    <footer className="site-footer"><div className="container footer-inner"><span>Python in Plain Sight</span><div><button onClick={exportStudy}>Export study history</button><label className="import-control">Import study history<input type="file" accept="application/json,.json" onChange={async e => {
      const file = e.target.files?.[0]; e.target.value = '';
      if (!file) return;
      try {
        const data: unknown = JSON.parse(await file.text());
        if (!isStudy(data)) throw new Error();
        if (!window.confirm('Replace your current browser study history with this file?')) return;
        setMessage('Study history imported.');
        save({ ...data, last: data.last, project: data.project });
      } catch { setMessage('This file is not a valid study history export.'); }
    }} /></label></div>{message && <p role="status">{message}</p>}</div></footer>

    <dialog ref={dialog} className="search-dialog" onClose={() => setSearch(false)} onClick={e => { if (e.target === e.currentTarget) setSearch(false); }}>
      <div className="search-field"><Search size={18} /><input aria-label="Search lessons and notes" autoFocus placeholder="Search lessons and notes" value={query} onChange={e => setQuery(e.target.value)} onKeyDown={e => {
        if (e.key === 'Enter' && query.trim() && searchLessons[0]) {
          location.hash = lookup(searchLessons[0].id); setSearch(false);
        }
      }} /><button aria-label="Close search" onClick={() => setSearch(false)}><X size={19} /></button></div>
      <div className="search-results">{searchLessons.map(l => <div key={l.id}><a href={lookup(l.id)} onClick={() => setSearch(false)}>{l.title}</a><a href={notebookURL(l.id)} onClick={() => setSearch(false)}>{l.topic} note</a></div>)}
      {searchProjects.map(p => <div key={p.id}><a href={'#project/' + p.id} onClick={() => setSearch(false)}>{p.title}</a></div>)}
      {searchVideos.map(v => <div key={v.code}><a href={lessonURL(v.lesson, 'watch') + '/lookup'} onClick={() => setSearch(false)}>{v.title}</a></div>)}
      {!searchLessons.length && !searchProjects.length && !searchVideos.length && <p>No matches found.</p>}</div>
    </dialog>
  </>;
}
