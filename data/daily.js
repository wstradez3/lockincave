// DAILY UPDATE: edit only this file
window.DAILY = {
  date: "Tuesday, 8 December 2026",
  updated: "21:05 Dubai time",
  telegram: "https://t.me/beasttrader03",
  mental: "Know when to be aggressive and when to sit on the sidelines. No levels, no trade. The market will always be there.",
  focus: [
    { asset: "Bitcoin", bias: "Bearish",
      read: "Choppy consolidation over the last few hours, buyers still look weak. Liquidity is sitting above 48,500. The play into FOMC: price pushes into 48,500, grabs that liquidity and rejects. Rejection there = scaling into shorts, adding at 49,000. Target near 42,000.",
      flip: "Invalidation: a 4H hold above 48,500. A spike above that rejects is still fine. A 4H close that holds above is not.",
      chart: "https://www.tradingview.com/chart/?symbol=BITSTAMP:BTCUSD" },
    { asset: "Gold", bias: "Update coming",
      read: "No fresh gold read yet this week. Note: price is back above 3,700, so last week's sell-below-3,700 idea is no longer valid.",
      flip: "Fresh levels coming. Don't trade last week's levels.",
      chart: "https://www.tradingview.com/chart/?symbol=OANDA:XAUUSD" }
  ],
  levels: {
    "Bitcoin": [
      { level: "Add area", price: 49000, role: "Resistance", note: "Adding to shorts here, on a spike above 48,500." },
      { level: "Liquidity + first rejection area", price: 48500, role: "Bias line", note: "Liquidity sits above. 4H hold above = idea invalid." },
      { level: "Target", price: 42000, role: "Target", note: "Take profit area." }
    ],
    "Gold": [
      { level: "Old sell area (3,670–3,700), reclaimed", price: 3700, role: "Bias line", note: "Price is back above. Last week's short idea is invalid." },
      { level: "First support (weekly low), from 1 Dec", price: 3586, role: "Target", note: "Last week's level." },
      { level: "Second support, from 1 Dec", price: 3507, role: "Target", note: "Last week's level." }
    ]
  },
  news: [
    { day: "Wed 9 Dec", time: "23:00", event: "FOMC rate decision", note: "Volatility. Expect wicks through levels." },
    { day: "Wed 9 Dec", time: "23:30", event: "Fed press conference (Powell)", note: "" }
  ]
};
