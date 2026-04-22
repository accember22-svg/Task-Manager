// TASK MANAGER

const menu = `TASK MANAGER


What would you like to do (Please enter one of the options below):
"TASKS" - Display All Tasks
"NEW" - Add A New Task
"REMOVE" - Remove A Task
"CLOSE" - Close The Task Manager
`;


// Array for storing tasks   
const tasks = [
  `Charge MacBook`,
  `Master JavaScript`
];


// For displaying tasks to the user
let showTasks = ``;


// For storing the value of a new task
let newTask;


// For storing the number of the task to be removed
let num;


// For storing the value of the removed task
let removed;


// Displays the menu and captures user input
let userInput = prompt(menu);


// Loop: keeps showing the menu until the user types "CLOSE"
while (userInput !== `CLOSE`) {




  // YOUR CODE GOES HERE (between the braces of the while loop)

if (userInput === "TASK") {
}
showTasks = "YOUR TASK:\n";
for (let i = 0; i < tasks.length; i++) {

} 
showTasks += `\n${i + 1}. ${tasks[i]}`;

if (userInput === "NEW") {
    newTask = prompt ("Enter new task.")
    tasks.push(newTask);
    alert(`"${newTask}"  has been added.`);
}

if (userInput === "REMOVE"){
    showTasks = ("What task would you like to remove?")
    for (let i = 0; i < tasks.length; i++) {
        showTasks += `\n${i + 1}. ${tasks[i]}`;
    }
    num = parseInt(prompt(showTasks));
if (num > 0 && num <= tasks.length ) {
    removed = tasks.slice(num -1, 1);
    alert(`"${remove}$" has been removed.`)
} else { ("Ivalid number.")
}
    }


  // Show the menu again after each action
  userInput = prompt(menu);
}

alert(showTasks)


// User has exited the program
alert(`Thank you for using the Task Manager`);
