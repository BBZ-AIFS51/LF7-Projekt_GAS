// Colour variants of the presentation. In use: storm (chosen 01.12.2026);
// the others stay here so the deck can be switched back with ?theme=… in src/.
// The UI stays neutral grey on black with
// exactly one accent colour; the accent matches the colour of the printed case
// in the 3D model, so the device is the one bold element on every slide.
// Signal colours keep their meaning in every variant: red = alarm, green = ok.
//
// build.mjs sets window.GAS_THEME_NAME per output file. In praesentation/src a
// variant can be picked with ?theme=signal|polar|indigo|storm|glacier.

(function () {
  const THEMES = {
    // safety orange: the colour of warning signs and alarm hardware
    signal: {
      label: 'Signal',
      css: { accent: '#ff8a1f', 'accent-rgb': '255,138,31', 'on-accent': '#000', ok: '#30d158', 'ok-rgb': '48,209,88' },
      gl: { case: 0xe2601a, caseRough: 0.58, sheen: 0xffb27a, rim: 0xffb070, envSide: 0xffd6b0, envBack: 0x7a3a12, fan: 0xff8a1f, cardInk: '#1d1d1f', cardWaves: '#ff8a1f' }
    },
    // white case, accent in the ice blue of the OLED pixels
    polar: {
      label: 'Polar',
      css: { accent: '#7fd7ff', 'accent-rgb': '127,215,255', 'on-accent': '#000', ok: '#30d158', 'ok-rgb': '48,209,88' },
      gl: { case: 0xcfd2d6, caseRough: 0.58, sheen: 0xffffff, rim: 0x8fd2ff, envSide: 0xcfeaff, envBack: 0x2a5a7a, fan: 0x7fd7ff, cardInk: '#1d1d1f', cardWaves: '#3aa8e0' }
    },
    // midnight indigo case, lighter indigo as accent (#582EFF itself is too dark for text on black)
    indigo: {
      label: 'Indigo',
      css: { accent: '#9d8cff', 'accent-rgb': '157,140,255', 'on-accent': '#000', ok: '#52ffa5', 'ok-rgb': '82,255,165' },
      gl: { case: 0x17123f, caseRough: 0.66, sheen: 0x4a4470, rim: 0x7d6bff, envSide: 0xd8d0ff, envBack: 0x3a2aa0, fan: 0x9d8cff, cardInk: '#1d1d1f', cardWaves: '#582eff' }
    }
    ,
    // 60/30/10: storm grey stage, matte black case and surfaces, safety orange accent
    storm: {
      label: 'Storm',
      css: {
        bg: '#5a6068', 'bg-rgb': '90,96,104', ink: '#ffffff', 'ink-2': '#e6e8eb', muted: '#dfe2e5',
        surface: '#1c1d20', panel: 'rgba(28,29,32,.92)', line: 'rgba(255,255,255,.18)', edge: 'rgba(255,255,255,.28)',
        accent: '#ff5f00', 'accent-rgb': '255,95,0', 'on-accent': '#000', 'accent-ink': '#ffffff',
        ok: '#7ee2a0', 'ok-rgb': '126,226,160', mark: 'rgba(255,255,255,.5)', bullet: 'var(--accent)', chip: 'rgba(0,0,0,.28)',
        'th-bg': '#1c1d20', 'th-ink': '#ffffff', box: 'rgba(28,29,32,.95)', 'box-ink': '#ffffff', 'box-ink-2': '#c8ccd1',
        'code-bg': '#1c1d20', 'code-ink': '#d5d8dc', 'code-fn': '#ffffff', 'code-n': '#e6e8eb', 'code-s': '#c8ccd1', 'code-c': '#9399a1', 'code-k': '#ff5f00',
        'ram-fb': '#1c1d20', 'ram-used': '#3a3f45', 'ram-ink': '#ffffff',
        'plan-wall': '#1c1d20', 'plan-line': 'rgba(255,255,255,.45)', 'plan-door': '#e6e8eb', 'plan-unit': '#1c1d20',
        'hi-bg': 'rgba(28,29,32,.55)', 'st-on-bg': 'rgba(28,29,32,.95)', 'fan-fill': 'rgba(255,95,0,.13)'
      },
      gl: { bg: 0x5a6068, floor: 0x5a6068, shadow: 0.2, fanAlpha: 0.45, room: 0x15171a, case: 0x1c1d20, wedge: 0xff5f00, caseRough: 0.7, sheen: 0x5a6068, rim: 0xdfe6ee, envSide: 0xffffff, envBack: 0x5a6068, fan: 0xff5f00, cardInk: '#1c1d20', cardWaves: '#ff5f00' }
    },
    // 60/30/10: polar white stage, glacier blue case and surfaces, racing red accent
    glacier: {
      label: 'Glacier',
      css: {
        bg: '#f1f3f4', 'bg-rgb': '241,243,244', ink: '#1c1d20', 'ink-2': '#4a5058', muted: '#5f666e',
        surface: '#9cc6e0', panel: 'rgba(156,198,224,.95)', line: 'rgba(28,29,32,.12)', edge: 'rgba(28,29,32,.22)',
        accent: '#e4002b', 'accent-rgb': '228,0,43', 'on-accent': '#ffffff', 'accent-ink': '#e4002b',
        ok: '#1a7f37', 'ok-rgb': '26,127,55', 'on-ok': '#ffffff', alarm: '#e4002b', mark: '#7a8088', bullet: 'var(--accent)', chip: 'rgba(28,29,32,.07)',
        'th-bg': '#9cc6e0', 'th-ink': '#1c1d20', box: 'rgba(156,198,224,.96)', 'box-ink': '#1c1d20', 'box-ink-2': '#2b3036',
        'code-bg': '#ffffff', 'code-ink': '#2b3036', 'code-fn': '#1c1d20', 'code-n': '#1c1d20', 'code-s': '#4a5058', 'code-c': '#6b7178', 'code-k': '#e4002b',
        'ram-fb': '#9cc6e0', 'ram-used': '#cfe0ec', 'ram-ink': '#1c1d20',
        'plan-wall': '#9cc6e0', 'plan-line': '#5f666e', 'plan-door': '#4a5058', 'plan-unit': '#9cc6e0'
      },
      gl: { bg: 0xf1f3f4, floor: 0xf1f3f4, shadow: 0.16, room: 0x4a5058, case: 0x8dbad8, wedge: 0xe4002b, caseRough: 0.6, sheen: 0x9cc6e0, rim: 0xffffff, envSide: 0xffffff, envBack: 0x9cc6e0, fan: 0xe4002b, cardInk: '#1c1d20', cardWaves: '#e4002b' }
    }
  };
  let name = window.GAS_THEME_NAME;
  const m = /[?&]theme=(\w+)/.exec(location.search);
  if (m && THEMES[m[1]]) name = m[1];
  if (!THEMES[name]) name = 'signal';
  const t = THEMES[name];
  document.documentElement.dataset.theme = name;
  // as a <style> element, so the presenter window copies it with the rest
  const st = document.createElement('style');
  st.id = 'gas-theme';
  st.textContent = ':root{' + Object.keys(t.css).map((k) => '--' + k + ':' + t.css[k]).join(';') + '}';
  document.head.appendChild(st);
  window.GAS_THEME = t;
})();
