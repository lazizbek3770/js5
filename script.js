let users = {}; 
let miqdor = +prompt("Nechta foydalanuvchi kiritmoqchisiz? (1-10 orasida)");

for (let i = 1; i <= miqdor; i++) {
  let ism = prompt(i + "-foydalanuvchining ismini kiriting:");
  let yosh = +prompt(i + "-foydalanuvchining yoshini kiriting:");

  if (!ism) {
    ism="name"+i
  }
   
  if (!yosh) {
    yosh=0;
  }
  users[i] = { ism: ism, yosh: yosh };

  console.log(
  "Foydalanuvchi"+ i ,
  "Ismi: "+ ism, 
  "Yoshi:" + yosh);
}

console.log("obyekt:", users);

