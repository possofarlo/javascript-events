const button = document.getElementById('myButton');
button.onclick = () => alert('Button clicked - DOM property Method');

let btn = document.getElementById('thirdButton');
let output = document.getElementById('output');
btn.addEventListener('click', () => {
  output.textContent = 'Button Clicked - addEventListener Method';
});

let input = document.getElementById('inputBox');
let typedText = document.getElementById('typedText');

input.addEventListener('keydown', e => console.log("Key:", e.key));
input.addEventListener('focus', () => input.style.backgroundColor = 'lightblue');
input.addEventListener('blur', () => input.style.backgroundColor = 'lightyellow');
input.addEventListener('input', () => typedText.textContent = "You typed: " + input.value);

const form = document.getElementById('signupForm');
const formMessage = document.getElementById('formMessage');

form.addEventListener('submit', e => {
  e.preventDefault();
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const password = document.getElementById('password').value.trim();

  if (!name || !email || !password) {
    formMessage.textContent = "All fields are required!";
    formMessage.style.color = "red"; return;
  }
  if (!email.includes("@")) {
    formMessage.textContent = "Enter a valid email!";
    formMessage.style.color = "red"; return;
  }
  if (password.length < 6) {
    formMessage.textContent = "Password must be at least 6 characters!";
    formMessage.style.color = "red"; return;
  }
  formMessage.textContent = "Form submitted successfully!";
  formMessage.style.color = "green";
});
