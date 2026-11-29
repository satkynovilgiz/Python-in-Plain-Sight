const base = 'https://cdn.jsdelivr.net/pyodide/v0.27.7/full/';
let runtime;

self.onmessage = async ({ data: { source, input, localized, capture } }) => {
  const report = (status, text, raw) => self.postMessage(localized ? { status, text, raw } : text);
  try {
    if (!runtime) {
      importScripts(base + 'pyodide.js');
      runtime = await self.loadPyodide({ indexURL: base });
    }
  } catch {
    report('message', 'Python could not load. Check your connection and try again.');
    return;
  }

  const output = [];
  const chunks = [];
  const write = buffer => {
    chunks.push(buffer.slice());
    return buffer.length;
  };
  function readCaptured() {
    const decoder = new TextDecoder();
    return chunks.map(chunk => decoder.decode(chunk, { stream: true })).join('') + decoder.decode();
  }
  const flush = () => runtime.runPython("__import__('sys').stdout.flush(); __import__('sys').stderr.flush()");
  const lines = input ? input.split("\n") : [];
  runtime.setStdin({ stdin: () => lines.shift() ?? null });
  const scope = runtime.toPy({});
  try {
    await runtime.loadPackagesFromImports(source, { messageCallback: () => {} });
    runtime.setStdout(capture ? { write } : { batched: line => output.push(line) });
    runtime.setStderr(capture ? { write } : { batched: line => output.push(line) });
    const result = await runtime.runPythonAsync(source, { globals: scope });
    if (typeof result?.destroy === 'function') result.destroy();
    if (capture) {
      flush();
      const raw = readCaptured();
      if (raw) report('output', raw.replace(/\n$/, ''), raw);
      else report('message', 'Finished without printed output.', '');
    } else if (output.length) report('output', output.join('\n'));
    else report('message', 'Finished without printed output.');
  } catch (error) {
    if (capture) {
      try { flush(); } catch { /* Keep the original exception if output cannot be flushed. */ }
      const raw = readCaptured();
      if (raw) output.push(raw.replace(/\n$/, ''));
    }
    report('traceback', [...output, String(error)].join('\n'));
  } finally {
    scope.destroy();
  }
};
