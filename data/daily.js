// DAILY UPDATE: edit only this file
window.DAILY = {
  date: "Monday, 14 December 2026",
  updated: "12:25 Dubai time",
  telegram: "https://t.me/beasttrader03",
  mental: "Play the range, not the middle. Let the hourly close decide, not your bias.",
  focus: [
    { asset: "Bitcoin", bias: "Bearish below 48,000",
      read: "Intraday: short scenario from the 47,800–48,000 supply, target 47,040, invalid above 48,095. Long scenario only after a sweep of 47,000 and a reclaim of the daily low, targeting the daily high. Weekly: still playing the range 45,800–49,000.",
      flip: "Above 48,000 the short bias is off. A sweep of 47,000 + reclaim of the daily low opens the intraday long.",
      chart: "https://www.tradingview.com/chart/?symbol=BITSTAMP:BTCUSD" },
    { asset: "Gold", bias: "Bullish above 3,660",
      read: "Looking more bullish than Bitcoin. The trend line is holding price on the 4H. More likely outcome: price goes up first to 3,900 to build liquidity. A rejection there marks a high at 3,900, under the higher-timeframe resistance.",
      flip: "A 4H close below 3,660 (the trend line) = price heads to the lows, around 3,505–3,520.",
      chart: "https://www.tradingview.com/chart/?symbol=OANDA:XAUUSD" }
  ],
  levels: {
    "Bitcoin": [
      { level: "Deviation high", price: 51700, role: "Resistance", note: "The fake move above the range." },
      { level: "Range high", price: 48700, role: "Resistance", note: "49k area." },
      { level: "Short invalidation", price: 48095, role: "Resistance", note: "Above here the intraday short is off." },
      { level: "Supply (47,800–48,000)", price: 47800, role: "Bias line", note: "Short scenario from here. Below 48,000 = short bias." },
      { level: "Intraday short target", price: 47040, role: "Target", note: "" },
      { level: "Sweep level", price: 47000, role: "Support", note: "Sweep + reclaim of the daily low = intraday long." },
      { level: "Support (Friday reaction)", price: 46000, role: "Support", note: "" },
      { level: "Range low", price: 45800, role: "Support", note: "Bottom of the range." }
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
