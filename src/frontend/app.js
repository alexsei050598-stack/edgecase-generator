const featureNameInput = document.getElementById('featureName');
const domainSelect = document.getElementById('domain');
const formatSelect = document.getElementById('format');
const maxItemsInput = document.getElementById('maxItems');
const resultsEl = document.getElementById('results');
const statusEl = document.getElementById('status');
const subtitleEl = document.getElementById('subtitle');

let lastResponse = null;

function getSelectedScenarioTypes() {
  return [...document.querySelectorAll('.checkbox-grid input:checked')].map((el) => el.value);
}

function showStatus(message, isError = false) {
  statusEl.textContent = message;
  statusEl.classList.remove('hidden', 'error');
  if (isError) statusEl.classList.add('error');
}

function hideStatus() {
  statusEl.classList.add('hidden');
  statusEl.classList.remove('error');
}

function renderResults(data) {
  lastResponse = data;
  subtitleEl.textContent = `Фича: ${data.feature_name} • кейсов: ${data.total}`;
  resultsEl.classList.remove('empty-state');

  if (!data.items || data.items.length === 0) {
    resultsEl.innerHTML = `<div class="empty-card"><h3>Ничего не найдено</h3><p>Попробуй другие типы сценариев.</p></div>`;
    return;
  }

  resultsEl.innerHTML = data.items.map((item, index) => {
    const stepsHtml = item.steps?.length
      ? `<ol class="steps">${item.steps.map((step) => `<li>${step}</li>`).join('')}</ol>`
      : '<div class="notes">Для этого формата шаги не сформированы.</div>';

    return `
      <article class="case-card">
        <div class="case-top">
          <div>
            <div class="case-title">${index + 1}. ${item.title}</div>
            <div class="tags">
              <span class="tag">${item.category}</span>
              <span class="tag">${data.output_format}</span>
            </div>
          </div>
          <div class="priority">${item.priority}</div>
        </div>

        <div class="section-title">Шаги</div>
        ${stepsHtml}

        ${item.expected_result ? `
          <div class="section-title">Ожидаемый результат</div>
          <div>${item.expected_result}</div>
        ` : ''}

        ${item.notes ? `<div class="notes">${item.notes}</div>` : ''}
      </article>
    `;
  }).join('');
}

async function generate() {
  const feature_name = featureNameInput.value.trim();
  if (!feature_name) {
    showStatus('Сначала введи название фичи.', true);
    return;
  }

  const scenario_types = getSelectedScenarioTypes();
  if (!scenario_types.length) {
    showStatus('Выбери хотя бы один тип сценария.', true);
    return;
  }

  hideStatus();
  showStatus('Генерирую кейсы...');

  const payload = {
    feature_name,
    domain: domainSelect.value,
    scenario_types,
    output_format: formatSelect.value,
    max_items: Number(maxItemsInput.value || 8),
  };

  try {
    const response = await fetch('/api/generate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.detail || 'Ошибка генерации');
    }

    renderResults(data);
    showStatus('Готово.');
  } catch (error) {
    console.error(error);
    showStatus(`Ошибка: ${error.message}`, true);
  }
}

function buildExportText() {
  if (!lastResponse?.items?.length) return '';

  return lastResponse.items.map((item, index) => {
    const steps = item.steps?.length
      ? item.steps.map((step, i) => `${i + 1}. ${step}`).join('\n')
      : '—';

    return [
      `${index + 1}. ${item.title}`,
      `Category: ${item.category}`,
      `Priority: ${item.priority}`,
      `Steps:\n${steps}`,
      item.expected_result ? `Expected: ${item.expected_result}` : '',
      item.notes ? `Notes: ${item.notes}` : '',
    ].filter(Boolean).join('\n');
  }).join('\n\n------------------------------\n\n');
}

function copyResults() {
  const text = buildExportText();
  if (!text) {
    showStatus('Сначала сгенерируй кейсы.', true);
    return;
  }

  navigator.clipboard.writeText(text)
    .then(() => showStatus('Результат скопирован.'))
    .catch(() => showStatus('Не удалось скопировать результат.', true));
}

function downloadResults() {
  const text = buildExportText();
  if (!text) {
    showStatus('Сначала сгенерируй кейсы.', true);
    return;
  }

  const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = 'edge-cases.txt';
  link.click();
  URL.revokeObjectURL(link.href);
  showStatus('Файл скачан.');
}

document.getElementById('generateBtn').addEventListener('click', generate);
document.getElementById('copyBtn').addEventListener('click', copyResults);
document.getElementById('downloadBtn').addEventListener('click', downloadResults);

document.getElementById('fillPaymentBtn').addEventListener('click', () => {
  featureNameInput.value = 'Оплата услуг';
});

document.getElementById('fillTransferBtn').addEventListener('click', () => {
  featureNameInput.value = 'Перевод по номеру телефона';
});
