let num = 0;
let right = 0;

let title = document.querySelector(".panel-header");
let box = document.querySelector(".panel-main");
let answer = document.querySelectorAll(".panel");

title.textContent = questions[num].text;

for (let i = 0; i < answer.length; i++) {
    answer[i].textContent = questions[num].option[i];

    answer[i].onclick = function () {
        if (i == questions[num].correct) {
            right++;
        }

        num++;

        if (num == questions.length) {
            title.textContent = "Правильных ответов: " + right + " / " + questions.length;
            box.style.display = "none";
        } else {
            title.textContent = questions[num].text;

            for (let j = 0; j < answer.length; j++) {
                answer[j].textContent = questions[num].option[j];
            }
        }
    };
}
