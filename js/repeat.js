
//validate repeat entry
again = window.prompt("Repeat entries? (y/n)", "y");
} while (again === "y");
again = prompt('Run application again? (y or n)', 'y');
 if (again !== 'y' && again !== 'n') {
 alert("Invalid input. Please enter 'y' or 'n'.");
 again = prompt('Run application again? (y or n)', 'y');
}