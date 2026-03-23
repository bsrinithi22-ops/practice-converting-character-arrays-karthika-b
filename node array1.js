// Task 1: Decode the reversed messages

let msg1 = " !yako eb ll'uoy dna ,gniog peeK !sgnittes fo yteirav a ni slliks gnidoc esu osla nac uoY !ti teg ll'uoy ,tsisrep uoy fi tub ,tsrif ta drah mees yam gnidoC";
let decoded1 = msg1.split('').reverse().join('');
console.log(decoded1);

let msg2 = "!ecitcarp htiw retteb teg ll‘uoy ,emit ekaT .tsrif ta drah leef lliw gnitirw edoc tuB";
let decoded2 = msg2.split('').reverse().join('');
console.log(decoded2);

let msg3 = "!elpoep rehto morf tnereffid on era uoy ,elbuort evah uoy fI .lanoisseforp a ekil leef ot evah t'nod uoY";
let decoded3 = msg3.split('').reverse().join('');
console.log(decoded3);

let msg4 = ".rettam llits yeht ,smargorp llams etirw ylno nac uoy fI .tnemom tcefrep eht rof tiaw t'noD .yadot trats tsuJ";
let decoded4 = msg4.split('').reverse().join('');
console.log(decoded4);


// Task 2: Your own reversed messages

let myMessage1 = "You are learning more every single day.";
let reversed1 = myMessage1.split('').reverse().join('');
console.log(reversed1);

let myMessage2 = "Small steps forward still move you ahead.";
let reversed2 = myMessage2.split('').reverse().join('');
console.log(reversed2);
