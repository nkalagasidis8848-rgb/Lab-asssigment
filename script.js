// ===== Arrays for content =====
const fileNames = [
  "winterland1.jpg","winterland2.jpg","winterland3.jpg",
  "winterland4.jpg","winterland5.jpg","winterland6.jpg"
];

const captionTexts = [
  "Beautiful Winter","Snow Land","Frosted Path",
  "Golden Sunrise","Quiet Woods","Winter Light"
];

const descTexts = [
  "A beautiful winter scenery in the morning.",
  "Most of plants and animals are having their hibernation period. Winter may lack bright colors, but a snowy, magical winter is still amazing!",
  "A calm road covered with frost.",
  "Sun rising through the cold mist.",
  "Silent trees lining the path.",
  "Warm light across a cold land."
];

const barTexts = [
  "After an overnight snowstorm",
  "About this photo",
  "Read the story",
  "See more info",
  "Tap for details",
  "Snowy drive on this road"
];

// ===== Build Gallery =====
const album = document.getElementById("album");
const items = [];

for (let i = 0; i < fileNames.length; i++) {
  const liOpen  = `<li id="photo${i+1}" data-index="${i}">`;
  const liClose = `</li>`;
  const img     = `<img src="${fileNames[i]}" alt="${captionTexts[i]}">`;
  const caption = `<span class="caption">${captionTexts[i].toUpperCase()}</span>`;
  const bar     = `<div class="description" data-index="${i}">${barTexts[i] || "More info"}</div>`;
  items.push(liOpen + img + caption + bar + liClose);
}
album.innerHTML = items.join("");

// ===== Info Box Handling =====
const infoBox = document.getElementById("infoBox");
const infoHeading = document.getElementById("infoHeading");
const infoText = document.getElementById("infoText");
const infoClose = document.getElementById("infoClose");

function openInfo(i) {
  infoHeading.innerHTML = captionTexts[i];
  infoText.innerHTML = descTexts[i];
  infoBox.style.display = "flex";
  infoBox.setAttribute("aria-hidden","false");
}

function closeInfo() {
  infoBox.style.display = "none";
  infoBox.setAttribute("aria-hidden","true");
}

// Event listeners
document.querySelectorAll("#album .description").forEach(el => {
  el.addEventListener("click", (e) => {
    const i = Number(e.currentTarget.getAttribute("data-index"));
    openInfo(i);
  });
});

infoClose.addEventListener("click", closeInfo);

// Optional: click outside the panel or Esc to close
infoBox.addEventListener("click", (e) => {
  if (e.target === infoBox) closeInfo();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeInfo();
});
