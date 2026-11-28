const previewImage = document.querySelector('.img-upload__preview img');
const effectsList = document.querySelector('.effects__list');
const originalEffect = document.querySelector('#effect-none');
const effectLevel = document.querySelector('.img-upload__effect-level');
const effectValue = document.querySelector('.effect-level__value');
const slider = document.querySelector('.effect-level__slider');

const effects = {
  chrome: {min: 0, max: 1, step: 0.1, filter: (value) => `grayscale(${value})`},
  sepia: {min: 0, max: 1, step: 0.1, filter: (value) => `sepia(${value})`},
  marvin: {min: 0, max: 100, step: 1, filter: (value) => `invert(${value}%)`},
  phobos: {min: 0, max: 3, step: 0.1, filter: (value) => `blur(${value}px)`},
  heat: {min: 1, max: 3, step: 0.1, filter: (value) => `brightness(${value})`},
};

let selectedEffect = 'none';

window.noUiSlider.create(slider, {
  range: {min: 0, max: 1},
  start: 1,
  step: 0.1,
  connect: 'lower',
});

slider.noUiSlider.on('update', (values, handle, unencoded) => {
  if (selectedEffect === 'none') {
    return;
  }

  const value = Number(unencoded[0].toFixed(1));
  effectValue.value = value;
  previewImage.style.filter = effects[selectedEffect].filter(value);
});

const setEffect = (effectName) => {
  selectedEffect = effectName;

  if (effectName === 'none') {
    effectLevel.classList.add('hidden');
    effectValue.value = '';
    previewImage.style.filter = '';
    return;
  }

  const effect = effects[effectName];
  effectLevel.classList.remove('hidden');
  slider.noUiSlider.updateOptions({
    range: {min: effect.min, max: effect.max},
    step: effect.step,
    start: effect.max,
  });
};

effectsList.addEventListener('change', (event) => {
  if (event.target.matches('.effects__radio')) {
    setEffect(event.target.value);
  }
});

const resetEffect = () => {
  originalEffect.checked = true;
  setEffect('none');
};

resetEffect();

export { resetEffect };
