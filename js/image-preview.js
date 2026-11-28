const previewImage = document.querySelector('.img-upload__preview img');
const effectPreviews = document.querySelectorAll('.effects__preview');
const defaultImage = previewImage.src;

let imageUrl;

const resetImagePreview = () => {
  previewImage.src = defaultImage;
  effectPreviews.forEach((preview) => preview.style.removeProperty('background-image'));

  if (imageUrl) {
    URL.revokeObjectURL(imageUrl);
    imageUrl = undefined;
  }
};

const showImagePreview = (file) => {
  if (imageUrl) {
    URL.revokeObjectURL(imageUrl);
  }

  imageUrl = URL.createObjectURL(file);
  previewImage.src = imageUrl;
  effectPreviews.forEach((preview) => {
    preview.style.backgroundImage = `url("${imageUrl}")`;
  });
};

export { showImagePreview, resetImagePreview };
