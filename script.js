/* Uppgift 2 */

// Test före blocket
console.log("Före blocket");
console.log(typeof birthYear);
console.log(typeof pet);

//start på blocket
{
  const birthYear = 1996;
  let currentYear = 2026;

  let age = currentYear - birthYear;

  let name = "Liz";
  var pet = "dog";

  var pettreat = "biscuit";

  let dog = true;
  let cat = false;

  if (dog) {
    pettreat = "bone";
  } else if (cat) {
    pettreat = "catnip";
  }

  console.log(
    "Hello, my name is " +
      name +
      ". I am " +
      age +
      " years old. I have a " +
      pet +
      " and I give it a " +
      pettreat +
      ".",
  );
  /* Här skriver console ut informationen om att vi har en hund som vi ger ett ben, den går efter vad jag definerat */

  dog = false;
  cat = true;

  pet = "cat";

  console.log(
    "Hello, my name is " +
      name +
      ". I am " +
      age +
      " years old. I have a " +
      pet +
      " and I give it a " +
      pettreat +
      ".",
  );
  /* Skriver vi console .log här kommer vi att ge katten ett ben då vi har definerat cat som true men inte kört if igen för pettreat */

  if (dog) {
    pettreat = "bone";
  } else if (cat) {
    pettreat = "catnip";
  }

  console.log(
    "Hello, my name is " +
      name +
      ". I am " +
      age +
      " years old. I have a " +
      pet +
      " and I give it a " +
      pettreat +
      ".",
  );

  /* Här skriver console ut informationen om att vi har en katt som vi ger kattmynta då vi kört if igen */

  //test inuti block
  console.log("Inuti blocket:");
  console.log(typeof birthYear, birthYear);
  console.log(typeof name, name);
  console.log(typeof pet, pet);
  console.log(pettreat);

  //slutsats, allt syns i scope, valde att visa typeof och värdet för att checka av detta
}

// Slut på block

//Test efter block

//birthYear och name är inte tillgängliga utanför blocket eftersom
//const och let har blockscope, typeof returnerar därför "undefined".
//pet och pettreat är däremot tillgängliga eftersom de deklarerats med var.
console.log("Efter blocket:");
console.log(typeof birthYear);
console.log(typeof name);
console.log(typeof pet);
console.log(pettreat);

/* Uppgift 3 */

// const add = (num1, num2) => num1 + num2;

// console.log(add(5, 10));

/* 

1. Med let fungerar funktionen likadant, men variabeln kan då få ett nytt värde senare (t.ex. add = 5), 
så funktionen kan skrivas över av misstag. Med const går det inte.

2. funktionsdeklaration:
function add(num1, num2) 
{
return num1 + num2;
}

3. Att en funktion returnerar något betyder att den skickar tillbaka ett värde dit den anropades. 
add(5, 10) ger värdet 15, som kan sparas i en variabel eller skrivas ut.

*/

/* Uppgift 4 */

const add = (num1, num2) => {
  console.log(num1 == 0); // true
  console.log(num2 === "0"); // false, eftersom num2 är en number och '0' är en string
  console.log(num2 === 0); // true, eftersom num2 är en number och 0 är en number
  console.log(num1 == NaN); // false, eftersom num1 är 0 och NaN är inte lika med något värde, inte ens sig själv

  console.log(num1 ? "truthy" : "falsy");

  if (
    num1 !== null &&
    num2 !== undefined &&
    num2 !== null &&
    num1 !== undefined &&
    typeof num1 === "number" &&
    typeof num2 === "number"
  ) {
    return num1 + num2;
  } else {
    console.log("Båda värdena ska vara siffror");
  }
};

console.log(add(5, 10));

/* Reflektion

1. En ternary operator är den enda JS operatorn som tar tre operander. den har ett condition följt av frågetecken och sedan uttrycken truthy och falsy.
Den är ett kortare alternativ till att skriva en if else sats. och kan se ut typ såhär: ? värde som är sant ; värde som är falskt
Man använder en ternary operator när man vill välja mellan två värden och direkt tilldela en variabel eller returnera ett resultat på en kort rad.
Vill man vara lite mer flexibel kan en if-sats passa sig då den kan innehålla flera villkor.

2. === i javascript kallas för strict equality ooperator och tittar på om två operands är lika, då returneras bool resultatet.
== kallas för equality i javascript och kollar om två operands är lika och returnerar då bool resultatet. 
Och då tänker man, det är samma sak? Men det är det inte! === tycker att alltid ska säga att operands av olika typer är olika,
medan == försöker konvertera operands till samma typ innan den jämför dem.

3. !== null och !== undefined används i ifsatsen för att kontrollera att variabeln inte är null och heller inte undefiend.
typeof operatorn används returnerar en string som indikerar typen av operandens värde, info enligt MDN, och används här för att kontrollera att variabeln är av typen number.
Om villkoren inte har uppfyllts kommer ett felmeddelande att skrivas ut i console.log som meddelar att båda värdena måste vara siffror.

*/

/* Uppgift 5 */

const num1 = 0;
let arg1;
let sum = false;

console.log("sum, 1", add(sum, 1)); // false + 1 = undefined
console.log("0 as string, 3", add("0", 3)); //string + 3 = undefined samma som med "num1" nedan, men här är det en string som skickas in istället för en variabel
console.log("3, num1 as string", add(3, "num1")); //3 + num1 skriver som string med hartassar = undefined, Inuti funktionen blir det dock ett felmeddelande först pga båda är inte siffror
console.log("-5, num1", add(-5, num1)); //-5
console.log("arg1, 7", add(arg1, 7)); //arg1 + 7 = undefined
console.log("nothing", add()); //inget argument = undefined
console.log("1,1", add(1, 1)); // 1+1 = 2
console.log("num1, sum", add(num1, sum)); //0, false

//Varje gång man använder en string får man upp båda ska vara siffror i loggen.

/* Reflektion

1. 

Parameter: En parameter är namnet på placeholdern i en funktionsdeklaration. 
Variabel: En variabel lagrar ett värde som kan användas och ändras inne i koden och brukar oftast deklareras med let eller const.
Argument: Ett argument är det verkliga värdet som skickas in via ett anrop till en funktion.

Om en parameter är typ x,y så är ett argument 5,10 och en variabel kan vara x = 5, y = 10.

2. I sista raden i koden skrivs värdena för variablerna num1 och sum ut, vilket blir 0 och false.

num1 har värdet 0 då det är variabeln jag tilldelat num1 tidigare.
sum = false har jag också tilldelat tidigare, och det är därför den har värdet false. 

Detta enligt instruktion, därför blir detta output.

3. Reflektion av ett individuellt steg:

Steg för steg får vi detta i konsolen när add(-5, num1) körs, 
där den globala variabeln num1 har värdet 0:

Först skickas argumenten -5 och 0 in i funktionen, dessa tilldelas parametrarna
num1, respektive num2.

1. num1 == 0 > false

Här jämförs värdet -5 med 0. Eftersom de inte har samma värde blir resultatet false.

2. num2 === "0" > false

Här jämförs värdet 0 med stringen "0", eftersom vi använder === kontrolleras både
värde och datatyp, det ena är ett number och det andra är en string.

num2 === 0 > true 

Här är både värdet och datatypen samma, eftersom båda är number och värdet 0.

num1 == NaN > false

NaN betyder Not a Number och är speciellt eftersom det aldrig är lika med något värde,
inte ens sig själv.

Ternary-operator > truthy

Här kontrolleras om num1 är ett truthy eller falsy värde. Eftersom num1 har värdet
-5 räknas det som truthy. Även negativa tal räknas som truthy i JS.

Output > -5

Funktionen kontrollerar därefter om båda argumenten är giltiga nummer, eftersom
-5 och 0 båda är av rätt typ (number) uppfylls villkoren. Funktionen returnerar
därför summan av -5 + 0 vilket blir -5.

Vi ser tydligt i detta exempel skillnaden mellan equality operator == och strict equality operator ===, 
hur JS hanterar de olika värdetyperna, och hur truthy och falsy fungerar.

*/
