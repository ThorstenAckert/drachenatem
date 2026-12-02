/*
  Übung "Drachenatem - Die Prüfung!"
*/

var portionsAnzahl = prompt("Bitte geben Sie die gewünschte Anzahl der Portionen ein:", "4");
var zutatenMenge = 200;

if (portionsAnzahl === null || portionsAnzahl === "" || isNaN(portionsAnzahl) || portionsAnzahl <= 0) {
  alert("Sie haben eine falsche Portionsanzahl eingegeben.");
  //throw new Error("Ungültige Eingabe für die Portionsanzahl.");
} else {
  portionsAnzahl = parseInt(portionsAnzahl);
  var berechneteMenge = portionsAnzahl * zutatenMenge;
  console.log("Portionsanzahl: " + portionsAnzahl);
  console.log("Zutatenmenge: " + zutatenMenge + " gr");
  console.log("Berechnete Portionsmenge: " + berechneteMenge + " gr");
}

/*
const ingredients = [
  { name: "Huhn",         amount: 1,   unit: "Stk." },
  { name: "Currypulver",  amount: 10,  unit: "g" },
  { name: "Kokosmilch",   amount: 250, unit: "ml" },
  { name: "Ingwer",       amount: 2,   unit: "ml" },
  { name: "Zwiebel",      amount: 1,   unit: "Stk." },
  { name: "Reis",         amount: 200, unit: "g" },
  { name: "Zitronensaft", amount: 20,  unit: "ml" },
  { name: "Chili",        amount: 0.5, unit: "g" }
];
*/
