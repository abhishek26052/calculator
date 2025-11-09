function Addition() { };
function Susbtract() { };
function Multiply() { };
function Susbtract() { };

let enteredNum = '';
let totalAns;
let lastSign = '';
document.body.querySelectorAll('.btn').forEach(function (button) {
    button.addEventListener('click', (e) => {

        if (!isNaN(button.innerText) || button.innerText === '.') {
            enteredNum += button.innerText;
            document.querySelector('.space-bar').innerText += button.innerText;
        }


        else if (button.innerText === '+' || button.innerText === '-' || button.innerText === '*' || button.innerText === '/') {
            document.body.querySelector('.space-bar').innerText += button.innerText;

            if (totalAns === undefined) {
                totalAns = parseFloat(enteredNum);
            } else {
                if (lastSign === '+') totalAns += parseFloat(enteredNum);
                else if (lastSign === '-') totalAns -= parseFloat(enteredNum);
                else if (lastSign === '*') totalAns *= parseFloat(enteredNum);
                else if (lastSign === '/') totalAns /= parseFloat(enteredNum);
            }


            enteredNum = '';
            lastSign = button.innerText;
        }

        else if (button.innerText === '=') {

            if (lastSign === '+') {
                totalAns += parseFloat(enteredNum);
            }
            else if (lastSign === '-') {
                totalAns -= parseFloat(enteredNum);
            }
            else if (lastSign === '*') {
                totalAns *= parseFloat(enteredNum);
            }
            else if (lastSign === '/') {
                totalAns /= parseFloat(enteredNum);
            }
            document.body.querySelector('.space-bar').innerText = totalAns;
            enteredNum = '';
            lastSign = '';

        }



    })

})