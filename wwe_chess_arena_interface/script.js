
// 1. Select the main arena screen
const arenaScreen = document.querySelector(".arena-screen");

// 2. Select the PLAY and BACK buttons
const playButton = document.getElementById("play-button");
const backButton = document.getElementById("back-button");

// 3. What happens when PLAY is clicked
playButton.addEventListener("click", () => {
  arenaScreen.classList.add("is-playing");
});

// 4. What happens when BACK is clicked
backButton.addEventListener("click", () => {
  arenaScreen.classList.remove("is-playing");
});

const gameScreen = document.getElementById("game-screen")
const superstarScreen = document.getElementById("superstar-screen");
const nextButton = document.getElementById("start-match");
nextButton.addEventListener("click",()=>{
gameScreen.style.display = "none";
superstarScreen.style.display = "block";

});
const backToConfigButton = document.getElementById("back-to-config");
backToConfigButton.addEventListener("click",()=>{
   superstarScreen.style.display = "none";
    gameScreen.style.display = "flex";
});
const selectButtons = document.querySelectorAll(".select-superstar");
let selectedCount = 0;
const selectedCountDisplay = document.getElementById("selected-count");
const confirmButton = document.getElementById("confirm-superstars");
const selectionMessage = document.getElementById("selection-message");
const arenaStage = document.querySelector(".arena-stage");
let selectedSuperstars =[
];
selectButtons.forEach((button) => {
 button.addEventListener("click", () => {

        const superstarCard = button.closest(".superstar-card")
        const superstarName = superstarCard.querySelector("h3").textContent
if (selectedSuperstars.includes(superstarName)) {
    const superstarIndex = selectedSuperstars.indexOf(superstarName);
    selectedSuperstars.splice(superstarIndex, 1);
    superstarCard.classList.remove("selected");
    button.textContent = "SELECT";
    selectedCount--;
    selectedCountDisplay.textContent = selectedCount;
} else {
  if (selectedCount < 3) {
     selectedSuperstars.push(superstarName);
     superstarCard.classList.add("selected");
     button.textContent = "SELECTED";

    selectedCount++;

    selectedCountDisplay.textContent = selectedCount;
}
else {
    console.log("You can select only 3 superstars!");
}}
 selectionMessage.textContent = "";   });
});
confirmButton.addEventListener("click",()=>{
if(selectedCount===3)
{selectionMessage.textContent = "";
  superstarScreen.style.display = "none";
arenaStage.style.display = "block";

}

else {

       selectionMessage.textContent = "Please select exactly 3 superstars!";

    }

});






