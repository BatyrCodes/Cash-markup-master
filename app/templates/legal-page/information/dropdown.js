let questionsList = document.querySelectorAll('.docs__item');

questionsList.forEach((item) => {
  item.addEventListener('click', () => {
    item.querySelector('.plus').classList.toggle('plus_active');
    item.classList.toggle('docs__item_active');
    item.nextElementSibling.classList.toggle('hidden');
  });
});
