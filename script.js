function dragstartHandler(ev) {
    ev.dataTransfer.setData("text/plain", ev.target.id);
}

function dragoverHandler(ev) {
    ev.preventDefault();
}

function dropHandler(ev) {
    ev.preventDefault();

    const box = ev.target.closest(".box");
    if (!box) return;

    const imageId = ev.dataTransfer.getData("text/plain");
    const draggedImage = document.getElementById(imageId);

    box.appendChild(draggedImage);
}

function shuffleImages() {
  const container = document.getElementById("image-pool");
  const images = Array.from(container.children);

  for (let i = images.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [images[i], images[j]] = [images[j], images[i]];
  }

  images.forEach(img => container.appendChild(img));
}


function checkAnswers() {
    const boxes = document.querySelectorAll(".box");
    let hasWrong = false;

    boxes.forEach(box => {
        const correctMember = box.dataset.member;
        const img = box.querySelector("img");

        if (!img || img.dataset.member !== correctMember) {
            hasWrong = true;
        }
    });

    if (hasWrong) {
        alert("Ops! You got it wrong. Please check your answers.");
    } else {
        window.location.href = "next_page.html";
    }
}

window.addEventListener("DOMContentLoaded", shuffleImages);


