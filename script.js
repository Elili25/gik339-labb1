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
} else if (cat){
    pettreat = "catnip";
}

console.log("Hello, my name is " + name + ". I am " + age + " years old. I have a " + pet + " and I give it a " + pettreat + ".");
/* Här skriver console ut informationen om att vi har en hund som vi ger ett ben, den går efter vad jag definerat */

dog = false;
cat = true;

pet = "cat";

console.log("Hello, my name is " + name + ". I am " + age + " years old. I have a " + pet + " and I give it a " + pettreat + ".");
/* Skriver vi console .log här kommer vi att ge katten ett ben då vi har definerat cat som true men inte kört if igen för pettreat */


if (dog) {
    pettreat = "bone";
} else if (cat){
    pettreat = "catnip";
}

console.log("Hello, my name is " + name + ". I am " + age + " years old. I have a " + pet + " and I give it a " + pettreat + ".");
/* Här skriver console ut informationen om att vi har en katt som vi ger kattmynta då vi kört if igen */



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
console.log(num2 === '0'); // false, eftersom num2 är en number och '0' är en string
console.log(num2 === 0); // true, eftersom num2 är en number och 0 är en number
console.log(num1 == NaN); // false, eftersom num1 är 0 och NaN är inte lika med något värde, inte ens sig själv

console.log(num1 ? "truthy" : "falsy");

if (
(num1 !== null && num2 !== undefined) && 
(num2 !== null && num1 !== undefined) &&
(typeof num1 === 'number' && typeof num2 === 'number') 
)
{
    return num1 + num2;
}
else 
{
console.log("Båda värdena ska vara siffror")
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

console.log(add(sum, 1)); // false + 1 = undefined
console.log(add("0", 3)); //string + 3 = undefined samma som med "num1" nedan, men här är det en string som skickas in istället för en variabel
console.log(add(3, "num1")); //3 + num1 skriver som string med hartassar = undefined, Inuti funktionen blir det dock ett felmeddelande först pga båda är inte siffror
console.log(add(-5, num1)); //-5
console.log(add(arg1, 7)); //arg1 + 7 = undefined
console.log(add()); //inget argument = undefined
console.log(add(1, 1)); // 1+1 = 2
console.log(num1, sum); //0, false

/* Reflektion

1. 

Parameter: En parameter är namnet på placeholdern i en funktionsdeklaration. 
Variabel: En variabel lagrar ett värde som kan användas och ändras inne i koden och brukar oftast deklareras med let eller const.
Argument: Ett argument är det verkliga värdet som skickas in via ett anrop till en funktion.

Om en parameter är typ x,y så är ett argument 5,10 och en variabel kan vara x = 5, y = 10.

2. I sista raden i koden skrivs värdena för variablerna num1 och sum ut, vilket blir 0 och false.

num1 har värdet 0 då det är default värdet, alltså variabeln jag tilldelat num1 tidigare.
sum = false har jag också tilldelat tidigare, och det är därför den har värdet false. 

Detta enligt instruktion, därför blir detta output.

3. 

Här är vad som händer steg för steg i exemplet -5 + 0 (vi tilldelade num1 värdet 0 tidigare):

function add(argument) anropas och returnerar ,låt säga, x + y,

i dethär fallet, (-5 + 0) 

Den kontrolleras först med num1 !== null && num2 !== undefined, vilket är sant, och 0 är inte undefined så allt blir sant.
Och likadant åt andra hållet, num2 !== null && num1 !== undefined, vilket också är sant.

sedan kollar den typeof num1 === 'number' && typeof num2 === 'number', vilket också är sant då båda är av typen number.

Då alla kontroller stämmer går if-satsen igenom och därför returneras -5.

*/
