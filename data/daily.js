// DAILY UPDATE: edit only this file
window.DAILY = {
  date: "Monday, 30 November 2026",
  updated: "19:00 Dubai time",
  telegram: "https://t.me/beasttrader03",
  mental: "The first setup you see is often the trap. Let price take the liquidity first, then act.",
  focus: [
    { asset: "Bitcoin", bias: "Bearish",
      read: "The higher timeframe is bearish and price is below all our levels. It's bouncing from no man's land, the middle with no real level. I'm waiting for lower highs into supply to short, not buying the bounce.",
      flip: "Levels update coming. Monthly close tonight: watch where it closes vs 60,000.",
      chart: "https://www.tradingview.com/chart/?symbol=BITSTAMP:BTCUSD" },
    { asset: "Gold", bias: "Update coming",
      read: "Fresh gold read coming. Friday's read: bullish while it holds 3,500.",
      flip: "Friday's levels: 3,742 above, 3,500 must hold.",
      chart: "https://www.tradingview.com/chart/?symbol=OANDA:XAUUSD" }
  ],
  levels: {
    "Bitcoin": [
      { level: "Monthly close target", price: 60000, role: "Resistance", note: "A reclaim of 58,800 points to a monthly close above here." },
      { level: "Failed high (Saturday)", price: 59800, role: "Resistance", note: "Price tried to get above it multiple times and failed." },
      { level: "Friday session low", price: 58800, role: "Bias line", note: "Reclaim = bullish close. Break and hold below = new lows." },
      { level: "November low", price: 55800, role: "Target", note: "New lows below here if 58,800 can't be reclaimed." }
    ],
    "Gold": [
      { level: "Pre-slide level (18 Nov)", price: 3742, role: "Resistance", note: "Reclaiming it would make the bounce real." },
      { level: "Thursday's close", price: 3567, role: "Support", note: "First support under price." },
      { level: "Hold level", price: 3500, role: "Bias line", note: "Gold just needs to keep holding this." },
      { level: "Wednesday's low", price: 3446, role: "Support", note: "15-month low. Held the 3,426–3,435 zone." }
    ]
  },
  news: [
    { day: "Mon 30 Nov", time: "Tue 04:00", event: "BTC monthly candle closes (November)", note: "The big one. Watch where it closes vs 60,000." }
  ]
};
