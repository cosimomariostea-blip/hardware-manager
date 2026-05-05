/**
 * @file main.js - Entry point dell'applicazione.
 */
"use strict";

const prompt = require('prompt-sync')();
const lib = require('./funzioni'); // Importa le funzioni

function main() {
    console.log("========================================");
    console.log("        GESTIONE HARDWARE (Node.js)      ");
    console.log("========================================");

    let inEsecuzione = true;

    while (inEsecuzione) {
        console.log("\n1. Registra | 2. Inventario | 3. Manutenzione | 4. Filtra | 5. Esporta | 0. Esci");
        const scelta = prompt('Scegli: ');

        switch (scelta) {
            case '1': lib.InserisciInfoDispositivo(); break;
            case '2': console.table(lib.ottieniArchivio()); break;
            case '3': lib.Manutenzione(); break;
            case '4': lib.filtraStato(); break;
            case '5': lib.esportaDati(); break;
            case '0':
                console.log("Arrivederci!");
                inEsecuzione = false;
                break;
            default:
                console.log("⚠️ Scelta non valida.");
        }
    }
}

main();