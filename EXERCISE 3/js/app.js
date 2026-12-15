const COLORS = ["red", "blue", "green", "yellow", "orange", "purple", "pink", "black", "white", "gray"];

function randomColor() {
  const randomIndex = Math.floor(Math.random() * COLORS.length);
  return COLORS[randomIndex];
}

function createCard() {
  // Create the main card and give it a random background color.
  const card = document.createElement("div");
  card.className = "card";
  card.style.backgroundColor = randomColor();

  // Create the description paragraph.
  const description = document.createElement("p");
  description.textContent = "Hello";

  // Create the footer and its remove button.
  const footer = document.createElement("div");
  footer.className = "card-footer";

  const removeButton = document.createElement("button");
  removeButton.type = "button";
  removeButton.textContent = "Remove Card";
  removeButton.addEventListener("click", () => card.remove());

  footer.appendChild(removeButton);
  card.append(description, footer);

  // Add the completed card to the page.
  document.querySelector(".container").appendChild(card);
}

const btnCreate = document.querySelector("#create");
btnCreate.addEventListener("click", createCard);
