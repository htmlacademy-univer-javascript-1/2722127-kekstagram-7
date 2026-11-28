import { getData } from './api.js';
import { renderPictures } from './render-thumbnails.js';
import { showBigPicture } from './big-picture.js';
import { showDataError } from './messages.js';
import './upload-form.js';

getData()
  .then((photos) => renderPictures(photos, showBigPicture))
  .catch(showDataError);
