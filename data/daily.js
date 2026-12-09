// DAILY UPDATE: edit only this file
window.DAILY = {
  date: "Wednesday, 9 December 2026",
  updated: "09:45 Dubai time",
  telegram: "https://t.me/beasttrader03",
  mental: "FOMC day. Let the release candle print first. The first move is often the fake one.",
  focus: [
    { asset: "Bitcoin", bias: "Bearish",
      read: "Choppy consolidation over the last few hours, buyers still look weak. Liquidity is sitting above 48,500. The play into FOMC: price pushes into 48,500, grabs that liquidity and rejects. Rejection there = scaling into shorts, adding at 49,000. Target near 42,000.",
      flip: "Invalidation: a 4H hold above 48,500. A spike above that rejects is still fine. A 4H close that holds above is not.",
      chart: "https://www.tradingview.com/chart/?symbol=BITSTAMP:BTCUSD" },
    { asset: "Gold", bias: "Range into FOMC",
      read: "Calm for two days, but it won't be today: it's FOMC day. Watching where price trades into the release. A pump into the 3,820 area followed by a 15m close back below 3,820 = bearish.",
      flip: "Bull side: a wick below the support zone (3,748–3,758) that holds and closes back inside = long.",
      chart: "https://www.tradingview.com/chart/?symbol=OANDA:XAUUSD" }
  ],
  levels: {
    "Bitcoin": [
      { level: "Add area", price: 49000, role: "Resistance", note: "Adding to shorts here, on a spike above 48,500." },
      { level: "Liquidity + first rejection area", price: 48500, role: "Bias line", note: "Liquidity sits above. 4H hold above = idea invalid." },
      { level: "Target", price: 42000, role: "Target", note: "Take profit area." }
    ],
    "Gold": [
      { level: "Range high / resistance", price: 3824, role: "Resistance", note: "Pump into here + 15m close back below 3,820 = bearish." },
      { level: "Mid-range line", price: 3779, role: "Bias line", note: "Price has chopped around this for two days." },
      { level: "Support zone (3,748–3,758)", price: 3758, role: "Support", note: "Wick below and hold = long." }
    ]
  },
  news: [
    { day: "Wed 9 Dec", time: "18:45", event: "Bank of Canada rate decision", note: "Expected: hike to 2.75%." },
    { day: "Wed 9 Dec", time: "23:00", event: "FOMC rate decision + dot plot", note: "~95% priced for a 25bp hike to 4.00–4.25%. The dot plot is the real event." },
    { day: "Wed 9 Dec", time: "23:30", event: "Fed press conference (Warsh)", note: "Volatility. Expect wicks through levels." }
  ]
};
