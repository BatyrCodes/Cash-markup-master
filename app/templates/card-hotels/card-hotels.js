const container = document.querySelector('[data-element="container"]');
const track = document.querySelector('[data-element="track"]');
const item = document.querySelectorAll('[data-element="item"]');
const nextButton = document.querySelector('[data-element="next-button"]');
const prevButton = document.querySelector('[data-element="prev-button"]');
const body = document.querySelector("body");
let position = 0;
const breakpoints = {
  xl: 1200,
  lg: 992,
  md: 768,
  sm: 578,
};
window.addEventListener("resize", () => {
  position = 0;
  transformItem();
});
const countShownItems = () => {
  const { xl, md, sm } = breakpoints;
  return body.offsetWidth >= xl
    ? 4
    : body.offsetWidth >= md
    ? 3
    : body.offsetWidth >= sm
    ? 2
    : 1;
};

const getElementWidth = () => {
  let itemWidth;
  item.forEach((el) => {
    body.offsetWidth >= breakpoints.sm
      ? (itemWidth = el.offsetWidth + 25)
      : (itemWidth = el.offsetWidth);
  });
  return itemWidth;
};

const getTrackWidth = () => {
  return (
    item.length * getElementWidth() - getElementWidth() * countShownItems()
  );
};

const transformItem = () => {
  item.forEach((item) => {
    item.style.transform = `translateX(${position}px)`;
  });
};

prevButton.addEventListener("click", () => {
  position === 0
    ? (position = -getTrackWidth())
    : (position += getElementWidth());

  transformItem();
});

nextButton.addEventListener("click", () => {
  position === -getTrackWidth()
    ? (position = 0)
    : (position -= getElementWidth());

  transformItem();
});
