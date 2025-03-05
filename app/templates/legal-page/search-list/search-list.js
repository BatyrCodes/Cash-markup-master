const searchItems = document.querySelectorAll(".search__item");
const arrowBlock = document.querySelectorAll(".arrow-block");
const infoLinks = document.querySelectorAll(".info__link");

infoLinks[0].classList.add("info__link_active");
for (let link of searchItems) {
  link.addEventListener("click", () => {
    infoLinks.forEach((infoLink) =>
      infoLink.classList.remove("info__link_active")
    );

    document.getElementById(`${link.dataset.element}`).scrollIntoView();
    link.classList.add("info__link_active");
  });
}
