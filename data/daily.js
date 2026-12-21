// DAILY UPDATE: edit only this file
window.DAILY = {
  date: "Monday, 21 December 2026",
  updated: "12:10 Dubai time",
  telegram: "https://t.me/beasttrader03",
  mental: "Context first, then the trade. Know where you are before you click.",
  focus: [
    { asset: "Bitcoin", bias: "Bearish below 46,400",
      read: "Price pushed towards 47.4k over the weekend but opened the week back near 46.4k, which is a strong resistance right now. Short term, looking for price to reject from this area and form a low, likely today or tomorrow. Once that low is in, I'll start looking for longs.",
      flip: "Today: below 46,400 = shorts only. Once a low forms (today/tomorrow), the focus switches to longs.",
      chart: "https://www.tradingview.com/chart/?symbol=BITSTAMP:BTCUSD" },
    { asset: "Gold", bias: "Bullish above 3,660",
      read: "Looking more bullish than Bitcoin. The trend line is holding price on the 4H. More likely outcome: price goes up first to 3,900 to build liquidity. A rejection there marks a high at 3,900, under the higher-timeframe resistance.",
      flip: "A 4H close below 3,660 (the trend line) = price heads to the lows, around 3,505–3,520.",
      chart: "https://www.tradingview.com/chart/?symbol=OANDA:XAUUSD" }
  ],
  levels: {
    "Bitcoin": [
      { level: "Weekend high", price: 47400, role: "Resistance", note: "Where price got to over the weekend." },
      { level: "Resistance / weekly open area", price: 46400, role: "Bias line", note: "Below = shorts today." }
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
