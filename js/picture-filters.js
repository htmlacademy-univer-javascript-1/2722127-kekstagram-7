const FILTER_DELAY = 500;
const RANDOM_PICTURES_COUNT = 10;

const filters = document.querySelector('.img-filters');
const filterButtons = filters.querySelectorAll('.img-filters__button');

const getRandomPictures = (pictures) => {
  const shuffled = pictures.slice();

  for (let i = shuffled.length - 1; i > 0; i--) {
    const randomIndex = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[randomIndex]] = [shuffled[randomIndex], shuffled[i]];
  }

  return shuffled.slice(0, RANDOM_PICTURES_COUNT);
};

const getFilteredPictures = (pictures, filterId) => {
  switch (filterId) {
    case 'filter-random':
      return getRandomPictures(pictures);
    case 'filter-discussed':
      return pictures.slice().sort((first, second) => second.comments.length - first.comments.length);
    default:
      return pictures;
  }
};

const initPictureFilters = (pictures, onFilterChange) => {
  let timeoutId;
  filters.classList.remove('img-filters--inactive');

  filters.addEventListener('click', (event) => {
    const button = event.target.closest('.img-filters__button');

    if (!button || button.classList.contains('img-filters__button--active')) {
      return;
    }

    filterButtons.forEach((filterButton) => filterButton.classList.remove('img-filters__button--active'));
    button.classList.add('img-filters__button--active');

    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => onFilterChange(getFilteredPictures(pictures, button.id)), FILTER_DELAY);
  });
};

export { initPictureFilters };
