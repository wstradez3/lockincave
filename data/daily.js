// DAILY UPDATE: edit only this file
window.DAILY = {
  date: "Tuesday, 8 December 2026",
  updated: "21:10 Dubai time",
  telegram: "https://t.me/beasttrader03",
  mental: "Know when to be aggressive and when to sit on the sidelines. No levels, no trade. The market will always be there.",
  focus: [
    { asset: "Bitcoin", bias: "Bearish",
      read: "Choppy consolidation over the last few hours, buyers still look weak. Liquidity is sitting above 48,500. The play into FOMC: price pushes into 48,500, grabs that liquidity and rejects. Rejection there = scaling into shorts, adding at 49,000. Target near 42,000.",
      flip: "Invalidation: a 4H hold above 48,500. A spike above that rejects is still fine. A 4H close that holds above is not.",
      chart: "https://www.tradingview.com/chart/?symbol=BITSTAMP:BTCUSD" },
    { asset: "Gold", bias: "Bearish below 3,780",
      read: "Gold is compressed in a range between 3,660 and 3,820. Price below 3,780 is likely forming a lower high on the higher timeframe.",
      flip: "Acceptance back above 3,780 = no lower high, and the 3,820 range high is back in play.",
      chart: "https://www.tradingview.com/chart/?symbol=OANDA:XAUUSD" }
  ],
  levels: {
    "Bitcoin": [
      { level: "Add area", price: 49000, role: "Resistance", note: "Adding to shorts here, on a spike above 48,500." },
      { level: "Liquidity + first rejection area", price: 48500, role: "Bias line", note: "Liquidity sits above. 4H hold above = idea invalid." },
      { level: "Target", price: 42000, role: "Target", note: "Take profit area." }
    ],
    "Gold": [
      { level: "Range high", price: 3820, role: "Resistance", note: "Top of the compression range." },
      { level: "Lower high area", price: 3780, role: "Bias line", note: "Below = lower high forming on the higher timeframe." },
      { level: "Range low", price: 3660, role: "Support", note: "Bottom of the compression range." }
    ]
  },
  news: [
    { day: "Wed 9 Dec", time: "23:00", event: "FOMC rate decision", note: "Volatility. Expect wicks through levels." },
    { day: "Wed 9 Dec", time: "23:30", event: "Fed press conference (Powell)", note: "" }
  ]
};
