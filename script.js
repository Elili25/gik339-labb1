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
console.log(num1 == 0);
console.log(num2 === '0');
console.log(num2 === 0);
console.log(num1 == NaN);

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

/* Reflekttion

1. En ternary operator är ett kortare sätt att skriva en if-sats. 
? värde om sant : värde om falskt

Den kan användas om man vill välja mellan ett av två värden beroende på ett villkor.

En if-sats är mer flexibel och kan hantera flera villkor och olika typer av logik.

2. == jämför bara värdena och omvandlar typerna innan jämförelsen, medan === jämför både värdena och typerna.
=== används när man vill säkerställa att både värdet och typen är exakt samma, medan == kan leda till oväntade resultat på grund av typomvandling.

3. !== nul och !== undefined används för att kontrollera att en variabel inte är null eller undefined.

typeof === 'number' används för att kontrollera att en variabel är av typen number.

om villkoren inte uppfylls, returneras ett meddelande som säger att båda värdena ska vara siffror.
*/

/* Uppgift 5 */

const num1 = 0;
let arg1;
let sum = false;

console.log(add(sum, 1)); //undefined
console.log(add("0", 3)); //undefined
console.log(add(3, "num1")); //undefined
console.log(add(-5, num1)); //-5
console.log(add(arg1, 7)); //undefined
console.log(add()); //undefined
console.log(add(1, 1)); //2
console.log(add(8, NaN)); //NaN
console.log(num1); //0

/* Reflektion

1. En parameter är namnet som står i funktionens parenteser när den skapas, t.ex. num1 och num2 i add.

Den fungerar som placeholder för ett värde som skickas in när funktionen anropas.

En variabel är en namngiven plats i minnet där man sparar ett värde, t.ex. const num1 = 0 eller let sum = false.

Argumentet är det faktiska värdet som skickas in i funktionen när den anropas, t.ex. add(5, 10) där 5 och 10 är argumenten.

2. Sista raden skriver ut 0. Variabeln num1 utanför funktionen och parametern num1 i funktionen har samma namn men är olika variabler. 

Parametern finns bara inne i funktionen, så när add körs används parameterns värde och variabeln num1 utanför påverkas aldrig.

3. 

add(-5, num1)

Variabeln num1 har värdet 0 så anropet blir att lägga ihop -5 och 0.
Parametern num1 får värdet -5 och num2 får värdet 0.
num1 == 0 -> -5 == 0 -> false
num2 === '0' -> 0 === '0' -> false, pga olika typer
num2 === 0 -> 0 === 0 -> true
num1 == nan -> false eftersom NaN är inte lika med något, inte ens sig själv.
Ternary: -5 är truthy så "truthy" skrivs ut
if-satsen: ingen parameter är null eller undefined och båda är av typen number, så den släpps igenom. 
Funktionen returnerar -5 + 0 = -5.


övriga: 
console.log(add(sum, 1)); //undefined : Variabeln sum har värdet false, så anropet blir add(false, 1). false är en boolean och inte number, så if-satsen släpps inte igenom och funktionen returnerar undefined.
console.log(add("0", 3)); //undefined : "0" är en string och inte number, så if-satsen släpps inte igenom och funktionen returnerar undefined.
console.log(add(3, "num1")); //undefined : "num1" står inom citattecken och är därför en sträng, inte variabeln num1. Villkoret blir falskt och funktionen returnerar undefined.
console.log(add(arg1, 7)); //undefined : Variabeln arg1 har inget värde och är undefined, så anropet blir add(undefined, 7). Villkoret blir falskt och funktionen returnerar undefined.
console.log(add()); //undefined : Inga argument skickas in, så båda parametrarna blir undefined. Villkoret blir falskt och funktionen returnerar undefined.
console.log(add(1, 1)); //2 : Båda argumenten är tal, så if-satsen släpps igenom och funktionen returnerar 1 + 1 = 2.
console.log(add(8, NaN)); //NaN : typeof NaN är "number", så if-satsen släpps igenom. 8 + NaN blir NaN.

*/
