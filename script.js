const inpBox = document.querySelector(".inp");
const totalChar = document.querySelector(".val1");
const remChar = document.querySelector(".val");


setInterval(() => {

    totalChar.textContent = inpBox.value.length;
    remChar.textContent = 50 - inpBox.value.length;
})