// Opens gallery photos at full size.
// Without JavaScript the links still work and open the image itself.

const links = [...document.querySelectorAll(".gallery__link")];
const viewer = document.querySelector(".viewer");
const viewerImage = viewer.querySelector(".viewer__image");

let current = 0;

function show(index) {
  current = (index + links.length) % links.length;
  viewerImage.src = links[current].href;
  viewerImage.alt = links[current].querySelector("img").alt;
}

links.forEach((link, index) => {
  link.addEventListener("click", (event) => {
    // Leave "open in new tab" clicks to the browser.
    if (event.metaKey || event.ctrlKey || event.shiftKey) return;

    event.preventDefault();
    show(index);
    viewer.showModal();
  });
});

viewer.addEventListener("click", (event) => {
  const action = event.target.dataset.action;

  if (action === "previous") show(current - 1);
  else if (action === "next") show(current + 1);
  else if (event.target !== viewerImage) viewer.close();
});

viewer.addEventListener("keydown", (event) => {
  if (event.key === "ArrowLeft") show(current - 1);
  if (event.key === "ArrowRight") show(current + 1);
});

viewer.addEventListener("close", () => links[current].focus());
