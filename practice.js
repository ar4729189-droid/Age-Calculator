const input = document.getElementById("input");
const calculate = document.getElementById("calculate");
const display = document.getElementById("demo");

let updatedate = new Date().getFullYear();


calculate.onclick = () => {
          let result = updatedate - input.value;
          if (input.value === "") {
                    alert("Add task first")
          }
          else {
                    display.innerHTML = "Your age will be:" + result;
          }

}