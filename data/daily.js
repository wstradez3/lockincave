// DAILY UPDATE: edit only this file
window.DAILY = {
  date: "Wednesday, 16 December 2026",
  updated: "12:30 Dubai time",
  telegram: "https://t.me/beasttrader03",
  mental: "Play the range, not the middle. Let the hourly close decide, not your bias.",
  focus: [
    { asset: "Bitcoin", bias: "Bearish below 45,220",
      read: "Chart of the day: a clean bearish sequence of lower highs and lower lows. That's all you need to know. Waiting for a reaction from the 0.618 retracement at 44,700 to look for possible shorts.",
      flip: "Price back above the last lower high at 45,220 breaks the bearish sequence.",
      chart: "https://www.tradingview.com/chart/?symbol=BITSTAMP:BTCUSD" },
    { asset: "Gold", bias: "Bullish above 3,660",
      read: "Looking more bullish than Bitcoin. The trend line is holding price on the 4H. More likely outcome: price goes up first to 3,900 to build liquidity. A rejection there marks a high at 3,900, under the higher-timeframe resistance.",
      flip: "A 4H close below 3,660 (the trend line) = price heads to the lows, around 3,505–3,520.",
      chart: "https://www.tradingview.com/chart/?symbol=OANDA:XAUUSD" }
  ],
  levels: {
    "Bitcoin": [
      { level: "High (15 Dec)", price: 45908, role: "Resistance", note: "Top of the sequence." },
      { level: "Last lower high", price: 45220, role: "Bias line", note: "Below = bearish. Above = sequence broken." },
      { level: "0.786 retracement", price: 44936, role: "Resistance", note: "" },
      { level: "0.618 retracement", price: 44713, role: "Resistance", note: "Watching for a reaction here to short." },
      { level: "Lower low", price: 43892, role: "Target", note: "Last low of the sequence." },
      { level: "Demand zone (43,640–43,800)", price: 43800, role: "Support", note: "" }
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
