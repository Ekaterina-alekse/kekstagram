import { debounce } from './util.js';
import { renderMiniature } from './miniature-rendering.js';


const RENDER_DELAY = 500;
const RANDOM_COUNT = 10;

const container = document.querySelector('.pictures');
const filterBlock = document.querySelector('.img-filters');

let allPictures = [];

const filterStrategies = {
  'filter-default': (pictures) => pictures,

  'filter-random': (pictures) => {
    const copy = pictures.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const randomIndex = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[randomIndex]] = [copy[randomIndex], copy[i]];
    }
    return copy.slice(0, RANDOM_COUNT);
  },

  'filter-discussed': (pictures) =>
    pictures
      .slice()
      .sort((a, b) => b.comments.length - a.comments.length),
};

const clearContainer = () => {
  container.querySelectorAll('.picture').forEach((item) => item.remove());
};

const renderFilteredPictures = (pictures) => {
  clearContainer();
  renderMiniature(pictures, container);
};

const debouncedRender = debounce(renderFilteredPictures, RENDER_DELAY);

const onFilterClick = (evt) => {
  const button = evt.target.closest('.img-filters__button');

  if (!button) {
    return;
  }

  filterBlock
    .querySelector('.img-filters__button--active')
    .classList.remove('img-filters__button--active');
  button.classList.add('img-filters__button--active');

  debouncedRender(filterStrategies[button.id](allPictures));
};

const initFilters = (pictures) => {
  allPictures = pictures;

  filterBlock.classList.remove('img-filters--inactive');
  filterBlock.addEventListener('click', onFilterClick);
};

export { initFilters };
