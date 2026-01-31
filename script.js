let alertTarget = null;
let chart;
const alertSound = new Audio("https://actions.google.com/sounds/v1/alarms/alarm_clock.ogg");

if (localStorage.getItem("auth") !== "true") {
  window.location.href = "login.html";
}
async function fetchBitcoinPrice() {
  const res = await fetch("https://api.coingecko.com/api/v3/simple/price?ids=bitcoin&vs_currencies=usd&include_24hr_change=true");
  const data = await res.json();

  const price = data.bitcoin.usd;
  const change = data.bitcoin.usd_24h_change;

  document.getElementById("price").innerText = `$ ${price.toLocaleString()}`;

  const changeEl = document.getElementById("change");
  if (change >= 0) {
    changeEl.innerText = `📈 Alta de ${change.toFixed(2)}% (24h)`;
    changeEl.className = "up";
  } else {
    changeEl.innerText = `📉 Queda de ${change.toFixed(2)}% (24h)`;
    changeEl.className = "down";
  }

  generateSignal(change);
  checkAlert(price);
}

function generateSignal(change) {
  const signalEl = document.getElementById("signal");
  let text = "";
  let className = "";

  if (change <= -6) {
    text = "🟢 FORTE QUEDA — BOM MOMENTO PARA COMPRAR";
    className = "buy";
  } else if (change <= -2) {
    text = "🔵 PREÇO BAIXO — BOA REGIÃO PARA ACUMULAR / MANTER";
    className = "hold";
  } else if (change < 3) {
    text = "🟡 MERCADO INDECISO — MELHOR AGUARDAR";
    className = "wait";
  } else if (change < 7) {
    text = "🟠 ALTA MODERADA — CONSIDERE MANTER OU REALIZAR PARTE DO LUCRO";
    className = "hold";
  } else {
    text = "🔴 ALTA FORTE — POSSÍVEL HORA DE VENDER";
    className = "sell";
  }

  signalEl.innerText = text;
  signalEl.className = className;
}

function setAlert() {
  const value = document.getElementById("alertPrice").value;
  alertTarget = parseFloat(value);
  if (!alertTarget) return;

  document.getElementById("alertStatus").innerText =
    "🚨 Alerta ativado para $" + alertTarget.toLocaleString();
}

function checkAlert(price) {
  if (alertTarget && price >= alertTarget) {
    alertSound.play();
    alert("🚨 Bitcoin atingiu o preço alvo!");
    alertTarget = null;
    document.getElementById("alertStatus").innerText = "";
  }
}

async function fetchChartData() {
  const res = await fetch("https://api.coingecko.com/api/v3/coins/bitcoin/market_chart?vs_currency=usd&days=1");
  const data = await res.json();

  const prices = data.prices.map(p => p[1]);
  const labels = data.prices.map(p => new Date(p[0]).getHours() + ":00");

  const firstPrice = prices[0];
  const lastPrice = prices[prices.length - 1];
  const lineColor = lastPrice >= firstPrice ? "#22c55e" : "#ef4444";

  const ctx = document.getElementById("btcChart").getContext("2d");

  chart = new Chart(ctx, {
    type: "line",
    data: {
      labels: labels,
      datasets: [{
        label: "Preço BTC (USD)",
        data: prices,
        borderColor: lineColor,
        backgroundColor: lineColor + "33",
        borderWidth: 2,
        tension: 0.2,
        fill: true
      }]
    },
    options: {
      responsive: true,
      plugins: { legend: { labels: { color: "white" } } },
      scales: {
        x: { ticks: { color: "white" } },
        y: { ticks: { color: "white" } }
      }
    }
  });
}

fetchBitcoinPrice();
fetchChartData();
setInterval(fetchBitcoinPrice, 60000);

function logout() {
  localStorage.removeItem("auth");
  window.location.href = "login.html";
}
