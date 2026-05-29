let output = document.getElementById("output");


// function for showing result in box
function showResult(title, content){
  output.innerHTML += `
    <div class="box">
      <h2>${title}</h2>
      ${content}
    </div>
  `;
}


// 1. Full Name

let firstName = prompt("Enter first name");
let lastName = prompt("Enter last name");

let fullName = firstName + " " + lastName;

showResult(
  "Question 1",
  `<p>Hello ${fullName}</p>`
);


// 2. Mobile Length

let mobile = prompt("Enter your favorite mobile");

showResult(
  "Question 2",
  `<p>Favorite Mobile: ${mobile}</p>
   <p>Length: ${mobile.length}</p>`
);


// 3. Index of n

let country = "Pakistani";

showResult(
  "Question 3",
  `<p>String: ${country}</p>
   <p>Index of n: ${country.indexOf("n")}</p>`
);


// 4. Last index of l

let text = "Hello World";

showResult(
  "Question 4",
  `<p>String: ${text}</p>
   <p>Last Index of l: ${text.lastIndexOf("l")}</p>`
);


// 5. Character at index 3

let word = "Pakistani";

showResult(
  "Question 5",
  `<p>String: ${word}</p>
   <p>Character at index 3: ${word.charAt(3)}</p>`
);


// 6. concat() method

let first = prompt("Enter first name again");
let last = prompt("Enter last name again");

let full = first.concat(" ", last);

showResult(
  "Question 6",
  `<p>Hello ${full}</p>`
);


// 7. Replace Hyderabad with Islamabad

let city = "Hyderabad";

let newCity = city.replace("Hyderabad", "Islamabad");

showResult(
  "Question 7",
  `<p>City: ${city}</p>
   <p>After Replacement: ${newCity}</p>`
);


// 8. Replace and with &

let message = "Ali and Sami are best friends. They play cricket and football together.";

let newMessage = message.replaceAll("and", "&");

showResult(
  "Question 8",
  `<p>${newMessage}</p>`
);


// 9. String to Number

let str = "472";

let num = Number(str);

showResult(
  "Question 9",
  `<p>Value: ${str}</p>
   <p>Type: ${typeof str}</p>
   <br>
   <p>Value: ${num}</p>
   <p>Type: ${typeof num}</p>`
);


// 10. Upper Case

let userInput = prompt("Enter text");

showResult(
  "Question 10",
  `<p>User Input: ${userInput}</p>
   <p>Upper Case: ${userInput.toUpperCase()}</p>`
);


// 11. Title Case

let input = prompt("Enter text for title case");

let firstChar = input.slice(0,1).toUpperCase();
let otherChar = input.slice(1).toLowerCase();

let titleCase = firstChar + otherChar;

showResult(
  "Question 11",
  `<p>Title Case: ${titleCase}</p>`
);


// 12. Remove Dot

let number = 35.36;

let result = number.toString().replace(".", "");

showResult(
  "Question 12",
  `<p>Number: ${number}</p>
   <p>Result: ${result}</p>`
);