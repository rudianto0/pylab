const PYTORCH_TEMPLATE = `# Template PyTorch Siap Jalan di Google Colab (GPU/CPU)
import torch
import torch.nn as nn
from torch.utils.data import TensorDataset, DataLoader
from sklearn.datasets import make_moons
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler

device = torch.device("cuda" if torch.cuda.is_available() else "cpu")
print("Device:", device)

# 1. Data & Split (Anti Data Leakage!)
X, y = make_moons(n_samples=600, noise=0.18, random_state=42)
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.25, random_state=42)

scaler = StandardScaler()
X_train = scaler.fit_transform(X_train)
X_test = scaler.transform(X_test)

train_ds = TensorDataset(torch.tensor(X_train, dtype=torch.float32), torch.tensor(y_train, dtype=torch.float32).unsqueeze(1))
train_loader = DataLoader(train_ds, batch_size=32, shuffle=True)

# 2. Definisi Model nn.Module
class MiniMLP(nn.Module):
    def __init__(self):
        super().__init__()
        self.net = nn.Sequential(
            nn.Linear(2, 16),
            nn.ReLU(),
            nn.Dropout(0.1),
            nn.Linear(16, 16),
            nn.ReLU(),
            nn.Linear(16, 1),
        )

    def forward(self, x):
        return self.net(x)

model = MiniMLP().to(device)
criterion = nn.BCEWithLogitsLoss()
optimizer = torch.optim.AdamW(model.parameters(), lr=1e-2)

# 3. Training Loop Standar PyTorch
for epoch in range(1, 51):
    model.train()
    total_loss = 0.0
    for xb, yb in train_loader:
        xb, yb = xb.to(device), yb.to(device)
        optimizer.zero_grad()
        logits = model(xb)
        loss = criterion(logits, yb)
        loss.backward()
        optimizer.step()
        total_loss += loss.item()
    if epoch % 10 == 0:
        print(f"Epoch {epoch:02d} | Train Loss: {total_loss / len(train_loader):.4f}")

# 4. Evaluasi pada Test Set
model.eval()
with torch.no_grad():
    X_te = torch.tensor(X_test, dtype=torch.float32).to(device)
    y_te = torch.tensor(y_test, dtype=torch.float32).unsqueeze(1).to(device)
    preds = (torch.sigmoid(model(X_te)) >= 0.5).float()
    acc = (preds == y_te).float().mean().item()
    print(f"Akurasi Test Set (PyTorch): {acc:.3f}")
`;

function toSourceLines(text: string): string[] {
  return text.split("\n").map((line, i, arr) => (i < arr.length - 1 ? `${line}\n` : line));
}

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
        source: [
          `# LearnPy Lab — ${title}\n`,
          "\n",
          `${description}\n`,
          "\n",
          "Notebook ini berisi kode latihanmu dari browser **ditambah** template **PyTorch nyata** (`nn.Module`, `DataLoader`, `AdamW`, training & eval loop) yang siap dijalankan di Google Colab.",
        ],
      },
      {
        cell_type: "code",
        execution_count: null,
        metadata: {},
        outputs: [],
        source: toSourceLines(code),
      },
      {
        cell_type: "markdown",
        metadata: {},
        source: ["## Lanjutan PyTorch (nn.Module + Anti-Leakage Pipeline + GPU)\n"],
      },
      {
        cell_type: "code",
        execution_count: null,
        metadata: {},
        outputs: [],
        source: toSourceLines(PYTORCH_TEMPLATE),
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
