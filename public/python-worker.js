const base = 'https://cdn.jsdelivr.net/pyodide/v0.27.7/full/';
let runtime;

self.onmessage = async ({ data: { source, input, localized } }) => {
  const report = (status, text) => self.postMessage(localized ? { status, text } : text);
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
  const lines = input ? input.split("\n") : [];
  runtime.setStdin({ stdin: () => lines.shift() ?? null });
  const scope = runtime.toPy({});
  try {
    await runtime.loadPackagesFromImports(source, { messageCallback: () => {} });
    runtime.setStdout({ batched: (line) => output.push(line) });
    runtime.setStderr({ batched: (line) => output.push(line) });
    const result = await runtime.runPythonAsync(source, { globals: scope });
    if (typeof result?.destroy === 'function') result.destroy();
    if (output.length) report('output', output.join('\n'));
    else report('message', 'Finished without printed output.');
  } catch (error) {
    report('traceback', [...output, String(error)].join('\n'));
  } finally {
    scope.destroy();
  }
};
