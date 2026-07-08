/* Petally prototype — minimal flow state (not production code) */

const STORAGE_KEY = 'petally_proto';

function getState() {
  try {
    return JSON.parse(sessionStorage.getItem(STORAGE_KEY) || '{}');
  } catch {
    return {};
  }
}

function setState(partial) {
  const next = { ...getState(), ...partial };
  sessionStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  return next;
}

function initAppPage(activeNav) {
  const state = getState();
  if (!state.connected && !document.body.dataset.allowDisconnected) {
    window.location.href = 'index.html';
    return;
  }

  document.querySelectorAll('.nav-link').forEach((link) => {
    if (link.dataset.page === activeNav) link.classList.add('active');
  });

  const addrEl = document.getElementById('wallet-address');
  if (addrEl) {
    addrEl.textContent = state.address || '0x742d…8f3a';
  }

  const personaEl = document.getElementById('demo-persona');
  if (personaEl) {
    personaEl.value = state.persona || 'owner';
    personaEl.addEventListener('change', (e) => setState({ persona: e.target.value }));
  }

  document.getElementById('btn-disconnect')?.addEventListener('click', () => {
    sessionStorage.removeItem(STORAGE_KEY);
    window.location.href = 'index.html';
  });
}

function connectWallet() {
  setState({
    connected: true,
    address: '0x742d35Cc6634C0532925a3b844Bc454e4438f3a',
    demoMode: true,
    persona: 'owner',
  });
  window.location.href = 'home.html';
}

function simulateTx(containerId, fnName, demoSuccess = true) {
  const container = document.getElementById(containerId);
  if (!container) return;
  container.classList.remove('hidden');

  const steps = container.querySelectorAll('.tx-step');
  steps.forEach((s) => s.classList.remove('active', 'success', 'failed'));

  const labels = ['Awaiting Signature', 'Pending', demoSuccess ? 'Success' : 'Failed'];
  let i = 0;

  const tick = () => {
    steps.forEach((s, idx) => {
      s.classList.remove('active', 'success', 'failed');
      if (idx < i) s.classList.add(idx === 2 && !demoSuccess ? 'failed' : 'success');
      else if (idx === i) s.classList.add('active');
    });
    i++;
    if (i <= 3) setTimeout(tick, i === 1 ? 400 : 800);
    else {
      const detail = container.querySelector('.tx-detail');
      if (detail) {
        if (demoSuccess && getState().demoMode) {
          detail.innerHTML =
            '<strong>Demo Mode</strong> — Simulated transaction. No on-chain write.<br><span class="mono">registerPet()</span> completed in demo.';
        } else if (demoSuccess) {
          detail.innerHTML =
            'Transaction confirmed.<br><span class="mono">Tx: 0x9f2a…c41b</span> · <a href="#">View on Explorer</a>';
        } else {
          detail.innerHTML = '<span style="color:var(--color-error)">Reverted: AccessDenied</span>';
        }
      }
    }
  };
  tick();
}

document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('btn-connect')?.addEventListener('click', connectWallet);

  document.querySelectorAll('[data-simulate-tx]').forEach((btn) => {
    btn.addEventListener('click', () => {
      simulateTx(btn.dataset.target, btn.dataset.fn);
    });
  });

  document.querySelectorAll('.tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      const group = tab.closest('.card');
      group.querySelectorAll('.tab').forEach((t) => t.classList.remove('active'));
      tab.classList.add('active');
      const panelId = tab.dataset.panel;
      group.querySelectorAll('.tab-panel').forEach((p) => p.classList.add('hidden'));
      group.querySelector(`#${panelId}`)?.classList.remove('hidden');
    });
  });
});
