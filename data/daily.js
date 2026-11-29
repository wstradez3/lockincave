// DAILY UPDATE: edit only this file
window.DAILY = {
  date: "Sunday, 29 November 2026",
  updated: "13:55 Dubai time",
  telegram: "https://t.me/beasttrader03",
  mental: "Big closes bring big emotions. Decide your reaction before the candle closes, not after.",
  focus: [
    { asset: "Bitcoin", bias: "Bearish",
      read: "Pivotal close coming. Yesterday BTC tried to get back above 59,800 and failed multiple times. Keeping it simple on the low timeframes: 58,800, the low made during Friday's session, is the level to reclaim.",
      flip: "A reclaim of 58,800 points to a monthly close above 60,000. Break and hold below it, and we go to new lows.",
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
    { day: "Sun 29 Nov", time: "Mon 04:00", event: "BTC weekly candle closes", note: "Sunday midnight UTC." },
    { day: "Mon 30 Nov", time: "Tue 04:00", event: "BTC monthly candle closes (November)", note: "The big one. Watch where it closes vs 60,000." }
  ]
};
