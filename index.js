let score = 0;
let lives = 3;
let questionCOunt= 0;
let mode = "max"; // "max" for 20 questions, "three" for 3 lives
let difficulty = "easy"; // "easy", "medium", or "hard"

function getRandomQuestion() {
    let num1, num2, op, answer;
    let operators;

    if (diffictuly === "easy") {
        Num1= Math.floor(Math.random()*9) + 1; //1-9
        num2= Math. floor(Math.random()* 9) + 1;
        operators = [ "+", "-"];
      }
    }
    else if (difficulty === "medium") {
        if (Math.random() < 0.5) {
            //add/sub with 2 dgits
            num1 = Math. floor(Math. random()*90) + 10;
            num2 = Math. floor (Math. )

        }
    }
    const operators = ["+","-","*","/"];
    let num1 = Math.floor(Math.random() * 20) + 1;
    let num2 = Math.floor(Math.random() * 20) + 1;
    let op = operators[Math.floor(Math.random()* operators.length)]
    
    //prevent divison by 0
    if (op === "/"){
        while (num2===0){
            num2 = Math.floor(Math.random()* 20) + 1;
        }
        //make divison cleaner (integer result)
        num1 = num1 * num2;
    }

    return {
        expression: `${num1} ${op} ${num2}`,
        answer: eval(`${num1} ${op} ${num2}`)
    };
}

function askQuestion() { const{ expression, answer} =getRandomQuestions();
    questionCount++;
    console.log(`${questionCount}) ${expression} = ?`);

    let user = prompt(`${expression}= ? (or type "skip")`);

    if (!user) return;

    if (mode === "max" && user.toLowerCase() === "skip") 
        console.log("skip");
        console.log(`okay, Your score: ${score} + 0 = ${score}`);
        return; 
    }

    if (parseInt(user) === answer) {
        let old = score;
        score +=10;
        console.log(`correct! Your score: ${old} + 10 - ${score}`);
    }else{
        if (mode=== "max"){
            let old = score;
            score -= 5;
            console.log(`Wrong! Your score; ${old} -5 = ${score}`);
        } else if (mode === "three") {
            lives--;
            console.log(`wrong! Your lost a life. Lives left: ${lives}`);
        }
    }
    
    function playMaxMode() {
        for (let i = 0; i < 20; i++) {
            askQuestion();
             }
             console.log(`Game Over! Final Score: ${score}`);
            }

            function playthreeoutmode() {
                while (lives> 0) {
                    askQuestion();
                }      
                console.log(`Game Over! Final Score: ${score}`); 
    
    }


   
      
     
      
      
    