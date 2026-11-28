import { getData } from './api.js';
import { renderPictures } from './render-thumbnails.js';
import { showBigPicture } from './big-picture.js';
import { showDataError } from './messages.js';
import { initPictureFilters } from './picture-filters.js';
import './upload-form.js';

getData()
  .then((photos) => {
    renderPictures(photos, showBigPicture);
    initPictureFilters(photos, (filteredPhotos) => renderPictures(filteredPhotos, showBigPicture));
  })
  .catch(showDataError);
