function play(userChoice) {
      const result = document.getElementById("result");

      // Computer choice
      const choices = ['rock', 'paper', 'scissors'];
      const computerChoice = choices[Math.floor(Math.random() * 3)];

      // Determine winner
      let message = `You chose ${userChoice}, computer chose ${computerChoice}. `;

      if (userChoice === computerChoice) {
        message += "😄 It's a Tie!";
      } else if (
        (userChoice === 'rock' && computerChoice === 'scissors') ||
        (userChoice === 'paper' && computerChoice === 'rock') ||
        (userChoice === 'scissors' && computerChoice === 'paper')
      ) {
        message += "🏆 You Win!";
      } else {
        message += "💻 Computer Wins!";
      }

      result.textContent = message;
    }