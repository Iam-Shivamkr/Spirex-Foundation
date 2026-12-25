const palette = document.getElementById("palette");

let colors = ["#FF7043", "#FFC857", "#2A9D8F", "#264653", "#E76F51"];

let locked = [false, false, false, false, false];

function randomColor() {
  return (
    "#" +
    Math.floor(Math.random() * 16777215)
      .toString(16)
      .padStart(6, "0")
      .toUpperCase()
  );
}

function hexToRGB(hex) {
  let r = parseInt(hex.slice(1, 3), 16);
  let g = parseInt(hex.slice(3, 5), 16);
  let b = parseInt(hex.slice(5, 7), 16);

  return `rgb(${r}, ${g}, ${b})`;
}

function renderPalette() {
  palette.innerHTML = "";

  colors.forEach((color, index) => {
    const card = document.createElement("div");
    card.className = "color-card";

    card.innerHTML = `
                <div class="color-box" style="background:${color}"
                     onclick="copyColor('${color}')">

                    <button class="lock-btn"
                        onclick="toggleLock(event, ${index})">
                        ${locked[index] ? "🔒" : "🔓"}
                    </button>

                </div>

                <div class="color-info">

                    <div class="hex" onclick="copyColor('${color}')">
                        ${color}
                    </div>

                    <div class="rgb" onclick="copyColor('${hexToRGB(color)}')">
                        ${hexToRGB(color)}
                    </div>

                    <div class="copy-label">
                        CLICK TO COPY
                    </div>

                </div>
            `;

    palette.appendChild(card);
  });
}

function generatePalette() {
  colors = colors.map((color, index) => {
    return locked[index] ? color : randomColor();
  });

  renderPalette();
}

function toggleLock(event, index) {
  event.stopPropagation();

  locked[index] = !locked[index];

  renderPalette();
}

async function copyColor(color) {
  try {
    await navigator.clipboard.writeText(color);
    showToast("Copied: " + color);
  } catch (error) {
    showToast("Clipboard access failed");
  }
}

async function copyPalette() {
  const text = colors.join("\n");

  try {
    await navigator.clipboard.writeText(text);
    showToast("Complete palette copied!");
  } catch (error) {
    showToast("Clipboard access failed");
  }
}

function showToast(message) {
  const toast = document.getElementById("toast");

  toast.textContent = message;
  toast.classList.add("show");

  setTimeout(() => {
    toast.classList.remove("show");
  }, 2000);
}

document.addEventListener("keydown", function (event) {
  if (event.code === "Space" && !event.repeat) {
    event.preventDefault();
    generatePalette();
  }
});

renderPalette();
