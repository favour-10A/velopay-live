// VeloPay Gateway Configuration
const APP_VERSION = "v1.0.0";
const MAX_TRANSFER_LIMIT = 500000;
const CURRENCY = "₦";

let txCounter = 1003;
let totalCount = 3;

const limitDisplay = document.getElementById("limit-display");
const versionPill = document.getElementById("version-pill");
const txCountEl = document.getElementById("tx-count");
const txLogEl = document.getElementById("tx-log");
const payBtn = document.getElementById("pay-btn");

limitDisplay.textContent = `${CURRENCY}${MAX_TRANSFER_LIMIT.toLocaleString()}`;
if (versionPill) versionPill.textContent = APP_VERSION;

payBtn.addEventListener("click", () => {
  const amount = 25000;
  txCounter += 1;
  totalCount += 1;

  const entry = document.createElement("li");
  entry.innerHTML = `<span class="tag-ok">[OK]</span> TX-${txCounter} · ${CURRENCY}${amount.toLocaleString()} · Settled (${APP_VERSION})`;
  txLogEl.prepend(entry);
  txCountEl.textContent = totalCount;
});
