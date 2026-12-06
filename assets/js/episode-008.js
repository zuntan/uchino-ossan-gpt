(() => {
  'use strict';
  const simulator = document.querySelector('[data-hangover]');
  if (!simulator) return;
  const slider = simulator.querySelector('input[type="range"]');
  const hour = simulator.querySelector('[data-hours]');
  const status = simulator.querySelector('[data-status]');
  const states = [
    { name: '頭痛', initial: 85, decay: 3.5 },
    { name: '吐き気', initial: 95, decay: 2 },
    { name: '倦怠感', initial: 80, decay: 12 },
    { name: '後悔', initial: 100, decay: 5 },
  ];
  function update() {
    const hours = Math.max(0, Math.min(24, Number(slider.value)));
    hour.value = String(hours);
    hour.textContent = String(hours);
    slider.setAttribute('aria-valuetext', `${hours}時間`);
    for (const [index, state] of states.entries()) {
      const value = Math.round(state.initial * Math.exp(-hours / state.decay));
      const row = simulator.querySelector(`[data-metric="${index}"]`);
      row.querySelector('[data-value]').textContent = `${value}%`;
      row.querySelector('[data-bar]').style.width = `${value}%`;
      row.querySelector('[role="meter"]').setAttribute('aria-valuenow', String(value));
    }
    status.textContent = hours < 2 ? '処理困難・強制割り込み頻発'
      : hours < 5 ? '通常タスクの遂行に支障あり'
      : hours < 10 ? '推論能力回復中・倦怠感あり'
      : hours < 18 ? '概ね正常・倦怠感が残存'
      : '通常稼働に近い状態';
  }
  slider.addEventListener('input', update);
  slider.disabled = false;
  update();
})();
