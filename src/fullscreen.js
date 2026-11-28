const app = document.querySelector('.app-shell');
const button = document.querySelector('#fullscreen-toggle');
if (app && button) {
  const fallbackActive = () => app.classList.contains('model-expanded');
  const syncButton = () => {
    const active = document.fullscreenElement === app || fallbackActive();
    button.textContent = active ? 'Выйти' : 'На весь экран';
    button.setAttribute('aria-label', active ? 'Выйти из полного экрана' : 'Открыть шкаф на весь экран');
    button.title = active ? 'Вернуться к обычному окну' : 'Открыть шкаф на весь экран';
  };
  const setFallback = active => {
    app.classList.toggle('model-expanded', active);
    syncButton();
    app.dispatchEvent(new Event('racklab:expanded-change'));
  };
  button.addEventListener('click', async () => {
    if (fallbackActive()) {
      setFallback(false);
      return;
    }
    if (document.fullscreenElement === app) {
      await document.exitFullscreen();
      return;
    }
    if (!document.fullscreenEnabled || !app.requestFullscreen) {
      setFallback(true);
      return;
    }
    try {
      await app.requestFullscreen();
    } catch (error) {
      setFallback(true);
    }
  });
  document.addEventListener('fullscreenchange', syncButton);
  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape' || !fallbackActive() || event.defaultPrevented) return;
    setFallback(false);
  });
}
