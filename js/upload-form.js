import { resetScale } from './image-scale.js';
import { resetEffect } from './image-effects.js';
import { sendData } from './api.js';
import { showSuccessMessage, showErrorMessage } from './messages.js';
import { showImagePreview, resetImagePreview } from './image-preview.js';

const uploadForm = document.querySelector('.img-upload__form');
const fileInput = uploadForm.querySelector('.img-upload__input');
const uploadOverlay = uploadForm.querySelector('.img-upload__overlay');
const cancelButton = uploadForm.querySelector('.img-upload__cancel');
const hashtagsInput = uploadForm.querySelector('.text__hashtags');
const descriptionInput = uploadForm.querySelector('.text__description');
const submitButton = uploadForm.querySelector('.img-upload__submit');

const hashtagPattern = /^#[\p{L}\p{N}]{1,19}$/u;
const maxHashtags = 5;

const pristine = new window.Pristine(uploadForm, {
  classTo: 'img-upload__field-wrapper',
  errorClass: 'img-upload__field-wrapper--error',
  errorTextParent: 'img-upload__field-wrapper',
  errorTextClass: 'img-upload__error-text',
}, false);

const getHashtags = (value) => value.trim() ? value.trim().split(/\s+/) : [];

pristine.addValidator(hashtagsInput, (value) => getHashtags(value).every((tag) => hashtagPattern.test(tag)), 'Хэш-тег должен начинаться с # и содержать до 19 букв или цифр');
pristine.addValidator(hashtagsInput, (value) => getHashtags(value).length <= maxHashtags, 'Нельзя указать больше пяти хэш-тегов');
pristine.addValidator(hashtagsInput, (value) => {
  const hashtags = getHashtags(value).map((tag) => tag.toLowerCase());
  return hashtags.length === new Set(hashtags).size;
}, 'Хэш-теги не должны повторяться');

const onDocumentKeydown = (event) => {
  if (document.querySelector('.error')) {
    return;
  }

  if (event.key === 'Escape' && document.activeElement !== hashtagsInput && document.activeElement !== descriptionInput) {
    closeUploadForm();
  }
};

function closeUploadForm() {
  uploadOverlay.classList.add('hidden');
  document.body.classList.remove('modal-open');
  document.removeEventListener('keydown', onDocumentKeydown);
  uploadForm.reset();
  fileInput.value = '';
  resetScale();
  resetEffect();
  resetImagePreview();
  pristine.reset();
}

fileInput.addEventListener('change', () => {
  const file = fileInput.files[0];

  if (file && file.type.startsWith('image/')) {
    showImagePreview(file);
    resetScale();
    resetEffect();
    uploadOverlay.classList.remove('hidden');
    document.body.classList.add('modal-open');
    document.addEventListener('keydown', onDocumentKeydown);
  } else {
    fileInput.value = '';
  }
});

cancelButton.addEventListener('click', closeUploadForm);

uploadForm.addEventListener('submit', async (event) => {
  event.preventDefault();

  if (!pristine.validate()) {
    return;
  }

  submitButton.disabled = true;

  try {
    await sendData(new FormData(uploadForm));
    closeUploadForm();
    showSuccessMessage();
  } catch (error) {
    showErrorMessage(error);
  } finally {
    submitButton.disabled = false;
  }
});
