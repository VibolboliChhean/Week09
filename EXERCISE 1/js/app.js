// Get the three containers from the HTML document.
const container1 = document.getElementById("container1");
const container2 = document.getElementById("container2");
const container3 = document.getElementById("container3");

// 1. Move item 3 from container1 to container2.
const item3 = [...container1.children].find(item => item.textContent.trim() === "3");
if (item3) container2.appendChild(item3);

// 2. Remove item 4 from the page.
const item4 = [...container2.children].find(item => item.textContent.trim() === "4");
if (item4) item4.remove();

// 3. Create item 10 and add it to container3.
const item10 = document.createElement("div");
item10.className = "item";
item10.textContent = "10";
container3.appendChild(item10);

// 4. Set the text of every item in a blue container to red.
document.querySelectorAll(".containerBlue .item").forEach(item => {
  item.style.color = "red";
});
