// DAILY UPDATE: edit only this file
window.DAILY = {
  date: "Sunday, 13 December 2026 · Weekly report",
  updated: "17:20 Dubai time",
  telegram: "https://t.me/beasttrader03",
  mental: "Play the range, not the middle. Let the hourly close decide, not your bias.",
  focus: [
    { asset: "Bitcoin", bias: "Range · short term short",
      read: "Range high around 48,700–49,000, range low around 45,800. The move from 49k to 51k+ was a deviation, a fake play, and I expect it to get tagged again. Huge reaction from the 46,000 area on Friday, which marks it as strong support. I expect price to go over 49,000 this week. Short term, I'm in shorts and playing the range.",
      flip: "Hourly closes back below 49,000 after the push = we break 46,000 and can go to the lowest target around 43,000. If we go to 46,000 first, reclaim and hold before 49k–50k, long is the play.",
      chart: "https://www.tradingview.com/chart/?symbol=BITSTAMP:BTCUSD" },
    { asset: "Gold", bias: "Bullish above 3,660",
      read: "Looking more bullish than Bitcoin. The trend line is holding price on the 4H. More likely outcome: price goes up first to 3,900 to build liquidity. A rejection there marks a high at 3,900, under the higher-timeframe resistance.",
      flip: "A 4H close below 3,660 (the trend line) = price heads to the lows, around 3,505–3,520.",
      chart: "https://www.tradingview.com/chart/?symbol=OANDA:XAUUSD" }
  ],
  levels: {
    "Bitcoin": [
      { level: "Deviation high", price: 51700, role: "Resistance", note: "The fake move above the range. Expect it to be tagged." },
      { level: "Range high", price: 48700, role: "Bias line", note: "49k area. Watch hourly closes back below it." },
      { level: "Support (Friday reaction)", price: 46000, role: "Support", note: "Huge reaction here on Friday. Reclaim + hold = long." },
      { level: "Range low", price: 45800, role: "Support", note: "Bottom of the range." },
      { level: "Lowest target", price: 43000, role: "Target", note: "If 46,000 breaks." }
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
