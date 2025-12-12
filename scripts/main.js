
document.querySelector("button").addEventListener("click", function() {
    document.getElementById("title").textContent = "Hello Gugulethu!";
    document.getElementById("title").style.fontSize = "30px";
});

document.getElementById("bkg.color").addEventListener("click", function() {
    document.querySelector("body").style.backgroundColor = "cyan";
});

document.getElementById("text").addEventListener("click", function() {
    info = document.getElementById('info');
    info.hidden = !info.hidden;
})

document.getElementById("mltp.heading").addEventListener("click", function() {
    document.querySelectorAll(".heading").forEach(function(heading) {
        heading.style.color = "purple";
    });
});

let numbers = [1, 2, 3, 4, 5];

let counts = 0;

document.getElementById("count").textContent = numbers[counts];

document.getElementById("increase").addEventListener("click", function() {
    counts = (counts + 1)%numbers.length;
    document.getElementById("count").textContent = numbers[counts];
});

document.getElementById("decrease").addEventListener("click", function() {
    counts = (counts - 1 + numbers.length)% numbers.length;
    document.getElementById("count").textContent = numbers[counts];
});

let score = parseInt(document.getElementById('score').textContent, 10) || 0;

document.querySelectorAll('.answer').forEach(function(btn) {
    btn.addEventListener('click', function() {
        let chosen = btn.textContent.trim().toLowerCase();
        if (chosen === 'paris') {
            document.getElementById('result').textContent = 'Correct';
            document.getElementById('result').style.color = 'green';
            score = score + 1;
        } else {
            document.getElementById('result').textContent = 'Incorrect';
            document.getElementById('result').style.color = 'red';
            score = score - 1;
        }

        if (score > 1) score = 1;
        if (score < -1) score = -1;

        document.getElementById('score').textContent = score;
    });
});