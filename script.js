let players = [];
let imposterIndex;
let currentPlayer = 0;

function startGame() {
    const count = document.getElementById("playerCount").value;

    if (count < 3 || count > 6) {
        alert("Choose between 3 to 6 players");
        return;
    }

    players = new Array(Number(count)).fill("Crewmate");
    imposterIndex = Math.floor(Math.random() * count);
    players[imposterIndex] = "Imposter";

    document.getElementById("setup").classList.add("hidden");
    document.getElementById("game").classList.remove("hidden");

    showRole();
}

function showRole() {
    document.getElementById("roleText").innerText =
        `Player ${currentPlayer + 1}, your role is: ${players[currentPlayer]}`;
}

function nextPlayer() {
    currentPlayer++;

    if (currentPlayer < players.length) {
        showRole();
    } else {
        document.getElementById("game").classList.add("hidden");
        startVoting();
    }
}

function startVoting() {
    document.getElementById("voting").classList.remove("hidden");
    const voteDiv = document.getElementById("voteButtons");

    players.forEach((_, index) => {
        const btn = document.createElement("button");
        btn.innerText = `Vote Player ${index + 1}`;
        btn.onclick = () => vote(index);
        voteDiv.appendChild(btn);
    });
}

function vote(votedIndex) {
    document.getElementById("voting").classList.add("hidden");

    if (votedIndex === imposterIndex) {
        document.getElementById("result").innerText =
            "🎉 Crewmates Win! Imposter Eliminated!";
    } else {
        document.getElementById("result").innerText =
            "💀 Imposter Wins! Wrong Player Eliminated!";
    }
}
