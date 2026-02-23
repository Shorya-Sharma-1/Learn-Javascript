const score = JSON.parse(localStorage.getItem(`score`)) || {
         Wins : 0,
         Looses : 0,
         Ties : 0
      };

    
    

    updatedScore();

    function playGame(playerMove){
       let Result;
      
      if(playerMove === `Scissors`){
        if(computerMove === `Rock`){
          Result = `You lost`;
        }

        else if(computerMove === `Paper`){
          Result = `You Won`;
        }

        else if(computerMove === `Scissors`){
          Result = `Tie`;
        }
      }

      else if(playerMove === `Paper`){
        if(computerMove === `Rock`){
          Result = `You Won`;
        }

        else if(computerMove === `Paper`){
          Result = `Tie`;
        }

        else if(computerMove === `Scissors`){
          Result = `You lost`;
        }
      }


      else if(playerMove === `Rock`) {
        if(computerMove === `Rock`){
          Result = `Tie`;
        }

        else if(computerMove === `Paper`){
          Result = `You lost`;
        }

        else if(computerMove === `Scissors`){
          Result = `You Won`;
        }

      }
      if(Result === `You Won`){
          score.Wins += 1;
      }
      else if (Result === `You lost`){
          score.Looses += 1;
      }
      else if (Result === `Tie`){
          score.Ties += 1;
      }

      localStorage.setItem(`score` , JSON.stringify(score));


      updatedScore();

      document.querySelector('.js-result')
        .innerHTML = Result;
      
      document.querySelector('.js-chose')
         .innerHTML = `You choose <img src="../images/${playerMove}-emoji.png" class="move-icon"> <img src="../images/${computerMove}-emoji.png" class="move-icon" >Computer choosed`;
    }
        
    function updatedScore() {
        document.querySelector('.js-score')
          .innerHTML = `Wins: ${score.Wins}, Looses: ${score.Looses}, Ties: ${score.Ties}`;
    }

    
    


    let computerMove;

    function pickComputerMove() {
      const randomNo = Math.random();

      
      if(randomNo >=0 && randomNo <1/3) {
        computerMove =`Rock`;
      }

      else if(randomNo >= 1/3 && randomNo <2/3) {
        computerMove =`Paper`;
      }

      else if(randomNo >=2/3 && randomNo < 1) {
        computerMove =`Scissors`;
      }
    }
