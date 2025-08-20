let soz = prompt("String typedagi malumot kiriting");
let num = +prompt("Number typedagi malumot kiriting");
let boolean = Boolean(prompt("Boolean typedagi malumot kiriting"));
confirm("Hamma malumotlarni to'g'ri kiritganizga ishonchingiz komilmi?");
alert(`Siz kiritgan malumot ${soz} ${typeof soz} type dagi malumot 
    Siz kiritgan ${num} sozi ${typeof num} typega tegishli
    Siz kiritgan ${boolean} sozi ${typeof boolean} typega tegishli  `);
console.log(soz);
console.log(num);
console.log(boolean);
