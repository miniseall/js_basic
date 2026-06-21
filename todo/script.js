var input = document.getElementById("input");
var list = document.getElementById("list");

function makeItem(text) {
  var li = document.createElement("li");
  var span = document.createElement("span");
  var btn = document.createElement("button");

  span.textContent = text;
  btn.textContent = "Done";

  btn.addEventListener("click", function() {
    list.removeChild(li);
  });

  li.appendChild(span);
  li.appendChild(btn);
  return li;
}

function addTask() {
  var text = input.value.trim();
  if (text === "") {
    return;
  }
  list.appendChild(makeItem(text));
  input.value = "";
}

document.getElementById("add").addEventListener("click", addTask);

input.addEventListener("keydown", function(e) {
  if (e.key === "Enter") {
    addTask();
  }
});
