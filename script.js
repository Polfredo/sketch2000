const grid = document.querySelector("#grid");
const colorPicker = document.querySelector("#colorPicker");
const clearBtn = document.querySelector("#clearBtn");
const startBtn = document.querySelector("#start");
const saveBtn = document.querySelector("#saveBtn");
const loadBtn = document.querySelector("#loadBtn");
const saveSelector = document.querySelector("#saveSelector");
const deleteBtn = document.querySelector("#deleteBtn");
const saveNameInput = document.querySelector("#saveName");

function create_grid(size, savedData = null) {
    grid.innerHTML = "";
    let cellSize = 100 / size;

    for (let i = 0; i < size * size; i++) {
        const element = document.createElement("p");
        element.style.flex = `0 0 ${cellSize}%`;
        element.style.height = `${cellSize}%`;
        element.classList.add("cell");

        if (savedData && savedData[i]) {
            element.style.backgroundColor = savedData[i];
        }

        grid.appendChild(element);
    }
}

function updateSaveList() {
    saveSelector.innerHTML = '<option value="">-- Load Entry --</option>';
    const gallery = JSON.parse(localStorage.getItem("sketch_gallery") || "{}");
    Object.keys(gallery).forEach(name => {
        const option = document.createElement("option");
        option.value = name;
        option.textContent = name;
        saveSelector.appendChild(option);
    });
}

updateSaveList();

saveBtn.addEventListener("click", () => {
    const name = saveNameInput.value.trim();
    if (!name) return alert("Title your entry first!");
    const cells = document.querySelectorAll("#grid p");
    const colorMap = Array.from(cells).map(cell => cell.style.backgroundColor || "transparent");
    const size = Math.sqrt(cells.length);
    const gallery = JSON.parse(localStorage.getItem("sketch_gallery") || "{}");
    gallery[name] = { size, colors: colorMap };
    localStorage.setItem("sketch_gallery", JSON.stringify(gallery));
    saveNameInput.value = "";
    updateSaveList();
});

loadBtn.addEventListener("click", () => {
    const name = saveSelector.value;
    const gallery = JSON.parse(localStorage.getItem("sketch_gallery") || "{}");
    if (gallery[name]) create_grid(gallery[name].size, gallery[name].colors);
});

startBtn.addEventListener("click", () => {
    const size = parseInt(document.querySelector("#grid_size").value);
    if (size > 0 && size <= 100) create_grid(size);
    else alert("Choose a size between 1 and 100");
});

grid.addEventListener("mouseover", (e) => {
    if (e.target.tagName === "P" && e.buttons === 1) {
        e.target.style.backgroundColor = colorPicker.value;
    }
});

grid.addEventListener("mousedown", (e) => {
    if (e.target.tagName === "P") {
        e.target.style.backgroundColor = colorPicker.value;
    }
});

clearBtn.addEventListener("click", () => {
    document.querySelectorAll("#grid p").forEach(c => c.style.backgroundColor = "transparent");
});

deleteBtn.addEventListener("click", () => {
    const name = saveSelector.value;
    if (!name) return;
    const gallery = JSON.parse(localStorage.getItem("sketch_gallery") || "{}");
    delete gallery[name];
    localStorage.setItem("sketch_gallery", JSON.stringify(gallery));
    updateSaveList();
});