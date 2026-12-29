for (let i = 0; i < 2; i++) {
  console.log('Привет');
}

for (let i = 1; i <= 5; i++) {
  console.log(i);
}

for (let i = 7; i <= 22; i++) {
  console.log(i);
}

let obj = {
  'Коля': '200',
  'Вася': '300',
  'Петя': '400'
};

for (let name in obj) {
  console.log(`${name} — зарплата ${obj[name]} долларов`);
}

let n = 1000;
let num = 0;

while (n >= 50) {
  n /= 2;
  num++;
}

console.log(n);
console.log(num);

let firstFriday = 3;

for (let day = firstFriday; day <= 31; day += 7) {
  console.log(`Сегодня пятница, ${day}-е число. Необходимо подготовить отчет.`);
}

let k = 100;
let iterations = 0;

while (k >= 0) {
  k -= 7;
  iterations++;
}

console.log(k);
console.log(iterations);

let months = [
  'Январь', 'Февраль', 'Март', 'Апрель', 'Май', 'Июнь',
  'Июль', 'Август', 'Сентябрь', 'Октябрь', 'Ноябрь', 'Декабрь'
];

for (let i = 0; i < months.length; i++) {
  console.log(`${i + 1}. ${months[i]}`);
}

let book = {
  'название': 'Дети капитана Гранта',
  'автор': 'Жюль Верн',
  'год издания': 1868,
  'жанр': 'Приключения'
};

for (let property in book) {
  console.log(`${property}: ${book[property]}`);
}

let numbers = [];

for (let i = 0; i < 10; i++) {
  numbers.push(Math.floor(Math.random() * 100));
}

let minimum = numbers[0];

for (let i = 1; i < numbers.length; i++) {
  if (numbers[i] < minimum) {
    minimum = numbers[i];
  }
}

console.log(minimum);
