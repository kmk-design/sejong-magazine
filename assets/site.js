const cards = [...document.querySelectorAll('.card[data-category]')];
const filters = [...document.querySelectorAll('[data-filter]')];
const search = document.querySelector('#article-search');
const empty = document.querySelector('#empty');
let category = '전체';
function updateArticles() {
  const query = search.value.trim().toLocaleLowerCase('ko');
  for (const card of cards) {
    const matchesCategory = category === '전체' || card.dataset.category === category;
    card.hidden = !matchesCategory || !card.textContent.toLocaleLowerCase('ko').includes(query);
  }
  empty.hidden = cards.some(card => !card.hidden);
}
if (search) {
  search.addEventListener('input', updateArticles);
  for (const filter of filters) {
    filter.addEventListener('click', () => {
      category = filter.dataset.filter;
      for (const button of filters) button.setAttribute('aria-pressed', String(button === filter));
      updateArticles();
    });
  }
}
const draft = document.querySelector('#draft');
if (draft) {
  draft.addEventListener('submit', event => {
    event.preventDefault();
    const values = new FormData(draft);
    const file = new Blob([`제목: ${values.get('title')}\n\n${values.get('body')}\n`], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(file);
    const link = document.createElement('a');
    link.href = url;
    link.download = '세종-시민제안.txt';
    link.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    document.querySelector('#draft-status').textContent = '제안서 파일 다운로드를 요청했습니다. 접수는 공식 창구에서 진행해 주세요.';
  });
}
const coverImage = document.querySelector('.cover img');
if (coverImage) {
  const hideUnavailableImage = () => {
    coverImage.hidden = true;
    coverImage.nextElementSibling.hidden = true;
  };
  coverImage.addEventListener('error', hideUnavailableImage);
  if (coverImage.complete && !coverImage.naturalWidth) hideUnavailableImage();
}
