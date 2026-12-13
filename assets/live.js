// Live prices for BTC and gold, straight from public price feeds. Fails quietly.
(function(){
  const cache = {};
  async function getJSON(url){
    const r = await fetch(url, {cache:"no-store"});
    if (!r.ok) throw new Error(r.status);
    return r.json();
  }
  const sources = {
    BTC: [
      async () => Number((await getJSON("https://api.coinbase.com/v2/prices/BTC-USD/spot")).data.amount),
      async () => Number((await getJSON("https://api.binance.com/api/v3/ticker/price?symbol=BTCUSDT")).price)
    ],
    Gold: [
      async () => Number((await getJSON("https://api.gold-api.com/price/XAU")).price)
    ]
  };
  window.livePrice = async function(asset){
    const key = /^b/i.test(asset) ? "BTC" : /^g|xau/i.test(asset) ? "Gold" : null;
    if (!key) return null;
    const c = cache[key];
    if (c && Date.now() - c.t < 30000) return c.v;
    for (const fn of sources[key]) {
      try { const v = await fn(); if (Number.isFinite(v) && v > 0) { cache[key] = {v, t: Date.now()}; return v; } } catch (e) {}
    }
    return null;
  };
})();
