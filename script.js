// Screen handling
const screens = {
  intro: document.getElementById("screen-intro"),
  question: document.getElementById("screen-question"),
  yes: document.getElementById("screen-yes"),
  no: document.getElementById("screen-no"),
};

function showScreen(name) {
  Object.values(screens).forEach((el) => el.classList.remove("active"));
  screens[name].classList.add("active");
}

// Heart sequence logic
const heartButtons = document.querySelectorAll(".heart-button");
const heartStatus = document.getElementById("heart-status");
let expectedOrder = 1;
let locked = false;

heartButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    if (locked) return;

    const order = parseInt(btn.dataset.order, 10);

    // Clear previous feedback classes
    heartButtons.forEach((b) => b.classList.remove("wrong", "correct"));

    if (order === expectedOrder) {
      btn.classList.add("correct", "completed");
      if (expectedOrder === 1) {
        heartStatus.textContent = "Nice… now tap heart 2.";
      } else if (expectedOrder === 2) {
        heartStatus.textContent = "Almost there… tap heart 3.";
      } else if (expectedOrder === 3) {
        heartStatus.textContent = "Perfect. Unlocking the question…";
        locked = true;
        setTimeout(() => {
          showScreen("question");
        }, 800);
      }
      expectedOrder += 1;
    } else {
      // Wrong order
      btn.classList.add("wrong");
      heartStatus.textContent =
        "Oops, wrong heart. Start again from 1, then 2, then 3.";
      expectedOrder = 1;
      heartButtons.forEach((b) => b.classList.remove("completed"));
    }
  });
});

// Question buttons
const btnYes = document.getElementById("btn-yes");
const btnNo = document.getElementById("btn-no");
const btnBackToQuestion = document.getElementById("btn-back-to-question");

btnYes.addEventListener("click", () => {
  showScreen("yes");
});

btnNo.addEventListener("click", () => {
  showScreen("no");
});

btnBackToQuestion.addEventListener("click", () => {
  showScreen("question");
});
