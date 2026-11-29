'use client';

import { useEffect, useRef, useState } from 'react';
import { Code2, Play, RotateCcw, Square } from 'lucide-react';
import { errorHelp, translate, type Language } from '../content/i18n';

type RunResult = { status: 'message' | 'output' | 'traceback'; text: string };

export function Playground({ initial, code, update, input = '', language }: {
  initial: string; code: string; update: (code: string) => void; input?: string; language: Language;
}) {
  const t = (key: string) => translate(language, key);
  const [output, setOutput] = useState<RunResult>({ status: 'message', text: '' });
  const [running, setRunning] = useState(false);
  const worker = useRef<Worker | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => {
    clearTimeout(timer.current);
    worker.current?.terminate();
  }, []);
  function stop(message: string) {
    clearTimeout(timer.current);
    worker.current?.terminate();
    worker.current = null;
    setRunning(false);
    setOutput({ status: 'message', text: message });
  }
  function run() {
    if (running) return;
    setRunning(true);
    setOutput({ status: 'message', text: worker.current ? 'Running Python…' : 'Loading Python…' });
    try {
      if (!worker.current) {
        worker.current = new Worker('/python-worker.js');
        worker.current.onerror = () => stop('Python could not start. Check your connection and try again.');
        worker.current.onmessage = ({ data }: MessageEvent<RunResult>) => {
          clearTimeout(timer.current);
          setOutput(data);
          setRunning(false);
        };
      }
      timer.current = setTimeout(() => stop('The run timed out. Check for a long loop or a slow connection.'), 60000);
      worker.current.postMessage({ source: code, input, localized: true });
    } catch {
      stop('This browser could not start the Python worker.');
    }
  }
  return <div className="playground">
    <div className="editor-bar"><span><Code2 size={17} /> main.py</span><div>
      <button type="button" onClick={() => { stop(''); update(initial); }}><RotateCcw size={14} /> {t('Reset')}</button>
      {running && <button type="button" onClick={() => stop('Run stopped.')}><Square size={14} /> {t('Stop')}</button>}
      <button type="button" className="run" disabled={running} onClick={run}><Play size={14} /> {t('Run')}</button>
    </div></div>
    <textarea aria-label={t('Python code')} spellCheck={false} value={code} style={{ height: Math.max(102, (code.split('\n').length + 1) * 23 + 25) }}
      onChange={event => update(event.target.value)} onKeyDown={event => {
        if ((event.metaKey || event.ctrlKey) && event.key === 'Enter') { event.preventDefault(); run(); }
      }} />
    <div className="output-label">{t('Output')}</div>
    <div role="status">
      <pre className="output" lang={output.status === 'traceback' ? 'en' : undefined}>
        {output.status === 'message' ? t(output.text || 'Run the code to see its output.') : output.text}
      </pre>
      {output.status === 'traceback' && <p className="traceback-help">{errorHelp(language, output.text)}</p>}
    </div>
  </div>;
}
