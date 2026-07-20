export const SYMPTOMS = [
  'Itching',
  'Burning',
  'Redness',
  'Blistering',
  'Cracking',
  'Swelling',
  'Dry skin',
  'Weeping',
  'Thickened skin',
]

export const HAND_OPTIONS = [
  'Left palm',
  'Right palm',
  'Both palms',
  'Neither',
]

export const COMMON_PRODUCTS = [
  'Hand sanitiser',
  'Dish soap',
  'Hand soap',
  'Moisturiser',
  'Sunscreen',
  'Laundry detergent',
  'Latex gloves',
]

export const COMMON_MATERIALS = [
  'Nickel (jewellery)',
  'Rubber',
  'Latex',
  'Wool',
  'Leather',
  'Metal tools',
]

export const COMMON_FOODS = [
  'Raw garlic',
  'Onion',
  'Citrus',
  'Tomato',
  'Raw potato',
  'Chilli/peppers',
]

export const COMMON_ACTIVITIES = [
  'Washing dishes by hand',
  'Gardening',
  'Cleaning',
  'Cooking',
  'Handwashing (frequent)',
  'Wearing gloves',
]

// Severity 1-10, green -> red
export function severityColor(severity) {
  const stops = [
    [0, '#4a9d5f'],   // green
    [3, '#8bb84a'],
    [5, '#e0b73c'],
    [7, '#e08a3c'],
    [10, '#c0392b'],  // red
  ]
  const clamped = Math.max(1, Math.min(10, severity))
  for (let i = 0; i < stops.length - 1; i++) {
    const [s1, c1] = stops[i]
    const [s2, c2] = stops[i + 1]
    if (clamped >= s1 && clamped <= s2) {
      const t = (clamped - s1) / (s2 - s1)
      return mixHex(c1, c2, t)
    }
  }
  return stops[stops.length - 1][1]
}

function mixHex(hexA, hexB, t) {
  const a = hexToRgb(hexA)
  const b = hexToRgb(hexB)
  const r = Math.round(a.r + (b.r - a.r) * t)
  const g = Math.round(a.g + (b.g - a.g) * t)
  const bl = Math.round(a.b + (b.b - a.b) * t)
  return `rgb(${r}, ${g}, ${bl})`
}

function hexToRgb(hex) {
  const n = parseInt(hex.slice(1), 16)
  return { r: (n >> 16) & 255, g: (n >> 8) & 255, b: n & 255 }
}
