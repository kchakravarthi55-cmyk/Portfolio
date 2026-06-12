const gallery = document.querySelector("#gallery");
const lightbox = document.querySelector("#lightbox");
const lightboxImage = document.querySelector("#lightboxImage");
const closeButton = document.querySelector(".close");

const projectLabels = [
  "Bedroom wardrobe with loft storage",
  "Kitchen drawer basket fitting",
  "Modular kitchen storage",
  "Wall-mounted cabinet",
  "Wall-mounted cabinet front view",
  "Bedroom wardrobe and loft",
  "Blue wardrobe unit",
  "L-shaped modular kitchen",
  "Pink modular kitchen",
  "Kitchen with drawer baskets",
  "TV display and wall unit",
  "TV display unit front view",
  "Tall wardrobe unit",
  "Wood-finish wardrobe",
  "Kitchen cabinets with wall storage",
  "Two-door wardrobe",
  "Open wardrobe shelving",
  "Wardrobe shelving detail",
  "Two-tone wardrobe set",
  "Two-tone wardrobe side view",
  "Pooja unit with glass shutters",
  "Two-door wardrobe side view",
  "Pooja cabinet closed",
  "Pooja cabinet open",
  "Kitchen drawer basket system",
  "Three-door wardrobe",
  "Full wall wardrobe with mirror",
  "Blue wardrobe with mirror",
  "Kitchen wall storage",
  "Gloss white wardrobe",
  "Large bedroom wardrobe",
  "Office wall storage",
  "Sliding black wardrobe",
  "Sliding wardrobe front view",
  "Blue TV unit",
  "Aqua modular kitchen",
  "Aqua kitchen front view",
  "Ganesha design cabinet",
  "Ganesha cabinet with pull-out table",
  "Glass door cabinet",
  "Pooja cabinet with glass doors",
  "Cream crockery unit",
  "Cream pooja unit open",
  "Long black kitchen counter",
  "Wood kitchen cabinets",
  "Black shoe cabinet",
  "Wood wall TV panel",
  "Wood wall panel close view",
  "Compact kitchen cabinets",
  "Marble-finish kitchen",
  "Wood kitchen drawer detail",
  "Brown kitchen cabinetry",
  "Large U-shaped kitchen",
  "Outdoor wall cabinet",
  "Study and wardrobe unit",
  "Kitchen in progress",
  "Kitchen under installation",
  "Yellow and grey kitchen",
  "Red kitchen layout",
  "Warm wood kitchen",
  "Ganesha wall cabinet",
  "Blue modular kitchen",
  "Grey wall wardrobe",
  "Bedroom wardrobe with loft storage",
];

projectLabels.forEach((label, index) => {
  let imageNumber = index + 1;
  if (imageNumber > 63) imageNumber = 1;
  const src = `assets/photos/work-${String(imageNumber).padStart(2, "0")}.jpeg`;
  const button = document.createElement("button");
  const image = document.createElement("img");

  button.type = "button";
  button.setAttribute("aria-label", `Open photo: ${label}`);
  image.src = src;
  image.alt = label;
  image.loading = index < 6 ? "eager" : "lazy";

  button.append(image);
  gallery.append(button);

  button.addEventListener("click", () => {
    lightboxImage.src = src;
    lightboxImage.alt = label;
    lightbox.showModal();
  });
});

closeButton.addEventListener("click", () => {
  lightbox.close();
});

lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox) {
    lightbox.close();
  }
});
