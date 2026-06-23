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
let x = 'x'
PlayingUser = ''
/*------------------------ Cached Element References ------------------------*/
const Msg = document.querySelector('#message')
const BoarD = document.querySelector('.board')
const SQR = document.querySelector('.sqr')

/*----------------------------- Event Listeners -----------------------------*/
Msg.textContent = 'Its x turn'

BoarD.addEventListener('click', function(event){
    const clicked = event.target 
    if (clicked && clicked.textContent === ''){
        clicked.textContent = x;
    } else if (x === 'x'){
        x = 'o';
    } else {
        x = 'x'
    }
    
    // event.target.textContent = 'O'
    
    // if (clicked){
    //     event.target.textContent = 'X'
    // }

})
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