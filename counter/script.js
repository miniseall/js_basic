function createCounter() {
  var count = 0;

  return {
    add: function() {
      count = count + 1;
      return count;
    },
    subtract: function() {
      count = count - 1;
      return count;
    },
    clear: function() {
      count = 0;
      return count;
    }
  };
}

var counter = createCounter();
var display = document.getElementById("count");

show(0);

function show(num) {
  display.textContent = num;
}

document.getElementById("inc").addEventListener("click", function() {
  show(counter.add());
});

document.getElementById("dec").addEventListener("click", function() {
  show(counter.subtract());
});

document.getElementById("reset").addEventListener("click", function() {
  show(counter.clear());
});
