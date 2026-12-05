/**
 * Student Tools Utilities
 * Handles the logic for Live Exchange Rates and World Clock
 */

document.addEventListener('DOMContentLoaded', () => {
  initExchangeRates();
  initWorldClock();
});

async function initExchangeRates() {
  const rateJpyEl = document.getElementById('rate-jpy');
  const rateGbpEl = document.getElementById('rate-gbp');

  if (!rateJpyEl || !rateGbpEl) return;

  try {
    // We use an open exchange rate API with BDT as base
    const response = await fetch('https://open.er-api.com/v6/latest/BDT');
    if (!response.ok) throw new Error('Network response was not ok');
    
    const data = await response.json();
    
    if (data && data.rates) {
      const jpyRate = data.rates.JPY;
      const gbpRate = data.rates.GBP;

      // Format to 2 decimal places
      rateJpyEl.textContent = jpyRate.toFixed(2);
      rateGbpEl.textContent = gbpRate.toFixed(4); // GBP is usually smaller, show 4 decimals
    }
  } catch (error) {
    console.error('Error fetching exchange rates:', error);
    rateJpyEl.textContent = 'Unavailable';
    rateGbpEl.textContent = 'Unavailable';
  }
}

function initWorldClock() {
  const clocks = {
    dhaka: { time: document.getElementById('clock-dhaka'), date: document.getElementById('date-dhaka'), tz: 'Asia/Dhaka' },
    tokyo: { time: document.getElementById('clock-tokyo'), date: document.getElementById('date-tokyo'), tz: 'Asia/Tokyo' },
    london: { time: document.getElementById('clock-london'), date: document.getElementById('date-london'), tz: 'Europe/London' }
  };

  function updateClocks() {
    const now = new Date();

    const timeOptions = { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: true };
    const dateOptions = { weekday: 'short', month: 'short', day: 'numeric' };

    for (const city in clocks) {
      if (clocks[city].time && clocks[city].date) {
        clocks[city].time.textContent = now.toLocaleTimeString('en-US', { ...timeOptions, timeZone: clocks[city].tz });
        clocks[city].date.textContent = now.toLocaleDateString('en-US', { ...dateOptions, timeZone: clocks[city].tz });
      }
    }
  }

  // Update immediately, then every second
  updateClocks();
  setInterval(updateClocks, 1000);
}
