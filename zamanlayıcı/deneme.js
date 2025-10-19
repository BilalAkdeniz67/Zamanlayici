document.addEventListener("DOMContentLoaded", function () {
    const startButton = document.getElementById("startButton");
    const timeInput = document.getElementById("timeInput");
    const completionMessage = document.getElementById("completionMessage");
    const alertModal = document.getElementById("alertModal");
    const circularTimeText = document.getElementById("circularTimeText");
    const circle = document.querySelector('.progress-ring__circle');

    let countdownInterval;
    let timeRemaining;
    let totalTime;
    let isRunning = false;

    // Daire için hesaplamalar
    const radius = circle.r.baseVal.value;
    const circumference = 2 * Math.PI * radius;
    circle.style.strokeDasharray = `${circumference}`;
    circle.style.strokeDashoffset = `${circumference}`;

    function setProgress(percent) {
        const offset = circumference - (percent / 100) * circumference;
        circle.style.strokeDashoffset = offset;
    }

    function updateUI() {
        circularTimeText.textContent = timeRemaining;
        const progress = ((totalTime - timeRemaining) / totalTime) * 100;
        setProgress(progress);
    }

    function tick() {
        timeRemaining--;

        if (timeRemaining >= 0) {
            updateUI();
        }

        if (timeRemaining <= 0) {
            clearInterval(countdownInterval);
            circularTimeText.textContent = "0";
            completionMessage.classList.add("completed");
            alertModal.classList.add("show");
            setTimeout(() => {
                alertModal.classList.remove("show");
            }, 2000);
            startButton.textContent = "Başlat";
            isRunning = false;
            timeRemaining = null;
            setProgress(100);
        }
    }

    startButton.addEventListener("click", function () {
        if (!isRunning) {
            // Başlatma bloğu
            if (!timeRemaining) {
                totalTime = parseInt(timeInput.value);
                if (isNaN(totalTime) || totalTime < 1) {
                    alert("Lütfen geçerli bir süre girin.");
                    return;
                }
                timeRemaining = totalTime;
                setProgress(0);
            }

            isRunning = true;
            startButton.textContent = "Duraklat";
            completionMessage.textContent = "";
            alertModal.classList.remove("show");

            updateUI(); // 👈 İlk anda hemen güncelle!

            countdownInterval = setInterval(tick, 1000);
        } else {
            // Duraklatma
            clearInterval(countdownInterval);
            isRunning = false;
            startButton.textContent = "Devam Et";
        }
    });
});
