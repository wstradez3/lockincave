// DAILY UPDATE: edit only this file
window.DAILY = {
  date: "Thursday, 24 December 2026",
  updated: "13:25 Dubai time",
  telegram: "https://t.me/beasttrader03",
  mental: "Review your losses, understand what went wrong, and come back sharper.",
  focus: [
    { asset: "Bitcoin", bias: "Bullish above 47,500",
      read: "Price is very bullish short term. We reclaimed 47.4k, the level I was highlighting before. Now looking for longs: 47,500 is huge support. Expecting consolidation between 47,500 and 48,000 before a push to the upside.",
      flip: "Losing 47,500 cancels the long idea.",
      chart: "https://www.tradingview.com/chart/?symbol=BITSTAMP:BTCUSD" },
    { asset: "Gold", bias: "Bullish above 3,660",
      read: "Looking more bullish than Bitcoin. The trend line is holding price on the 4H. More likely outcome: price goes up first to 3,900 to build liquidity. A rejection there marks a high at 3,900, under the higher-timeframe resistance.",
      flip: "A 4H close below 3,660 (the trend line) = price heads to the lows, around 3,505–3,520.",
      chart: "https://www.tradingview.com/chart/?symbol=OANDA:XAUUSD" }
  ],
  levels: {
    "Bitcoin": [
      { level: "Top of consolidation", price: 48000, role: "Resistance", note: "Expecting a range between 47,500 and 48,000 before the push." },
      { level: "Huge support", price: 47500, role: "Bias line", note: "Longs from here. Losing it cancels the idea." },
      { level: "Reclaimed level", price: 47400, role: "Support", note: "The level highlighted before, now reclaimed." }
    ],
    "Gold": [
      { level: "Higher-timeframe resistance (3,925–4,000)", price: 3925, role: "Resistance", note: "Upper side resistance." },
      { level: "Liquidity target", price: 3900, role: "Target", note: "Likely tagged first. Rejection = high marked." },
      { level: "Trend line (4H)", price: 3660, role: "Bias line", note: "Break and close below = heading to the lows." },
      { level: "Lows (3,505–3,520)", price: 3520, role: "Target", note: "Target if 3,660 breaks." }
    ]
  },
  news: [
    { day: "This week", time: "", event: "Check Forex Factory for US red-folder events", note: "" }
  ]
};
