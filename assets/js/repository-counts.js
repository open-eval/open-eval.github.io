// Shared live row counts for the homepage and OpenEval overview.
(function () {
  const endpoint = 'https://datasets-server.huggingface.co/size?dataset=Open-Eval-Commons%2FOpenEval';

  window.loadOpenEvalRepositoryCounts = async function () {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 15000);
    try {
      const response = await fetch(endpoint, { signal: controller.signal });
      if (!response.ok) throw new Error('Hugging Face HTTP ' + response.status);
      const data = await response.json();
      if (data.partial || data.pending?.length || data.failed?.length) {
        throw new Error('Dataset counts are incomplete');
      }
      const configs = data.size?.configs;
      const benchmarks = configs?.find(row => row.config === '_all_benchmarks')?.num_rows;
      function totalRows(suffix) {
        const rows = configs?.filter(row => row.config.endsWith(suffix));
        if (!rows?.length || rows.some(row => !Number.isSafeInteger(row.num_rows) || row.num_rows < 0)) {
          throw new Error('Dataset counts are unavailable');
        }
        return rows.reduce((sum, row) => sum + row.num_rows, 0);
      }
      const items = totalRows('.item');
      const responses = totalRows('.response');
      if (![benchmarks, items, responses].every(count => Number.isSafeInteger(count) && count >= 0)) {
        throw new Error('Dataset counts are unavailable');
      }
      return { benchmarks, items, responses };
    } finally {
      clearTimeout(timeout);
    }
  };
})();
