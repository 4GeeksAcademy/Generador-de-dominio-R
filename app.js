const choices = ["rock", "paper", "scissors", "lizard", "spock"]
const rules = {
  rock: ['scissors', "lizard"],
  paper: ["rock", "spock"],
  scissors: ["paper", "lizard"],
  lizard: ["spock", "paper"],
  spock: ["scissors", "rock"]
}


const jugar = (userChoice) => {
  const randomIndex = Math.floor(Math.random() * choices.length);
  const computerChoice = choices[randomIndex];
  console.log("La máquina eligió:"+ computerChoice);
   
    let resultado = "";
    if (userChoice === computerChoice) {
      resultado = "Empate";
    } else if (rules[userChoice].includes(computerChoice)) {
      resultado = "Ganaste";
    } else {
      resultado = "Perdiste";
    }

  console.log("el usuario eligió "+ userChoice); 
  console.log(resultado);
  
}

jugar("rock");
 