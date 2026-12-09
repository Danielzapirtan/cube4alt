const container = document.querySelector(".container");
const hyperface = document.querySelector(".hyperface");

for (let row = 0; row < 3; row++) {
  const rowEl = document.createElement("div");
  rowEl.classList.add("row");
  rowEl.innerHTML = ``;
  for (let fld = 0; fld < 27; fld++) {
    rowEl.innerHTML += `*`;
  }
  hyperface.appendChild(rowEl);
}

