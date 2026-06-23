// Your game must:

// Display a 3x3 board.
// Let Player X and Player O take turns.
// Add the current player’s mark to a square when it is clicked.
// Not allow a player to click a square that already has a mark.
// Show a message that says whose turn it is.
// win detection
// tie detection
// a message that says who won
// Include a reset button that clears the board and starts the game again.
// DOM Requirements
// Your JavaScript must:

// Use document.querySelector() or document.querySelectorAll().
// Use addEventListener().
// Use event.target to know which square was clicked.
// Use textContent to update the page.
// Use classList to add or remove CSS classes.

/*-------------------------------- Constants --------------------------------*/

/*-------------------------------- Variables --------------------------------*/
// let x = 'x'
// PlayingUser = ''

/*------------------------ Cached Element References ------------------------*/
// const Msg = document.querySelector('#message')
// const BoarD = document.querySelector('.board')
// const SQR = document.querySelector('.sqr')

/*----------------------------- Event Listeners -----------------------------*/
// Msg.textContent = 'Its x turn'

// BoarD.addEventListener('click', function(event){
//     const clicked = event.target 
//     if (clicked && clicked.textContent === ''){
//         clicked.textContent = x;
//     } else if (x === 'x'){
//         x = 'o';
//     } else {
//         x = 'x'
//     }
    
//     // event.target.textContent = 'O'
    
//     // if (clicked){
//     //     event.target.textContent = 'X'
//     // }

// })
    // if (PlayingUser === 'X'){
    //     Msg.textContent = 'X'
    // }
    // const clicked = event.target 

    




// SQR.addEventListener('click', function(){
//     if(UserX === true){
//         Msg.textContent = 'Its o turn'
//         SQR.textContent = 'X'
//     } else if (UserO === false) {
//         SQR.textContent = 'O'
//         Msg.textContent = 'Its x turn'
//     }
// })

/*-------------------------------- Functions --------------------------------*/

/*-------------------------------- Constants --------------------------------*/

/*-------------------------------- Variables --------------------------------*/
turn = 'x'
active = true

const combinaTion = [
  [0, 1, 2], 
  [3, 4, 5], 
  [6, 7, 8], 
  [0, 3, 6], 
  [1, 4, 7], 
  [2, 5, 8], 
  [0, 4, 8], 
  [2, 4, 6] 
];
/*------------------------ Cached Element References ------------------------*/
const SQR = document.querySelectorAll('.sqr')
const Msg = document.querySelector('#message')
const BoarD = document.querySelector('.board')
const ReSet = document.querySelector('#reset');
/*----------------------------- Event Listeners -----------------------------*/
Msg.textContent = `It's ${turn}'s turn`;

BoarD.addEventListener('click', function(event) {
    const clicked = event.target; 
    
    if (active && clicked.classList.contains('sqr') && clicked.textContent === '') {
        clicked.textContent = turn;
        
        CheckW();
        
        if (active) {
            if (turn === 'x') {
                turn = 'o';
            } else {
                turn = 'x';
            }
            Msg.textContent = `It's ${turn}'s turn`;
        }
    }
});

ReSet.addEventListener('click', function() {
    turn = 'X';
    active = true;
    Msg.textContent = `It's ${turn}'s turn`;
    SQR.forEach(sqr => {
        sqr.textContent = '';
    });
});


/*-------------------------------- Functions --------------------------------*/

function CheckW(){
    let WinRound = false

    for (let i = 0; i < combinaTion.length; i++) {
        const c = combinaTion[i];
        const cA = SQR[c[0]].textContent;
        const cB = SQR[c[1]].textContent;
        const cC = SQR[c[2]].textContent;

        if (cA !== '' && cB !== '' && cC !== '') {
            if (cA === cB && cA === cC) {
                WinRound = true;
            }
        }
    }
    if (WinRound) {
        Msg.textContent = `Player ${turn} wins the game!`;
        active = false;
    }
    if (active) {
        let boardFilled = true;
        
        SQR.forEach(sqr => {
            if (sqr.textContent === '') {
                boardFilled = false;
            }
        });

        if (boardFilled) {
            Msg.textContent = "It's a tie!";
            active = false;
        }
    }
}




