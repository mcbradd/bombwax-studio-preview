const sample = document.querySelector('.ring-window');
const viewControls = document.querySelector('.view-controls');
viewControls.hidden = false;
viewControls.addEventListener('click', (event) => {
  const button = event.target.closest('button[data-view]');
  if (!button) return;
  sample.classList.toggle('is-detail', button.dataset.view === 'detail');
  viewControls.querySelectorAll('button').forEach((item) => item.setAttribute('aria-pressed', String(item === button)));
});

const form = document.querySelector('#design-form');
const story = document.querySelector('#ring-story');
const preview = document.querySelector('#brief-preview');
story.addEventListener('input', () => {
  document.querySelector('#character-count').textContent = `${story.value.length} / 500`;
});
form.addEventListener('submit', (event) => {
  event.preventDefault();
  const data = new FormData(form);
  document.querySelector('#brief-vibe').textContent = data.get('vibe');
  document.querySelector('#brief-story').textContent = story.value.trim() || 'Still taking shape. Let’s explore it together.';
  form.hidden = true;
  preview.hidden = false;
  document.querySelector('#brief-title').focus();
});
document.querySelector('#edit-brief').addEventListener('click', () => {
  preview.hidden = true;
  form.hidden = false;
  story.focus();
});
document.querySelector('#preview-submit').disabled = false;
