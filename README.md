# CardioWard Writer v3.0

Web app/PWA statica per generare documentazione cardiologica anonima copiabile in cartella clinica ospedaliera.

## Funzioni principali

- Dashboard modulare: Scrivi lettera, Urgenza, CardioCalc, Terapie, Checklist, Output.
- Percorsi in urgenza separati con tasto rosso: ACS/infarto, acute heart failure/shock, embolia polmonare, arresto/post-ROSC, storm aritmico, bradiaritmie.
- Ambiti ordinari: visita cardiologica, consulenza, ingresso reparto/UTIC, dimissione sintetica, procedure elettive, valvulopatie, miocardite/pericardite, endocardite, prevenzione.
- Laboratorio esteso: inserimento solo numerico e unità automatiche.
- Score: calcoli automatici semplici e campi manuali per score già calcolati.
- Terapie precompilate editabili per principali classi cardiologiche.
- Output copiabile: tutto, solo laboratorio, solo terapia, solo piano, solo urgenza, solo calcoli.

## Installazione GitHub Pages

1. Decomprimere lo ZIP.
2. Caricare nella root del repository: `index.html`, `styles.css`, `app.js`, `manifest.webmanifest`, `icon.svg`, `service-worker.js`, `README.md`.
3. Settings → Pages → Deploy from a branch → main → /root.
4. Aprire il link HTTPS e aggiungerlo alla schermata Home.

## Privacy

Non inserire dati identificativi del paziente. La app non invia dati a server e non richiede backend.

## Limiti

Strumento di supporto personale/didattico. Non sostituisce giudizio clinico, protocolli locali, schede tecniche dei farmaci o responsabilità prescrittiva.
