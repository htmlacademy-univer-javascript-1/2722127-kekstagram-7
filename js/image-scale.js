const previewImage = document.querySelector('.img-upload__preview img');
const scaleValue = document.querySelector('.scale__control--value');
const smallerButton = document.querySelector('.scale__control--smaller');
const biggerButton = document.querySelector('.scale__control--bigger');

const minScale = 25;
const maxScale = 100;
const scaleStep = 25;

const setScale = (value) => {
  scaleValue.value = `${value}%`;
  previewImage.style.transform = `scale(${value / 100})`;
};

const changeScale = (step) => {
  const currentScale = parseInt(scaleValue.value, 10);
  setScale(Math.min(maxScale, Math.max(minScale, currentScale + step)));
};

smallerButton.addEventListener('click', () => changeScale(-scaleStep));
biggerButton.addEventListener('click', () => changeScale(scaleStep));

const resetScale = () => setScale(maxScale);

resetScale();

export { resetScale };
