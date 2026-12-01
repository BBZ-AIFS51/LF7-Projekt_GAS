// Colour variants of the presentation. The UI stays neutral grey on black with
// exactly one accent colour; the accent matches the colour of the printed case
// in the 3D model, so the device is the one bold element on every slide.
// Signal colours keep their meaning in every variant: red = alarm, green = ok.
//
// build.mjs sets window.GAS_THEME_NAME per output file. In praesentation/src a
// variant can be picked with ?theme=signal|polar|indigo.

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
