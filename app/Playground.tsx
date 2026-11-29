'use client';

import { useEffect, useRef, useState } from 'react';
import { Code2, Play, RotateCcw, Square } from 'lucide-react';
import { OutputComparison } from './OutputPrediction';
import { errorHelp, translate, type Language } from '../content/i18n';

type RunResult = { status: 'message' | 'output' | 'traceback'; text: string; raw?: string };

export function Playground({ initial, code, update, input = '', language, predict = false, setup = '', editorLabel }: {
  initial: string; code: string; update: (code: string) => void; input?: string; language: Language; predict?: boolean; setup?: string; editorLabel?: string;
}) {
  const t = (key: string) => translate(language, key);
  const [output, setOutput] = useState<RunResult>({ status: 'message', text: '' });
  const [predictionOpen, setPredictionOpen] = useState(false);
  const [prediction, setPrediction] = useState('');
  const [guess, setGuess] = useState<string | null>(null);
  const [running, setRunning] = useState(false);
  const runScroll = useRef(0);
  const resultPanel = useRef<HTMLDivElement>(null);
  const playground = useRef<HTMLDivElement>(null);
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
    runScroll.current = window.scrollY;
    setGuess(predict && predictionOpen ? prediction : null);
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
          requestAnimationFrame(() => {
            const focus = document.activeElement;
            if (Math.abs(window.scrollY - runScroll.current) < 90 &&
                (focus === document.body || playground.current?.contains(focus))) {
              resultPanel.current?.scrollIntoView({ block: 'nearest' });
            }
          });
        };
      }
      timer.current = setTimeout(() => stop('The run timed out. Check for a long loop or a slow connection.'), 60000);
      worker.current.postMessage({ source: setup ? setup + '\n' + code : code, input, localized: true, capture: predict && predictionOpen });
    } catch {
      stop('This browser could not start the Python worker.');
    }
  }
  return <div className="editor-experience">
    {predict && <details className="prediction" open={predictionOpen} onToggle={event => setPredictionOpen(event.currentTarget.open)}>
      <summary>{language === 'ru' ? 'Предскажи вывод' : 'Predict the output'}</summary>
      <label className="input-label">{language === 'ru' ? 'Что напечатает этот код?' : 'What will this code print?'}
        <textarea rows={3} spellCheck={false} value={prediction} onChange={event => setPrediction(event.target.value)} />
      </label>
      <p>{language === 'ru' ? 'Запустите код ниже, чтобы сравнить вывод с прогнозом. Можно свернуть прогноз и запустить код без сравнения.' : 'Run the code below to compare. You can close the prediction and run the code on its own.'}</p>
    </details>}
    <div className="playground" ref={playground}>
    <div className="editor-bar"><span><Code2 size={17} /> main.py</span><div>
      <button type="button" onClick={() => { stop(''); update(initial); }}><RotateCcw size={14} /> {t('Reset')}</button>
      {running && <button type="button" onClick={() => stop('Run stopped.')}><Square size={14} /> {t('Stop')}</button>}
      <button type="button" className="run" disabled={running} onClick={run}><Play size={14} /> {t('Run')}</button>
    </div></div>
    <textarea aria-label={editorLabel ?? t('Python code')} spellCheck={false} value={code} style={{ height: Math.max(102, (code.split('\n').length + 1) * 23 + 25) }}
      onChange={event => update(event.target.value)} onKeyDown={event => {
        if ((event.metaKey || event.ctrlKey) && event.key === 'Enter') { event.preventDefault(); run(); }
      }} />
    <div className="output-label">{t('Output')}</div>
    <div role="status" ref={resultPanel}>
      <pre className="output" lang={output.status === 'traceback' ? 'en' : undefined}>
        {output.status === 'message' ? t(output.text || 'Run the code to see its output.') : output.text}
      </pre>
      {output.status === 'traceback' && <p className="traceback-help">{errorHelp(language, output.text)}</p>}
    </div>
    </div>
    {guess !== null && output.raw !== undefined && <OutputComparison language={language} guess={guess} actual={output.raw} />}
  </div>;
}
