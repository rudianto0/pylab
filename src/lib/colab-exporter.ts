export function downloadColabNotebook(title: string, code: string, description: string) {
  const notebook = {
    nbformat: 4,
    nbformat_minor: 0,
    metadata: {
      colab: {
        provenance: [],
        name: `${title.replace(/[^a-zA-Z0-9_-]/g, "_")}.ipynb`,
      },
      kernelspec: {
        name: "python3",
        display_name: "Python 3",
      },
    },
    cells: [
      {
        cell_type: "markdown",
        metadata: {},
        source: [`# LearnPy Lab — ${title}\n`, `\n`, `${description}\n`],
      },
      {
        cell_type: "code",
        execution_count: null,
        metadata: {},
        outputs: [],
        source: code.split("\n").map((line, i, arr) => (i < arr.length - 1 ? `${line}\n` : line)),
      },
    ],
  };

  const blob = new Blob([JSON.stringify(notebook, null, 2)], {
    type: "application/x-ipynb+json",
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `learnpy-${title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}.ipynb`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
