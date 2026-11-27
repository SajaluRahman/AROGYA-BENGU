/* ============================================================
   dashboard.js – Dashboard rendering logic for Arogya
   ============================================================ */

const Dashboard = (() => {

  /* ---------- SVG Chart Helpers ---------- */
  const createBarChart = (data, labels, colors, maxVal, width = 600, height = 180) => {
    const barWidth = 40;
    const gap = (width - labels.length * barWidth) / (labels.length + 1);
    const max = maxVal || Math.max(...data, 1);

    let bars = '';
    let labelsSvg = '';

    data.forEach((val, i) => {
      const x = gap + i * (barWidth + gap);
      const barH = (val / max) * (height - 40);
      const y = height - barH - 25;
      const color = Array.isArray(colors) ? colors[i % colors.length] : colors;

      bars += `<rect class="chart-bar" x="${x}" y="${y}" width="${barWidth}" height="${barH}" rx="6" fill="${color}" opacity="0.85"/>`;
      bars += `<text x="${x + barWidth/2}" y="${y - 6}" text-anchor="middle" font-size="11" font-weight="600" fill="#1E293B">${val}</text>`;
      labelsSvg += `<text x="${x + barWidth/2}" y="${height - 6}" text-anchor="middle" font-size="10" fill="#94A3B8">${labels[i]}</text>`;
    });

    return `<svg class="chart-svg" viewBox="0 0 ${width} ${height}" preserveAspectRatio="xMidYMid meet">${bars}${labelsSvg}</svg>`;
  };

  const createMiniLineChart = (data, color = '#991B1B', width = 300, height = 100) => {
    if (!data || data.length < 2) return '';
    const max = Math.max(...data);
    const min = Math.min(...data);
    const range = max - min || 1;
    const stepX = width / (data.length - 1);

    let pathD = '';
    let dots = '';
    data.forEach((val, i) => {
      const x = i * stepX;
      const y = height - 15 - ((val - min) / range) * (height - 30);
      pathD += (i === 0 ? 'M' : 'L') + `${x},${y}`;
      dots += `<circle cx="${x}" cy="${y}" r="3.5" fill="${color}" stroke="#fff" stroke-width="1.5"/>`;
    });

    return `<svg class="mini-chart" viewBox="0 0 ${width} ${height}" preserveAspectRatio="xMidYMid meet">
      <path d="${pathD}" fill="none" stroke="${color}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
      ${dots}
    </svg>`;
  };

  const createProgressRing = (percent, color = '#991B1B', size = 80, strokeWidth = 6) => {
    const r = (size - strokeWidth) / 2;
    const c = 2 * Math.PI * r;
    const offset = c - (Math.min(percent, 100) / 100) * c;

    return `<svg class="progress-ring" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">
      <circle class="ring-bg" cx="${size/2}" cy="${size/2}" r="${r}" stroke-width="${strokeWidth}"/>
      <circle class="ring-fill" cx="${size/2}" cy="${size/2}" r="${r}" stroke="${color}" stroke-width="${strokeWidth}"
        stroke-dasharray="${c}" stroke-dashoffset="${offset}"
        style="transform:rotate(-90deg);transform-origin:center;"/>
    </svg>`;
  };

  /* ---------- Health tips ---------- */
  const healthTips = [
    "Drink a glass of warm water first thing in the morning to kickstart your metabolism.",
    "Take a 5-minute stretching break every hour if you have a desk job.",
    "Adding more vegetables to your plate can help you feel full with fewer calories.",
    "Quality sleep is as important as diet and exercise for your health.",
    "Walking 30 minutes a day can reduce your risk of heart disease significantly.",
    "Eating slowly helps you eat less and improves digestion.",
    "Replace one sugary drink a day with water – your body will thank you!",
    "Sunlight exposure for 15-20 minutes a day helps your body produce vitamin D.",
    "Stress management is key to overall health – try deep breathing exercises.",
    "Include fermented foods like curd and idli in your diet for gut health.",
    "Start your meals with a salad or soup to naturally control portion sizes.",
    "Taking the stairs instead of the elevator adds up to significant exercise over time.",
    "A handful of mixed nuts makes a great mid-morning snack for sustained energy.",
    "Eating dinner at least 2-3 hours before bedtime improves sleep quality."
  ];

  const getDailyTip = () => {
    const dayOfYear = Math.floor((new Date() - new Date(new Date().getFullYear(), 0, 0)) / 86400000);
    return healthTips[dayOfYear % healthTips.length];
  };

  /* ---------- Public API ---------- */
  return {
    createBarChart,
    createMiniLineChart,
    createProgressRing,
    getDailyTip
  };
})();

