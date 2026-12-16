// 1. DATA: one source of truth
const drugs = [
  { name: "Amoxicillin 500mg", qty: 240, exp: "2027-08-31"},
  { name: "Paracetamol 500mg", qty: 14, exp: "2027-03-31"},
  { name: "Artemether/Lumefantrine", qty: 14, exp: "2027-01-31"},
];

const LOW_STOCK = 20;
const EXPIRY_DAYS = 90;

const list = document.querySelector("#drug-list");
const search = document.querySelector("#search");
const addBtn = document.querySelector("#add-btn");
const totalEl = document.querySelector("#total-count");
const lowEl = document.querySelector("#low-count");

// 2. LOGIC: decide the status
function getStatus(drug) {
  const daysLeft = (new Date(drug.exp) - new Date()) / 86400000;
  if (daysLeft <= EXPIRY_DAYS) return { cls: "badge-expiring", label: "Expiring" };
  if (drug.qty < LOW_STOCK) return { cls: "badge-low", label: "Low" };
  return { cls: "badge-ok", label: "In stock" };
}

function formatDate(iso) {
  return new Date(iso).toLocaleDateString("en-GB", { month: "short", year: "numeric" });
}

// Stops typed text from being read as HTML
function escapeHTML(text) {
  const div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}

// 3. DISPLAY: draw the cards
function render(items) {
  if (items.length === 0) {
    list.innerHTML = "<p>No drugs found.</p>";
    return;
  }
  list.innerHTML = items.map(d => {
    const s = getStatus(d);
    return `
      <article class="drug">
        <div>
          <h3 class="drug-name">${escapeHTML(d.name)}</h3>
          <p class="drug-info">Qty ${d.qty} &middot; Exp ${formatDate(d.exp)}</p>
        </div>
        <span class="badge ${s.cls}">${s.label}</span>
      </article>`;
  }).join("");
}

// 4. STATS: calculate from the array
function updateStats() {
  totalEl.textContent = drugs.length;
  lowEl.textContent = drugs.filter(d => d.qty < LOW_STOCK).length;
}

// 5. SEARCH
search.addEventListener("input", () => {
  const q = search.value.trim().toLowerCase();
  render(drugs.filter(d => d.name.toLowerCase().includes(q)));
});

// 6. ADD (simple version using prompts)
addBtn.addEventListener("click", () => {
  const name = prompt("Drug name:");
  if (!name) return;
  const qty = Number(prompt("Quantity:"));
  const exp = prompt("Expiry date (YYYY-MM-DD):");

  if (!Number.isInteger(qty) || qty < 0 || isNaN(new Date(exp))) {
    alert("Please enter a valid quantity and date.");
    return;
  }

  drugs.push({ name: name.trim(), qty, exp });
  search.value = "";
  render(drugs);
  updateStats();
});

// START
render(drugs);
updateStats();
