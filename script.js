let input = document.querySelector("input");
let btn = document.querySelector("button");
let list = document.querySelector(".list");

readAll();

btn.addEventListener("click", () => {
  let data = JSON.parse(localStorage.getItem("card")) || [];

  data.push({
    text: input.value,
    id: Date.now(),
  });

  localStorage.setItem("card", JSON.stringify(data));

  readAll();
});

function readAll() {
  list.innerHTML = "";

  let data = JSON.parse(localStorage.getItem("card")) || [];

  data.forEach((el) => {
    let card = document.createElement("div");
    card.classList.add("card");
    let text = document.createElement("div");
    text.classList.add("text");
    let p = document.createElement("p");
    p.innerText = `${el.text}`;
    let deleteSpan = document.createElement("span");
    deleteSpan.innerHTML = `<ion-icon name="trash-outline"></ion-icon>`;

    card.append(text);
    text.append(p, deleteSpan);
    list.append(card);

    deleteSpan.addEventListener("click", () => {
      deleteCard(el.id);
    });

    p.addEventListener("click", () => {
      lineP(el.id);
    });
    p.style.textDecoration = el.isComleted ? "line-through" : "none";
  });

  localStorage.setItem("card", JSON.stringify(data));
}

function deleteCard(id) {
  let data = JSON.parse(localStorage.getItem("card")) || [];

  data = data.filter((el) => el.id !== id);

  localStorage.setItem("card", JSON.stringify(data));
  readAll();
}

function lineP(id) {
  let data = JSON.parse(localStorage.getItem("card")) || [];

  data = data.map((el) =>
    el.id === id ? { ...el, isComleted: !el.isComleted } : el
  );

  localStorage.setItem("card", JSON.stringify(data));

  readAll();
}
