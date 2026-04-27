// ! Циклы

//? Цикл – бул бирдей же окшош кодду көп жолу автоматтык кайталайт турган конструкция.
//?🔹 for — цикл с известным количеством повторений.
//?🔹 while — выполняется, пока условие true.
//?🔹 do...while — выполняется минимум 1 раз, потом проверяет условие.

//?🔹 for...of — перебирает значения массива.
//?🔹 for...in — перебирает ключи (индексы или свойства).

// let res = [true, false, 46637];
// console.log(res[0]);
// console.log(res[1]);

// let x = 0;
// x++;
// x = x + 1;
// console.log(x);

// ! FOR

// for (let i = 0; i <= 5; i++) {
//   console.log(i);
// }

// for (let i = 5; i >= 1; i--) {
//   console.log(i);
// }

// let arr = [123, true, "hello", false];
// for (let i = 0; i < arr.length; i++) {
//   console.log(arr[i]);
// }

// ! FOR IN

// let list = [4, 5, 6];
// for (let i in list) {
//   console.log(i);
// }

let obj = { name: "Nurdan", age: 18 };
for (let i in obj) {
  console.log(`${i}: ${obj[i]};`);
}

// ! FOR OF

// let arr = [4, 5, 6];
// for (let i of arr) {
//   console.log(i);
// }

// ! BREAK

// let arr = [1, 2, 3, 4, 5, 6, 7];
// for (let i of arr) {
//   if (i === 3) {
//     break;
//     continue;
//   }
//   console.log(i);
// }

// let arr = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
// for (let i of arr) {
//   if (i % 2 === 0) {
//     console.log(i);
//   }
// }

// let sum = 0;
// let arr = [];
// for (let i = 1; i <= 20; i++) {
//   if (i % 2 === 0) {
//     console.log(i);
//     arr.push(i);
//   }
// }
// console.log(arr);

// ! EXAMPLES

// ! 1) Цикл -  for

// todo Number 1
// //? 1.  Выведи числа от 1 до 10 с помощью цикла for.
// for (let i = 1; i <= 10; i++) {
//   console.log(i);
// }

// todo Number 2

//? 2.Выведи только чётные числа от 2 до 20
// for (let i = 1; i <= 20; i++) {
//   if (i % 2 === 0) {
//     console.log(i);
//   }
// }

// todo Number 3

//? 3.Создай массив numbers = [5, 10, 15, 20, 25].
//? С помощью for выведи каждый элемент массива.

// let numbers = [5, 10, 15, 20, 25];
// for (let i of numbers) {
//   console.log(i);
// }

// let numbers = [5, 10, 15, 20, 25];

// for (let i = 0; i < numbers.length; i++) {
//   console.log(numbers[i]);
// }

// todo Number 4

//? 4. Найди сумму чисел от 1 до 5 и выведи результат:
//?  “Сумма = 15”

// let sum = 0;
// for (let i = 1; i <= 5; i++) {
//   sum += i;
// }
// console.log(sum);

// todo Number 5
//? 5.  Создай массив names = ["Алия", "Максат", "Жаныбек"].
//? Выведи сообщение: “Привет, Алия!”, “Привет, Максат!” и т.д.
//? (используй for)

// let names = ["Алия", "Максат", "Жаныбек"];
// for (let i = 0; i < names.length; i++) {
//   console.log(`Привет, ${names[i]}!`);
// }

// todo Number 6
//? 1.  Создай объект
//? let user = { name: "Алия", age: 20, city: "Бишкек" };
//? Выведи все ключи и их значения в виде:
//? name: Алия, age: 20, city: Бишкек

// let user = { name: "Алия", age: 20, city: "Бишкек" };
// for (let key in user) {
//   console.log(`${key}: ${user[key]},`);
// }

// todo Number 7

//? 2.  Создай массив fruits = ["apple", "banana", "orange"].
//? Выведи индексы и значения в виде:
//? 0: apple, 1: banana, 2: orange.

// let fruits = ["apple", "banana", "orange"];

// todo Number 8

//? .  Создай массив letters = ["a", "b", "c", "d"].
//? С помощью for...of добавь все буквы в одну строку: "abcd".

// let letters = ["a", "b", "c", "d"];

// todo Number 9
//? {a: 5, b: 20, c: 30}
//? Выведите только ключи, у которых значение больше 10

// todo Number 1

//? 1.  Выведи числа от 1 до 10 с помощью цикла for

// for (let i = 1; i <= 10; i++) {
//   console.log(i);
// }

// todo Number 2

//? 2.  Выведи только чётные числа от 2 до 20.

// for (let i = 2; i <= 20; i++) {
//   if (i % 2 === 0) console.log(i);
// }

// todo Number 3

//? 3. Создай массив numbers = [5, 10, 15, 20, 25].
//? С помощью for выведи каждый элемент массива.

// let numbers = [5, 10, 15, 20, 25];
// for (let i = 0; i < numbers.length; i++) {
//   console.log(numbers[i]);
// }

// todo Number 4

//? 4.  Найди сумму чисел от 1 до 5 и выведи результат:
//?  “Сумма = 15”

// let sum = 0;
// for (let i = 1; i <= 5; i++) {
//   sum += i;
// }
// console.log(sum);

// todo Number 5

//? 5.  Создай массив names = ["Алия", "Максат", "Жаныбек"].
//? Выведи сообщение: “Привет, Алия!”, “Привет, Максат!” и т.д.
//? (используй for)

// let names = ["Алия", "Максат", "Жаныбек"];
// for (let i = 0; i <= names.length; i++) {
//   console.log(`Привет, ${names[i]} !`);
// }

// todo Number 6

//? let user = { name: "Алия", age: 20, city: "Бишкек" };
//? Выведи все ключи и их значения в виде:
//? name: Алия, age: 20, city: Бишкек

// let user = { name: "Алия", age: 20, city: "Бишкек" };
// for (let i in user) {
//   console.log(`${i}: ${user[i]},`);
// }

// todo Number 7

//? 2.  Создай массив fruits = ["apple", "banana", "orange"].
//? Выведи индексы и значения в виде:
//?  0: apple, 1: banana, 2: orange.

// let fruits = ["apple", "banana", "orange"];
// for (let i in fruits) {
//   console.log(`${i}: ${fruits[i]},`);
// }

// todo Number 8

//? 3.  Создай объект student = { name: "Максат", score: 95 }.
//? Если ключ "score" больше 90, выведи "Отличный результат!".

// let student = { name: "Максат", score: 95 };
// for (let i in student) {
//   if (i === "score" && student[i] > 90) {
//     console.log("Отличный результат!");
//   }
// }

// todo Number 9

// ? 4.  Создай объект car = { brand: "BMW", color: "black", year: 2020 }.
// ? Выведи строку: "Машина BMW, цвет black, год 2020" — используя for...in.

// let car = { brand: "BMW", color: "black", year: 2020 };
// for (let i in car) {
//   console.log(`Машина ${car[brand]}, цвет ${car[i]}, год ${car[i]}`);
// }

// todo Number 10

//?  5. Сумма чётных чисел
//? С помощью while посчитай сумму всех чётных чисел от 1 до 20.

// let sum = 0;
// let i = 1;
// while (i <= 20) {
//   if (i % 2 === 0) {
//     sum += i;
//   }
//   i++;
// }
// console.log(sum);

// todo Number 11

// let i = 10;

// while (i > 0) {
//   console.log(i);
//   i--;
// }

// todo Number 12

// let i = prompt("Введите слово (для выхода введите 'exit')");
// while (i !== "exit") {
//   i = prompt("Введите слово (для выхода введите 'exit')");
// }

// todo Number 13

// let login;
// do {
//   login = prompt("Введите логин");
// } while (login !== "admin");
// alert("Доступ разрешён");
