// DAILY UPDATE: edit only this file
window.DAILY = {
  date: "Wednesday, 2 December 2026",
  updated: "15:55 Dubai time",
  telegram: "https://t.me/beasttrader03",
  mental: "Let the candle close before you decide. A wick tells a different story than a body.",
  focus: [
    { asset: "Bitcoin", bias: "Possible bottom",
      read: "There's a chance we've set the bottom for the day: a double bottom on the 30-minute. Now I'm waiting for the reaction at the weekly open (59,981). Strong hourly body closes above it suggest a bottom.",
      flip: "Wick-type closes at the weekly open suggest a lower high instead, and more downside.",
      chart: "https://www.tradingview.com/chart/?symbol=BITSTAMP:BTCUSD" },
    { asset: "Gold", bias: "Update coming",
      read: "Fresh gold read coming. Yesterday: a sell area below 3,700, targets 3,586 and 3,507.",
      flip: "Yesterday's levels below still apply until updated.",
      chart: "https://www.tradingview.com/chart/?symbol=OANDA:XAUUSD" }
  ],
  levels: {
    "Bitcoin": [
      { level: "Range high (yesterday)", price: 61000, role: "Resistance", note: "Pump-to-dump level from yesterday." },
      { level: "Weekly open", price: 59981, role: "Bias line", note: "Strong hourly body closes above = bottom. Wicks = lower high." },
      { level: "Double bottom (30m)", price: 59800, role: "Support", note: "Possible bottom for the day. Approximate." }
    ],
    "Gold": [
      { level: "Sell area + supply (3,670–3,700)", price: 3700, role: "Resistance", note: "Can't clear above 3,700 = sell area." },
      { level: "First area of support (weekly low)", price: 3586, role: "Target", note: "First target." },
      { level: "Second support target", price: 3507, role: "Target", note: "Second target." }
    ]
  },
  news: [
    { day: "Wed 2 Dec", time: "", event: "Check Forex Factory for today's red-folder events", note: "" }
  ]
};
