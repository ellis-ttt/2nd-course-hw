let a = 10;
alert(a);
a = 20;
alert(a);

let firstIPhoneYear = 2007;
alert(firstIPhoneYear);

let javascriptCreator = "Брендан Айк";
alert(javascriptCreator);

let firstNumber = 10;
let secondNumber = 2;
alert(firstNumber + secondNumber);
alert(firstNumber - secondNumber);
alert(firstNumber * secondNumber);
alert(firstNumber / secondNumber);

let result = 2 ** 5;
alert(result);

a = 9;
let b = 2;
alert(a % b);

let num = 1;
num += 5;
num -= 3;
num *= 7;
num /= 3;
num++;
num--;
alert(num);

let age = prompt("Сколько вам лет?");
alert(age);

let user = {
  name: "Анна",
  age: 20,
  isAdmin: false
};

let userName = prompt("Как вас зовут?");
alert(`Привет, ${userName}!`);

let number = Number(prompt("Загадайте любое число."));
let doubledNumber = number * 2;
alert(doubledNumber);
let increasedNumber = doubledNumber + 10;
alert(increasedNumber);
let dividedNumber = increasedNumber / 2;
alert(dividedNumber);
let difference = dividedNumber - number;
alert(difference);
alert("Ответ равен 5.");
