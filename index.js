let button = document.querySelector('.btn_counter');
let buttonDel = document.querySelector('.btn_delete');
let counterText = document.querySelector('.counter');

let counter = 0;
counterText.innerText = counter; 

button.addEventListener('click', function() {
    counter = counter + 1;
    counterText.innerText = counter;
});

buttonDel.addEventListener('click', function() {
    counter = 0;
    counterText.innerText = counter;
});
