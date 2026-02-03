const gallery = document.getElementById('gallery');

export function addImages(images) {
  images.forEach(img => {
    const imageEl = document.createElement('img');
    imageEl.src = `https://picsum.photos/id/${img.id}/400/300`;
    imageEl.alt = img.author;
    gallery.appendChild(imageEl);
  });
}

export function clearGallery() {
  gallery.innerHTML = '';
}

export function removeLastImage() {
  if (gallery.lastChild) {
    gallery.removeChild(gallery.lastChild);
  }
}

export function reverseGallery() {
  const items = Array.from(gallery.children).reverse();
  gallery.innerHTML = '';
  items.forEach(item => gallery.appendChild(item));
}
