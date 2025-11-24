let container = document.querySelectorAll(".list");
let box = document.querySelector(".box");
container.forEach((con) => {
    con.addEventListener("click", (e) => {
        e.preventDefault();
        let value = con.textContent;

        if (value === "AC") {
            box.textContent = "";
        } else if (value === "x") {
            box.textContent = box.textContent.slice(0, -1);
        } else if (value === "=") {
            definenum()
        } else {
            box.textContent += value;
        }
    });
});
function definenum(){
    let val=box.textContent
    if(val.includes("+")) operator="+"
    if(val.includes("-")) operator="-"
    if(val.includes("*")) operator="*"
    if(val.includes("/")) operator="/"
    num(operator)
}
function num(operator){
  let ex=box.textContent
  let part=ex.split(operator)
    let n1=parseFloat(part[0])
    let n2=parseFloat(part[1])
     box.textContent=calculate(n1,n2,operator);
  }


function calculate(n1, n2, operator) {
    switch (operator) {
        case "+": return n1 + n2;
        case "-": return n1 - n2;
        case "*": return n1 * n2;
        case "/": return n1 / n2;
        default: return n2; 
    }
}


