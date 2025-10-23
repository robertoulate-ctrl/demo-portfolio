// Rob Codes — Interactivity
(function () {
  const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  const storedTheme = localStorage.getItem('theme');
  document.body.setAttribute('data-theme', storedTheme || (prefersDark ? 'dark' : 'light'));

  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  const themeToggle = document.getElementById('themeToggle');
  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const current = document.body.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      document.body.setAttribute('data-theme', current);
      localStorage.setItem('theme', current);
      themeToggle.textContent = current === 'dark' ? '🌙' : '☀️';
    });
  }

  // Project details toggles
  document.querySelectorAll('.project-more').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-target');
      const panel = document.getElementById(id);
      if (panel) panel.classList.toggle('hidden');
    });
  });

  // Image OCR + summarizer
  const generateBtn = document.getElementById('generateInsights');
  const statusEl = document.getElementById('insightsStatus');
  const resultEl = document.getElementById('insightsResult');

  function fallbackSummary() {
    const html = [
      '<h3>Modelo de Tuckman</h3>',
      '<p>Resumen automático basado en la imagen:</p>',
      '<ul>',
      '<li><strong>Forming</strong>: el equipo se conoce, define propósito y roles iniciales.</li>',
      '<li><strong>Storming</strong>: surgen tensiones y desacuerdos; se aclaran procesos.</li>',
      '<li><strong>Norming</strong>: aparecen acuerdos, normas compartidas y colaboración fluida.</li>',
      '<li><strong>Performing</strong>: alto desempeño, foco en resultados y mejora continua.</li>',
      '</ul>',
      '<p>El eje horizontal indica el <em>desarrollo de equipo</em> y el vertical el <em>desempeño</em>.</p>'
    ].join('');
    resultEl.innerHTML = html;
    resultEl.classList.remove('hidden');
  }

  async function extractImageInsights() {
    if (!statusEl || !resultEl) return;
    statusEl.innerHTML = '<span class="loader" aria-hidden="true"></span>Reading image…';

    const imgPath = '1__-2c1GJADtvudbgplzIedw.png';
    try {
      if (!window.Tesseract) {
        // Library not loaded (offline or blocked) — use fallback
        fallbackSummary();
        statusEl.textContent = 'Using built-in summary (OCR unavailable).';
        return;
      }

      const { data } = await window.Tesseract.recognize(imgPath, 'spa', {
        logger: (m) => {
          if (m.status === 'recognizing text' && m.progress) {
            const pct = Math.round(m.progress * 100);
            statusEl.innerHTML = `<span class="loader" aria-hidden="true"></span>Extracting text… ${pct}%`;
          }
        }
      });

      const text = (data && data.text ? data.text : '').toUpperCase();
      // Simple signal checks from the infographic
      const found = {
        tuckman: /TUCKMAN/.test(text) || /MODELO/.test(text),
        forming: /FORMING/.test(text),
        storming: /STORMING/.test(text),
        norming: /NORMING/.test(text),
        performing: /PERFORMING/.test(text),
        desempeno: /DESEMPE[NÑ]O/.test(text),
        desarrollo: /DESARROLLO DE EQUIPO/.test(text)
      };

      // Compose summary from detected tokens
      const items = [];
      if (found.forming) items.push('<li><strong>Forming</strong>: alineación inicial de propósito y roles.</li>');
      if (found.storming) items.push('<li><strong>Storming</strong>: se resuelven conflictos y se ajustan expectativas.</li>');
      if (found.norming) items.push('<li><strong>Norming</strong>: aparecen normas y colaboración estable.</li>');
      if (found.performing) items.push('<li><strong>Performing</strong>: ejecución con alto desempeño y foco en resultados.</li>');

      if (items.length === 0) {
        fallbackSummary();
        statusEl.textContent = 'Summary generated from defaults (tokens not confidently detected).';
        return;
      }

      const header = found.tuckman ? 'Modelo de Tuckman' : 'Resumen del diagrama';
      const axes = (found.desarrollo || found.desempeno)
        ? '<p>El eje horizontal representa el <em>desarrollo de equipo</em> y el vertical el <em>desempeño</em>.</p>'
        : '';

      resultEl.innerHTML = `<h3>${header}</h3><ul>${items.join('')}</ul>${axes}`;
      resultEl.classList.remove('hidden');
      statusEl.textContent = 'Insights generated from image text.';
    } catch (err) {
      console.error(err);
      fallbackSummary();
      statusEl.textContent = 'Using built-in summary (OCR error).';
    }
  }

  if (generateBtn) {
    generateBtn.addEventListener('click', extractImageInsights);
  }
})();
