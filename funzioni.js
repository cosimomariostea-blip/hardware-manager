/**
 * @fileoverview Modulo per la gestione della logica dell'inventario hardware.
 * @module gestione-hardware
 */
"use strict";

const prompt = require('prompt-sync')();
const fs = require('fs');

/**
 * @typedef {Object} Manutenzione
 * @property {string} data - Data dell'intervento (gg/mm/aaaa).
 * @property {string} nota - Descrizione dell'intervento.
 */

/**
 * @typedef {Object} Dispositivo
 * @property {string} nome - Nome del dispositivo.
 * @property {string} tipologia - Categoria.
 * @property {number} nSerie - Numero di serie univoco.
 * @property {string} stato - Stato operativo.
 * @property {Manutenzione[]} manutenzioni - Storico interventi.
 */

/**
 * Archivio globale dei dispositivi.
 * @type {Dispositivo[]}
 */
const archivio = [];

/**
 * Acquisisce dati e aggiunge dispositivi all'archivio.
 */
function InserisciInfoDispositivo() {
    let nDispositivi = Number(prompt('Quanti dispositivi vuoi inserire? '));
    for (let i = 0; i < nDispositivi; i++) {
        console.log(`\n--- Dispositivo ${i + 1} ---`);
        let nome = prompt('Nome: ');
        let tipologia = prompt('Tipologia: ');
        let nSerie = Number(prompt('Numero di Serie (solo cifre): '));
        let stato = prompt('Stato (attivo/guasto/manutenzione): ');

        const dispositivo = { nome, tipologia, nSerie, stato, manutenzioni: [] };
        archivio.push(dispositivo);
    }
}

/**
 * Registra un nuovo intervento di manutenzione cercando il dispositivo tramite S/N.
 * Se trovato, aggiorna lo stato del dispositivo in 'in manutenzione'.
 * 
 * @function Manutenzione
 * @returns {void}
 */
function Manutenzione() {
    const sn = Number(prompt('Inserisci il numero di serie (S/N) per la manutenzione: '));
    const disp = archivio.find(device => device.nSerie === sn);

    if (disp) {
        const nota = prompt('Descrizione dell\'intervento tecnico: ');
        const data = new Date().toLocaleDateString('it-IT');

        disp.manutenzioni.push({ data, nota });
        disp.stato = 'in manutenzione';
        
        console.log(`✅ Nota aggiunta a ${disp.nome}. Stato aggiornato.`);
    } else {
        console.log("❌ Errore: Nessun dispositivo trovato con questo numero di serie.");
    }
}

/**
 * Filtra l'archivio in base allo stato operativo e stampa i risultati in tabella.
 * 
 * @function filtraStato
 * @param {string} [statoPredefinito] - Opzionale, stato da filtrare direttamente.
 * @returns {void}
 */
function filtraStato(statoPredefinito) {
    const statoCercato = statoPredefinito || prompt('Inserisci lo stato da filtrare (attivo/guasto/in manutenzione): ');
    const filtrati = archivio.filter(d => d.stato === statoCercato.toLowerCase());

    if (filtrati.length > 0) {
        console.table(filtrati);
    } else {
        console.log(`ℹ️ Nessun dispositivo trovato con stato: ${statoCercato}`);
    }
}

function esportaDati() {
    try {
        const dataJSON = JSON.stringify(archivio, null, 2);
        fs.writeFileSync('inventario_hardware.json', dataJSON);
        console.log("💾 Esportazione completata: 'inventario_hardware.json' è pronto.");
    } catch (err) {
        console.error("❌ Errore durante l'esportazione:", err.message);
    }
}

/**
 * Recupera l'intera lista dei dispositivi.
 * @returns {Dispositivo[]} L'array contenente tutti i dispositivi in memoria.
 */
function ottieniArchivio() {
    return archivio;
}

module.exports = {
    InserisciInfoDispositivo,
    Manutenzione,
    filtraStato,
    esportaDati,
    ottieniArchivio
};