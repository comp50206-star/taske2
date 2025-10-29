//ADLA && HANEEN
// TASKE 2:
let num = 237;

while (num > 0) {
  let count = 0;
  for (let i = 2; i < num - 1; i++) if (num % i == 0) count++;
  if (count == 0) console.log(num);
  num--;
}
