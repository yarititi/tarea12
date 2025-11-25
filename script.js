const MAX_CHARS = 200;

const textarea = document.getElementById("message");
const counter = document.getElementById("counter");
const clearBtn = document.getElementById("clearBtn");

// Actualizar contador en vivo
textarea.addEventListener("input", () => {
    let text = textarea.value;

    if (text.length > MAX_CHARS) {
        textarea.value = text.substring(0, MAX_CHARS);
    }

    counter.textContent = `${textarea.value.length} / ${MAX_CHARS}`;

    // Cambio de color cuando llega al límite
    if (textarea.value.length >= MAX_CHARS) {
        counter.classList.add("limit");
    } else {
        counter.classList.remove("limit");
    }
});

// Botón limpiar
clearBtn.addEventListener("click", () => {
    textarea.value = "";
    counter.textContent = `0 / ${MAX_CHARS}`;
    counter.classList.remove("limit");
});
