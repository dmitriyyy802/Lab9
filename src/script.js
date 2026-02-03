import { fetchImages } from '../modules/api.js';
import {
  addImages,
  clearGallery,
  removeLastImage,
  reverseGallery
} from '../modules/gallery.js';

const btnLoad = document.getElementById('btn-load');
const btnClear = document.getElementById('btn-clear');
const btnRemove = document.getElementById('btn-remove');
const btnReverse = document.getElementById('btn-reverse');

async function handleLoadImages() {
  const images = await fetchImages(4);
  addImages(images);
}

btnLoad.addEventListener('click', handleLoadImages);
btnClear.addEventListener('click', clearGallery);
btnRemove.addEventListener('click', removeLastImage);
btnReverse.addEventListener('click', reverseGallery);

handleLoadImages();
