// Exercice 8
// Écrivez votre code ici

const salaireMensuel = 500;
const loyer = salaireMensuel * 0.3;
let nourriture = salaireMensuel * 0.2;
let transport = salaireMensuel * 0.1;
let autresDepenses = 50;
autresDepenses += 25;

let totalDepenses = loyer + nourriture + transport + autresDepenses;
let reste = salaireMensuel - totalDepenses;

function checkbudget(reste) {
    if (reste >= 100) {
        console.log(`Budget bien géré`);
    } else {
        console.log(`Attention, bugdet sérré`)
    }
}

checkbudget(reste);

let loisirs = salaireMensuel * 0.15;
totalDepenses = loisirs + loyer + nourriture + transport + autresDepenses;
reste = salaireMensuel - totalDepenses;

let salaireMensuel = salaireMensuel + (salaireMensuel * 0.10);
totalDepenses = loisirs + loyer + nourriture + transport + autresDepenses;
reste = salaireMensuel - totalDepenses;

pourcentageSalaire = salaireMensuel * 0.9;

if (totalDepenses > pourcentageSalaire) {
    console.log("Dépenses trop élevées, réduisez vos charges");
}

