import fs from 'node:fs/promises';
import readline from 'node:readline/promises';
import process from 'node:process';

// Создаём readline-интерфейс
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

// JSON с вопросами
let questions;
try {
  const data = await fs.readFile('./question.json', 'utf8');
  questions = JSON.parse(data);
} catch (err) {
  console.error('Ошибка при чтении файла с вопросами:', err.message);
  process.exit(1);
}

console.log('\nДобро пожаловать в Квиз по Node.js!');
console.log('Введите номер ответа и нажмите Enter. Чтобы выйти досрочно — Ctrl + C\n');

let currentIndex = 0;
let correctCount = 0;

while (currentIndex < questions.length) {
  const q = questions[currentIndex];

  console.log(`\nВопрос ${currentIndex + 1}: ${q.question}`);
  q.options.forEach((opt, idx) => {
    console.log(`  ${idx + 1}. ${opt}`);
  });

  let answer;

  while (true) {
    const input = await rl.question('Ваш ответ: ');
    const parsed = Number(input);

    if (
      Number.isInteger(parsed) &&
      parsed >= 1 &&
      parsed <= q.options.length
    ) {
      answer = parsed - 1;
      break;
    } else {
      console.log('Введите корректный номер варианта ответа.');
    }
  }

  if (answer === q.correctIndex) {
    console.log('Правильный ответ.');
    correctCount++;
  } else {
    console.log(`Неправильный ответ.`);
  }

  currentIndex++;
}

console.log('\nКвиз завершён!');
console.log(`Вы правильно ответили на ${correctCount} из ${questions.length} вопросов.\n`);

rl.close();


/*
Напишите программу Квиз, с использованием readline и process

В уроке приложен файл с вопросами, его необходимо будет подгружать
при запуске программы
Программа должна использовать консольный ввод и вывод для взаимодействия
с пользователем.

В начале программы, выведите приветственное сообщение и инструкции
для пользователя;
Создайте переменные для отслеживания текущего вопроса и количества
правильных ответов. Изначально оба значения должны быть равны 0;
На каждой итерации квиза, выведите текущий вопрос и варианты ответов;
Пользователь должен будет ввести номер варианта ответа;
Проверьте, является ли введенный ответ числом и находится ли он в
диапазоне допустимых значений;
Если число валидно, то проводим проверку на правильность, если число
невалидно, то задаем вопрос снова;
Если введенный ответ правильный, увеличьте счетчик правильных ответов;
После каждого ответа, выведите сообщение о том, правильный ли был
выбран ответ;
Перейдите к следующему вопросу и повторите шаги с 6 по 10 до тех пор,
пока не пройдетесь по всем вопросам из массива;
По окончании квиза, выведите сообщение о завершении и общее количество
правильных ответов.
*/
