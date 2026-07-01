console.log("connect");
const btn = document.getElementById("btn");
const progress = document.getElementById("progress");
const fill = document.getElementById("fill");
const fill1 = document.getElementById("fill1");
const fill2 = document.getElementById("fill2");
const tag = document.getElementById("tag");
const tag1 = document.getElementById("tag1");
const tag2 = document.getElementById("tag2");
function hello(name) {
  console.log(name);
}
let count = 0;
let count1 = 0;
let count2 = 0;
hello(fill);
hello(fill1);
hello(fill2);
hello(tag);
btn.addEventListener("click", () => {
  console.log("移動");
  progress.scrollIntoView({ behavior: "smooth" });
});
fill.style.width = "60%";
fill1.style.width = "55%";
fill2.style.width = "30%";
const timer = setInterval(() => {
  count++;
  tag.textContent = count + "%";
  if (count >= 60) {
    clearInterval(timer);
  }
}, 23);
const timer1 = setInterval(() => {
  count1++;
  tag1.textContent = count1 + "%";
  if (count1 >= 55) {
    clearInterval(timer1);
  }
}, 23);
const timer2 = setInterval(() => {
  count2++;
  tag2.textContent = count2 + "%";
  if (count2 >= 30) {
    clearInterval(timer2);
  }
}, 23);
