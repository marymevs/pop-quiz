let score = 0;

let responseInput = prompt(`Who won the 2026 Golden Globe for Best Director?
          [1] Chloe Zhao
          [2] Josh Safdie
          [3] Paul Thomas Anderson
        `);

validateResponse(
  responseInput,
  3,
  "So close! The correct answer was [3] Paul Thomas Anderson"
);

responseInput =
  prompt(`Which film won the 2026 Golden Globe for Best Film, Musical or Comedy?
          [1] One Battle After Another
          [2] Marty Supreme
          [3] If I Had Legs I'd Kick You
        `);

validateResponse(
  responseInput,
  1,
  "So close! The correct answer was [1] One Battle After Another"
);
responseInput = prompt(`Who won the 2026 Golden Globe for Best Screenplay?
          [1] Josh Safdie and Ronald Bronstein
          [2] Paul Thomas Anderson
          [3] Eva Victor
        `);

validateResponse(
  responseInput,
  2,
  "So close! The correct answer was [2] Paul Thomas Anderson"
);

if (score === 0) {
  alert("Darn, you got them all wrong");
} else if (score > 0 && score < 3) {
  alert(`Good effort! You got ${score} right`);
} else if (score === 3) {
  alert("Goated! You got them all right");
}

function validateResponse(responseInput, answer, alertMessage) {
  let response = Number(responseInput);
  if (Number.isNaN(response) || response > 3 || response < 1) {
    alert("Invalid input :(");
  } else if (response === answer) {
    score++;
    alert("Correct!");
  } else {
    alert(alertMessage);
  }
}
