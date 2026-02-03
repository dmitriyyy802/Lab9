let page = 1;
const BASE_URL = 'https://picsum.photos/v2/list';

export async function fetchImages(count = 4) {
  try {
    const response = await fetch(`${BASE_URL}?page=${page}&limit=${count}`);
    const data = await response.json();
    page++;
    return data;
  } catch (error) {
    console.error('Помилка завантаження:', error);
    return [];
  }
}
