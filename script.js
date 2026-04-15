const questions=[
    {
    question: "which data structure uses LIFO structure- ",
    answers: [
        { text: "stack", correct: true },
        { text: "queue", correct: false },
        { text: "array", correct: false },
        { text: "graph", correct: false },
    ]
},
{
    question: "which sorting algorithm has best case O(n log n)- ",
    answers: [
        { text: "bubble sort", correct: false },
        { text: "merge sort", correct: true },
        { text: "selection sort", correct: false },
        { text: "insertion sort", correct: false },
    ]
},
{
    question: "which data structure is used in recursion- ",
    answers: [
        { text: "queue", correct: false },
        { text: "stack", correct: true },
        { text: "array", correct: false },
        { text: "tree", correct: false },
    ]
},
{
    question: "which traversal is used in binary search tree to get sorted output- ",
    answers: [
        { text: "preorder", correct: false },
        { text: "postorder", correct: false },
        { text: "inorder", correct: true },
        { text: "level order", correct: false },
    ]
},
{
    question: "which data structure uses key-value pairs- ",
    answers: [
        { text: "array", correct: false },
        { text: "object", correct: true },
        { text: "stack", correct: false },
        { text: "queue", correct: false },
    ]
},
{
    question: "time complexity of accessing element in array- ",
    answers: [
        { text: "O(n)", correct: false },
        { text: "O(log n)", correct: false },
        { text: "O(1)", correct: true },
        { text: "O(n log n)", correct: false },
    ]
},
{
    question: "which algorithm is used to find shortest path- ",
    answers: [
        { text: "DFS", correct: false },
        { text: "BFS", correct: false },
        { text: "Dijkstra", correct: true },
        { text: "Binary search", correct: false },
    ]
},
{
    question: "which data structure is used for BFS- ",
    answers: [
        { text: "stack", correct: false },
        { text: "queue", correct: true },
        { text: "array", correct: false },
        { text: "tree", correct: false },
    ]
},
{
    question: "which sorting algorithm is the fastest in average case- ",
    answers: [
        { text: "bubble sort", correct: false },
        { text: "quick sort", correct: true },
        { text: "selection sort", correct: false },
        { text: "insertion sort", correct: false },
    ]
},
{
    question: "which data structure is hierarchical- ",
    answers: [
        { text: "array", correct: false },
        { text: "linked list", correct: false },
        { text: "tree", correct: true },
        { text: "stack", correct: false },
    ]
}

]
const questionElement=document.getElementById("question");
const answerButtons=document.getElementById("answer-buttons");
const nextButton=document.getElementById("next-btn");
const resultContainer=document.getElementById("result");
const scoreElement=document.getElementById("score");
const progress=document.getElementById("progress");
const timerElement=document.getElementById("timer");

let currentQuestionIndex=0;
let score=0;
let timeLeft=15;
let timer;

function startQuiz()
{
    currentQuestionIndex=0;
    score=0;
    resultContainer.classList.add("hidden")
    showQuestion();
}
function showQuestion()
{
    resetState();
    startTimer();
    let currentQuestion=questions[currentQuestionIndex];
    questionElement.innerText=currentQuestion.question;
    progress.innerText="question "+(currentQuestionIndex+1)+ "/"+ questions.length;

    currentQuestion.answers.forEach(answer=>{
       const button=document.createElement("button");
       button.innerText=answer.text;
       button.addEventListener("click",()=>selectAnswer(answer,button));
       answerButtons.appendChild(button)
    });
    console.log(currentQuestion.question)
}
function resetState()
{
    clearInterval(timer);
    nextButton.style.display="none";
    timeLeft=15;
    timerElement.innerText=timeLeft;
    answerButtons.innerHTML=" ";
}
function startTimer()
{
    timer=setInterval(()=>{
        timeLeft--;
        timerElement.innerText=timeLeft;
        if(timeLeft<=0)
        {
            clearInterval(timer);
            nextButton.style.display="block";
        }
    },1000);
}
function selectAnswer(answer,button)
{
    clearInterval(timer);
    if(answer.correct)
    {
        score++;
        button.classList.add("correct");
    }
    else
    {
        button.classList.add("wrong");
    }
    Array.from(answerButtons.children).forEach(btn=>
    {
        btn.disabled=true;
    });
     /* What does Array.from() do?

It converts array-like objects into real arrays.

An HTMLCollection is array-like because:

It has a .length

It has indexed elements [0], [1], [2]

But it’s not a true array */

    nextButton.style.display="block";
}
nextButton.addEventListener("click",()=>{
    currentQuestionIndex++;
    if(currentQuestionIndex<questions.length)
    {
        showQuestion();
    }
    else
    {
        showResult();
    }
});
function showResult()
{
    resultContainer.classList.remove("hidden");
    scoreElement.innerText=score;
}
startQuiz();