const gallery = document.getElementById("gallery");
const btnLoad = document.getElementById("btn-load");
const btnClear = document.getElementById("btn-clear");
const btnRemove = document.getElementById("btn-remove");
const btnReverse = document.getElementById("btn-reverse");

let page = 1; 

async function loadImages(count = 4) {
    try {
        const response = await fetch(
            `https://picsum.photos/v2/list?page=${page}&limit=${count}`
        );
        const data = await response.json();

        data.forEach(img => {
            const imageEl = document.createElement("img");
            imageEl.src = `https://picsum.photos/id/${img.id}/400/300`;
            imageEl.alt = img.author;
            gallery.appendChild(imageEl);
        });

        page++;
    } catch (err) {
        console.error("Помилка завантаження:", err);
    }
}

btnClear.addEventListener("click", () => {
    gallery.innerHTML = "";
});

btnRemove.addEventListener("click", () => {
    if (gallery.lastChild) {
        gallery.removeChild(gallery.lastChild);
    }
});

btnReverse.addEventListener("click", () => {
    const items = Array.from(gallery.children).reverse();
    gallery.innerHTML = "";
    items.forEach(item => gallery.appendChild(item));
});

btnLoad.addEventListener("click", () => {
    loadImages();
});

loadImages();

