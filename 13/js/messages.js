const uploadOverlay = document.querySelector('.img-upload__overlay');

const showDataError = () => {
  const error = document.createElement('div');
  error.classList.add('data-error');
  error.setAttribute('role', 'alert');
  error.textContent = 'Не удалось загрузить фотографии. Попробуйте обновить страницу.';
  document.querySelector('.pictures').append(error);
};

const showMessage = (type) => {
  const message = document.querySelector(`#${type}`).content.querySelector(`.${type}`).cloneNode(true);

  const closeMessage = () => {
    message.remove();
    document.removeEventListener('keydown', onDocumentKeydown);
    if (uploadOverlay.classList.contains('hidden')) {
      document.body.classList.remove('modal-open');
    }
  };

  function onDocumentKeydown(event) {
    if (event.key === 'Escape') {
      event.stopImmediatePropagation();
      closeMessage();
    }
  }

  message.querySelector(`.${type}__button`).addEventListener('click', closeMessage);
  message.addEventListener('click', (event) => {
    if (event.target === message) {
      closeMessage();
    }
  });

  document.body.append(message);
  document.body.classList.add('modal-open');
  document.addEventListener('keydown', onDocumentKeydown);
};

const showSuccessMessage = () => showMessage('success');
const showErrorMessage = () => showMessage('error');

export { showDataError, showSuccessMessage, showErrorMessage };
