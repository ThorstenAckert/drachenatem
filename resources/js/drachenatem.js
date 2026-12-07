/*
  Übung "Drachenatem – Zutaten sortieren und vorbereiten"
*/

console.log("### Ergebnis aktuelle Aufgabe - Drachenatem - Zutaten sortieren und vorbereiten ###");
var zutaten = [ "Huhn", "Currypulver", "Kokosmilch", "Ingwer", "Zwiebel", "Reis", "Zitronensaft", "Chili" ];
var mengen = [ 1, 10, 250, 2, 1, 200, 20, 0.5 ];
var einheiten = [ "Stk.", "g", "ml", "ml", "Stk.", "g", "ml", "g" ];
console.log("Zutat 1: " + zutaten[0]);
console.log("Menge 1: " + mengen[0]);
console.log("Einheit 1: " + einheiten[0]);



// Erweiterung
/*
console.log("### ZUSATZ zur Aufgabe - Berechnung der Mengen für die gewünschte Portionsanzahl ###");
var portionsAnzahl = prompt("Bitte geben Sie die gewünschte Anzahl der Portionen ein:", "4");
var zutatenMenge = 200;
if (portionsAnzahl === null || portionsAnzahl === "" || isNaN(portionsAnzahl) || portionsAnzahl <= 0) {
  alert("Sie haben eine falsche Portionsanzahl eingegeben.");
  //throw new Error("Ungültige Eingabe für die Portionsanzahl.");
} else {
  //portionsAnzahl = parseInt(portionsAnzahl);
  //var berechneteMenge = portionsAnzahl * zutatenMenge;
  //console.log("Portionsanzahl: " + portionsAnzahl);
  //console.log("Zutatenmenge: " + zutatenMenge + " gr");
  //console.log("Berechnete Portionsmenge: " + berechneteMenge + " gr");
  console.log("Was du für " + portionsAnzahl + " Portion(en) brauchst:");
  for (var i = 0; i < zutaten.length; i++) {
    var berechneteMenge = mengen[i] * portionsAnzahl;
    console.log("- " + zutaten[i] + " -> " + berechneteMenge + " " + einheiten[i]);
  }
}
*/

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
