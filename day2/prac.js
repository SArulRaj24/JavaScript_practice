let btn = document.querySelector("button");
btn.addEventListener("click", calculate);

function calculate() {
    let a = Number(document.getElementById("op1").value);
    let b = Number(document.getElementById("op2").value);
    let c = document.getElementById("op").value.trim();
    let res;

    switch (c) {
        case '+':
            res = a + b;
            break;
        case '-':
            res = a - b;
            break;
        case '*':
            res = a * b;
            break;
        default:
            res = "Invalid operator";
    }

    document.getElementById("output").textContent = res;
}
