// chapter 14 to 16

//part. 1
// var studentNames = [];


// part.2
// var studentNames = new Array();

// part.3
// var cities = ["Karachi", "Lahore", "Islamabad", "Multan"];

// part.4
// var numbers = [10, 20, 30, 40, 50];

// part.5
// var booleanValues = [true, false, true, false];

// part.6
// var mixedArray = ["Ali", 25, true, "Karachi"];

// part.7

// var qualifications = ["SSC","HSC","BCS","BS","BCOM","MS","M. Phil.","PhD"];

// document.write("<h2>"+"Qualifications:"+"</h2>");

// document.write("<ol>");
// document.write("<li>" + qualifications[0] + "</li>");
// document.write("<li>" + qualifications[1] + "</li>");
// document.write("<li>" + qualifications[2] + "</li>");
// document.write("<li>" + qualifications[3] + "</li>");
// document.write("<li>" + qualifications[4] + "</li>");
// document.write("<li>" + qualifications[5] + "</li>");
// document.write("<li>" + qualifications[6] + "</li>");
// document.write("<li>" + qualifications[7] + "</li>");
// document.write("</ol>");



// part.8

// var studentNames = ["Michael", "John", "Tony"];
// var scores = [320, 230, 480];
// var totalMarks = 500;

// document.write("Score of " + studentNames[0] + " is " + scores[0] + ". Percentage: " + (scores[0] / totalMarks * 100) + "%"+"<br>");
// document.write("Score of " + studentNames[1] + " is " + scores[1] + ". Percentage: " + (scores[1] / totalMarks * 100) + "%"+"<br>");
// document.write("Score of " + studentNames[2] + " is " + scores[2] + ". Percentage: " + (scores[2] / totalMarks * 100) + "%");


// part.9

// Initial Array
// var colors = ["Red", "Green", "Blue"];

// document.write("<h3>"+"Initial Array:"+"</h3>");
// document.write(colors + "<br>"+"<br>");


// a. Add color to beginning
// var colorStart = prompt("Which color do you want to add at the beginning?");

// colors.unshift(colorStart);

// document.write("After adding color at beginning: " + colors + "<br><br>");


// b. Add color to end
// var colorEnd = prompt("Which color do you want to add at the end?");

// colors.push(colorEnd);

// document.write("After adding color at end: " + colors + "<br><br>");


// c. Add two more colors to beginning
// colors.unshift("Yellow", "Orange");

// document.write("After adding two colors at beginning: " + colors + "<br><br>");


// d. Delete first color
// colors.shift();

// document.write("After deleting first color: " + colors + "<br><br>");


// e. Delete last color
// colors.pop();

// document.write("After deleting last color: " + colors + "<br><br>");


// f. Add color at desired index
// var index = +prompt("At which index do you want to add a color?");
// var newColor = prompt("Enter color name:");

// colors.splice(index, 0, newColor);

// document.write("After adding color at desired index: " + colors + "<br><br>");


// g. Delete colors from desired index
// var deleteIndex = +prompt("At which index do you want to delete color(s)?");
// var deleteCount = +prompt("How many colors do you want to delete?");

// colors.splice(deleteIndex, deleteCount);

// document.write("After deleting colors: " + colors);




// part.11

// var cities = ["Karachi", "Lahore", "Islamabad", "Quetta", "Peshawar"];

// var selectedCities = cities.slice(2, 4);

// document.write("Cities list:"+"<br>");
// document.write(cities + "<br>"+"<br>");

// document.write("Selected cities list:"+"<br>");
// document.write(selectedCities);



// part. 12

// var arr = ["This", "is", "my", "cat"];

// document.write("Array:"+"<br>");
// document.write(arr + "<br>"+"<br>");

// var str = arr.join(" ");

// document.write("String:"+"<br>");
// document.write(str);