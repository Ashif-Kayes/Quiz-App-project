const btn = document.querySelector(".btn button");
const rules = document.querySelector(".rules");
const btn1 = document.querySelector(".buttons .btn1");
const question = document.querySelector(".question");
const btn2 = document.querySelector(".buttons .btn2");
const timecount=document.querySelector(".timecount .second")
const timeLine=document.querySelector(".header .timeline")
const quiz = document.querySelector(".quiz"); // First page
quiz.style.display = "block";
rules.style.display = "none";
btn.onclick = () => {
  quiz.style.display = "none"; // Hide the first page
  rules.style.display = "block"; // Show the rules page
  rules.classList.add("active");
};

btn1.onclick = () => {
  rules.classList.remove("active");
};

btn2.onclick = () => {
  rules.classList.remove("active");
  question.classList.add("active2");
  showQuestion(0);
  startTimer(15)
  startTimerLine(0)
};

const nextbtn = document.querySelector(".nextbtn");
let que_count = 0;
let counter;
let timeValue=15;
let counterLine;
let widthvalue=0;
let userScore=0;

const resultbox=document.querySelector(".resultbox")
  const restart1=document.querySelector(".btns .restart1")
  const restart2=document.querySelector(".btns .restart2")
  
  restart2.onclick=()=>{
    window.location.reload()
  }
  restart1.onclick=()=>{
    resetQuiz()
  }
  function resetQuiz() {
    que_count = 0; // Reset question count to the first question
    userScore = 0; // Reset user score
    widthvalue = 0; // Reset the timeline progress width
  
    // Hide result box and show the first question
    resultbox.classList.remove("activeResult");
    question.classList.add("active2");
  
    // Reset the question and start timer for the first question
    showQuestion(que_count); // Show the first question again
    clearInterval(counter); // Clear any previous timers
    startTimer(timeValue); // Restart timer for the first question
    clearInterval(counterLine); // Clear the previous timeline interval
    startTimerLine(widthvalue); // Restart the progress bar
  }
  nextbtn.onclick = () => {
    if (que_count < questions.length - 1) {
      que_count++;
      showQuestion(que_count);
      clearInterval(counter);
      startTimer(timeValue);
      clearInterval(counterLine);
      startTimerLine(widthvalue);
      nextbtn.style.display = "none";
    } else {
      console.log("You Have Completed Your Task");
      showresult(); // Call this only when the quiz is finished
    }
  };
  

function showQuestion(index) {
  const que_text = document.querySelector(".txt");
  const myoption = document.querySelector(".myoption");
  let option_tag = '<div class="option">' + questions[index].options[0] + '</div>'
    + '<div class="option">' + questions[index].options[1] + '</div>'
    + '<div class="option">' + questions[index].options[2] + '</div>'
    + '<div class="option">' + questions[index].options[3] + '</div>';
  let que_tag = "<span>" + questions[index].num + '.' + questions[index].question + "</span>";
  que_text.innerHTML = que_tag;
  myoption.innerHTML = option_tag;
  const total = document.querySelector(".total");
  let totaltag = '<p>' + questions[index].num + ' of 5 </p>';
  total.innerHTML = totaltag;

  const options = myoption.querySelectorAll(".option");
  for (let i = 0; i < options.length; i++) {
    options[i].setAttribute("onclick", "optionSelected(this)");
    options[i].classList.remove("disabled"); // Ensure options are clickable initially
  }
}
  let tick='<div class="tick icon"><i class="fas fa-check"></i></div>'
  let cross='<div class="cross icon"><i class="fas fa-times"></i></div>'
function optionSelected(answer) {
  clearInterval(counter)
  clearInterval(counterLine)
  const options = document.querySelectorAll(".myoption .option");
  let userAns = answer.textContent;
  let correctAns = questions[que_count].answer;

  // Disable all options after one is selected
  for (let option of options) {
    option.classList.add("disabled");
    option.removeAttribute("onclick"); // Remove click event from all options
  }

  if (userAns == correctAns) {
    userScore+=1
    answer.classList.add("correct");
    console.log("Answer Is Correct");
    answer.insertAdjacentHTML("beforeend",tick)

  } else {
    answer.classList.add("incorrect");
    console.log("Answer Is Wrong");
    answer.insertAdjacentHTML("beforeend",cross)

    // Show the correct answer
    for (let option of options) {
      if (option.textContent == correctAns) {
        option.classList.add("correct");
        option.insertAdjacentHTML("beforeend",tick) // Highlight the correct answer
      }
    }
  }
  nextbtn.style.display="block"
}

function startTimer(time){
  counter=setInterval(timer,1000)
  function timer(){
    timecount.textContent=time
    time--
    if (time < 0) {
      clearInterval(counter); // Stop the timer once it reaches 0
      timecount.textContent = "00";
  }
}
}

function startTimerLine(time){
counterLine=setInterval(timer,50)
function timer(){
  time+=1
  timeLine.style.width = time +"px"
  if(time>319){
    clearInterval(counterLine)
  }
}
}

function showresult() {
  rules.classList.remove("active");
  question.classList.remove("active2");
  resultbox.classList.add("activeResult"); // Shows the result box
  
  const scoreText = document.querySelector(".score");
  
  if (userScore > 3) {
    // Correctly create a string using template literals
    let scoretag = `<span> Congratulations You Got <p>${userScore}</p> Out of <p>${questions.length}</p></span>`;
    scoreText.innerHTML = scoretag; // Assign the HTML string to innerHTML
  }
  else if(userScore>1){
    let scoretag = `<span> Carry On You Got <p>${userScore}</p> Out of <p>${questions.length}</p></span>`;
    scoreText.innerHTML = scoretag;
  }
  else{
    let scoretag = `<span> I am sorry You Got <p>${userScore}</p> Out of <p>${questions.length}</p></span>`;
    scoreText.innerHTML = scoretag;
  }
}
