'use strict';

const $ = (id) => document.getElementById(id);
const qsa = (sel) => Array.from(document.querySelectorAll(sel));
const n = (id) => { const v = parseFloat($(id)?.value ?? ''); return Number.isFinite(v) ? v : null; };
const s = (id) => ($(id)?.value || '').trim();
const has = (id) => s(id).length > 0;
const round = (x, d=1) => Number.isFinite(x) ? (Math.round(x * 10**d) / 10**d).toFixed(d).replace(/\.0$/,'') : '';
const dots = () => s('emptyMode') === 'omit' ? '' : '...';
const f = (id, suffix='') => has(id) ? `${s(id)}${suffix}` : dots();
const sentence = (txt) => txt ? txt.replace(/\s+/g,' ').trim() : '';

const DRUGS = {
  'Ipolipemizzanti': [
    'ROSUVASTATINA 5 mg 1 cp ore 20','ROSUVASTATINA 10 mg 1 cp ore 20','ROSUVASTATINA 20 mg 1 cp ore 20','ROSUVASTATINA 40 mg 1 cp ore 20','ATORVASTATINA 20 mg 1 cp ore 20','ATORVASTATINA 40 mg 1 cp ore 20','ATORVASTATINA 80 mg 1 cp ore 20','EZETIMIBE 10 mg 1 cp ore 20','ROSUVASTATINA/EZETIMIBE 10/10 mg 1 cp ore 20','ROSUVASTATINA/EZETIMIBE 20/10 mg 1 cp ore 20','ROSUVASTATINA/EZETIMIBE 40/10 mg 1 cp ore 20','ATORVASTATINA/EZETIMIBE 40/10 mg 1 cp ore 20','ACIDO BEMPEDOICO 180 mg 1 cp ore 8','ACIDO BEMPEDOICO/EZETIMIBE 180/10 mg 1 cp ore 8','EVOLOCUMAB 140 mg s.c. ogni 2 settimane','EVOLOCUMAB 420 mg s.c. 1 volta/mese','ALIROCUMAB 75 mg s.c. ogni 2 settimane','ALIROCUMAB 150 mg s.c. ogni 2 settimane','INCLISIRAN 284 mg s.c. al mese 0, 3 e poi ogni 6 mesi','FENOFIBRATO 145 mg 1 cp ore 20','ICOSAPENT ETILE 2 g ore 8 e 20'
  ],
  'Antiaggreganti': [
    'ACIDO ACETILSALICILICO 100 mg 1 cp ore 8','CLOPIDOGREL 75 mg 1 cp ore 8','TICAGRELOR 90 mg 1 cp ore 8 e 20','TICAGRELOR 60 mg 1 cp ore 8 e 20','PRASUGREL 10 mg 1 cp ore 8','PRASUGREL 5 mg 1 cp ore 8 se indicato','ASA carico 150–300 mg per os secondo protocollo','CLOPIDOGREL carico 300–600 mg secondo protocollo','TICAGRELOR carico 180 mg secondo protocollo','PRASUGREL carico 60 mg secondo protocollo','CANGRELOR EV secondo protocollo emodinamica','TIROFIBAN/GP IIb-IIIa EV secondo protocollo emodinamica'
  ],
  'Anticoagulanti / DOAC / eparine': [
    'APIXABAN 5 mg 1 cp ore 8 e 20','APIXABAN 2,5 mg 1 cp ore 8 e 20 se criteri di riduzione','RIVAROXABAN 20 mg 1 cp ore 20 con cibo','RIVAROXABAN 15 mg 1 cp ore 20 con cibo se indicato','EDOXABAN 60 mg 1 cp ore 8','EDOXABAN 30 mg 1 cp ore 8 se criteri di riduzione','DABIGATRAN 150 mg 1 cp ore 8 e 20','DABIGATRAN 110 mg 1 cp ore 8 e 20 se indicato','WARFARIN secondo INR target','ENOXAPARINA 100 UI/kg s.c. ogni 12 h secondo peso/eGFR','FONDAPARINUX 2,5 mg s.c. ore 20','EPARINA SODICA EV secondo aPTT/ACT e protocollo','RIVAROXABAN 2,5 mg 1 cp ore 8 e 20 + ASA in selezionati'
  ],
  'Scompenso / GDMT': [
    'SACUBITRIL/VALSARTAN 24/26 mg 1 cp ore 8 e 20','SACUBITRIL/VALSARTAN 49/51 mg 1 cp ore 8 e 20','SACUBITRIL/VALSARTAN 97/103 mg 1 cp ore 8 e 20','RAMIPRIL 2,5 mg 1 cp ore 8','RAMIPRIL 5 mg 1 cp ore 8','PERINDOPRIL 5 mg 1 cp ore 8','VALSARTAN 80 mg 1 cp ore 8 e 20','CANDESARTAN 8 mg 1 cp ore 8','BISOPROLOLO 1,25 mg 1 cp ore 8','BISOPROLOLO 2,5 mg 1 cp ore 8','BISOPROLOLO 5 mg 1 cp ore 8','CARVEDILOLO 6,25 mg 1 cp ore 8 e 20','CARVEDILOLO 12,5 mg 1 cp ore 8 e 20','METOPROLOLO SUCCINATO 25 mg 1 cp ore 8','NEBIVOLOLO 5 mg 1 cp ore 8','SPIRONOLATTONE 25 mg 1 cp ore 8','EPLERENONE 25 mg 1 cp ore 8','DAPAGLIFLOZIN 10 mg 1 cp ore 8','EMPAGLIFLOZIN 10 mg 1 cp ore 8','IVABRADINA 5 mg 1 cp ore 8 e 20 se indicata','VERICIGUAT secondo titolazione se indicato','FERRO CARBOSSIMALTOSIO EV secondo peso/Hb/TSAT e protocollo'
  ],
  'Antiipertensivi': [
    'AMLODIPINA 5 mg 1 cp ore 8','AMLODIPINA 10 mg 1 cp ore 8','LERCANIDIPINA 10 mg 1 cp ore 8','LERCANIDIPINA 20 mg 1 cp ore 8','NIFEDIPINA GITS 30 mg 1 cp ore 8','RAMIPRIL 5 mg 1 cp ore 8','PERINDOPRIL 5 mg 1 cp ore 8','OLMESARTAN 20 mg 1 cp ore 8','OLMESARTAN 40 mg 1 cp ore 8','VALSARTAN 160 mg 1 cp ore 8','CANDESARTAN 16 mg 1 cp ore 8','IRBESARTAN 300 mg 1 cp ore 8','INDAPAMIDE 1,5 mg 1 cp ore 8','CLORTALIDONE 12,5 mg 1 cp ore 8','IDROCLOROTIAZIDE 12,5 mg 1 cp ore 8','SPIRONOLATTONE 25 mg 1 cp ore 8 in ipertensione resistente se indicato','DOXAZOSINA 4 mg 1 cp ore 20','URAPIDIL EV secondo protocollo'
  ],
  'Antiaritmici / frequenza': [
    'AMIODARONE 200 mg 1 cp ore 8','AMIODARONE schema carico/mantenimento secondo indicazione','AMIODARONE EV secondo protocollo','FLECAINIDE 100 mg 1 cp ore 8 e 20 se indicata','PROPAFENONE 150 mg 1 cp ore 8, 14 e 20 se indicato','SOTALOLO 80 mg 1 cp ore 8 e 20 se indicato','DIGOSSINA 0,125 mg 1 cp ore 8 secondo livelli/eGFR','BISOPROLOLO 2,5 mg 1 cp ore 8','METOPROLOLO TARTRATO 50 mg 1 cp ore 8 e 20','DILTIAZEM 60 mg 1 cp ore 8, 14 e 20','VERAPAMIL 80 mg 1 cp ore 8, 14 e 20','MAGNESIO SOLFATO EV secondo protocollo'
  ],
  'Diuretici / congestione': [
    'FUROSEMIDE 25 mg 1 cp ore 8','FUROSEMIDE 25 mg 1 cp ore 8 e 14','FUROSEMIDE 50 mg 1 cp ore 8','TORASEMIDE 10 mg 1 cp ore 8','TORASEMIDE 20 mg 1 cp ore 8','FUROSEMIDE EV bolo secondo congestione e terapia domiciliare','FUROSEMIDE EV infusione secondo protocollo','METOLAZONE 2,5–5 mg secondo protocollo se resistenza diuretica','ACETAZOLAMIDE 250–500 mg EV/per os secondo protocollo','SPIRONOLATTONE 25 mg 1 cp ore 8'
  ],
  'Antianginosi': [
    'BISOPROLOLO 2,5 mg 1 cp ore 8','METOPROLOLO SUCCINATO 50 mg 1 cp ore 8','AMLODIPINA 5 mg 1 cp ore 8','DILTIAZEM 60 mg 1 cp ore 8, 14 e 20','ISOSORBIDE MONONITRATO 20 mg 1 cp ore 8 e 16','NITROGLICERINA spray/sublinguale al bisogno secondo indicazione','NITROGLICERINA EV secondo PA e protocollo','RANOLAZINA 375 mg 1 cp ore 8 e 20','RANOLAZINA 500 mg 1 cp ore 8 e 20','IVABRADINA 5 mg 1 cp ore 8 e 20 se indicata','TRIMETAZIDINA 35 mg 1 cp ore 8 e 20 se indicata'
  ],
  'Antidiabetici cardio-metabolici': [
    'METFORMINA 500 mg 1 cp ore 8 e 20','METFORMINA 1000 mg 1 cp ore 8 e 20','DAPAGLIFLOZIN 10 mg 1 cp ore 8','EMPAGLIFLOZIN 10 mg 1 cp ore 8','SEMAGLUTIDE s.c. secondo titolazione diabetologica/obesità','DULAGLUTIDE s.c. 1 volta/settimana secondo indicazione','TIRZEPATIDE s.c. secondo titolazione specialistica','SITAGLIPTIN 100 mg 1 cp ore 8 secondo eGFR','INSULINA secondo schema diabetologico'
  ],
  'Urgenza UTIC / EV': [
    'NORADRENALINA EV titolata a MAP/perfusione secondo protocollo','DOBUTAMINA EV 2–20 mcg/kg/min secondo risposta','ADRENALINA EV secondo ACLS/shock refrattario','NITROGLICERINA EV secondo PA e protocollo','FUROSEMIDE EV bolo/infusione secondo congestione','AMIODARONE EV secondo protocollo','MAGNESIO SOLFATO 2 g EV in torsione/ipomagnesemia secondo protocollo','KCl EV secondo kaliemia e protocollo','ATROPINA EV se bradicardia sintomatica secondo ACLS','ADENOSINA EV secondo protocollo se TPSV regolare QRS stretto','MIDAZOLAM/PROPOFOL per CVE secondo anestesia/protocollo locale'
  ],
  'Gastroprotezione / altro': [
    'PANTOPRAZOLO 20 mg 1 cp ore 8','PANTOPRAZOLO 40 mg 1 cp ore 8','OMEPRAZOLO 20 mg 1 cp ore 8','ACIDO FOLICO 5 mg 1 cp ore 8 se indicato','LEVOTIROXINA secondo TSH e terapia in atto']
};

const CHECKS = {
  coro: 'Checklist coronarografia elettiva: indicazione clinica documentata; ECG recente; emocromo, creatinina/eGFR, elettroliti e coagulazione disponibili; valutazione allergia a mezzo di contrasto; gestione anticoagulanti/antiaggreganti secondo protocollo; verifica terapia metformina/SGLT2i se pertinente; consenso informato; digiuno; accesso radiale/femorale da definire; piano post-procedura e idratazione se indicata.',
  cve: 'Checklist CVE elettiva: durata FA/flutter definita; anticoagulazione efficace ≥3 settimane oppure TEE se indicato; conferma aderenza OAC; K⁺/Mg²⁺/creatinina disponibili; ECG pre-procedura; digiuno; consenso informato; sedazione/anestesia secondo protocollo; piano post-CVE con prosecuzione OAC e follow-up aritmologico.',
  afablation: 'Checklist ablazione FA: indicazione e strategia condivise; anticoagulazione periprocedurale pianificata; emocromo, creatinina/eGFR, coagulazione ed elettroliti disponibili; TEE/imaging se indicato; consenso; digiuno; gestione farmaci antiaritmici; piano post-procedura, PPI se previsto e follow-up EP.',
  device: 'Checklist device: indicazione a PM/ICD/CRT documentata; ECG/telemetria; eco con LVEF; terapia anticoagulante/antiaggregante valutata; emocromo/coagulazione/eGFR; profilassi antibiotica secondo protocollo; consenso; lato impianto; RX torace post-procedura se previsto; controllo device e ferita.',
  acsdischarge: 'Checklist dimissione post-SCA/PCI: diagnosi e coronarografia/PCI documentate; DAPT/OAC coerenti con rischio ischemico-emorragico; statina alta intensità ± ezetimibe/PCSK9 se LDL fuori target; beta-bloccante/ACEi-ARB-ARNI/MRA/SGLT2i se indicati; eco pre-dimissione; controllo LDL 4–6 settimane; controllo emocromo/creatinina se antitrombotici; riabilitazione cardiologica; educazione sintomi/allarme; follow-up cardiologico.',
  hfdischarge: 'Checklist dimissione post-scompenso: peso e compenso clinico alla dimissione; terapia diuretica e piano di autogestione; GDMT ottimizzata o programma di titolazione; controllo K⁺/creatinina a 7–14 giorni se modifiche; valutazione ferro/ferritina/TSAT; rivalutazione LVEF e indicazione ICD/CRT nei tempi appropriati; follow-up scompenso precoce; educazione su peso, sale, aderenza e red flags.',
  tee: 'Checklist TEE: indicazione documentata; digiuno; consenso informato; valutazione rischio disfagia/esofageo; anticoagulazione e coagulazione valutate se pertinente; accesso venoso; sedazione secondo protocollo; monitoraggio; referto e piano post-esame.'
};
const BLOCKS = {
  stable: 'Durante l’osservazione clinica il/la paziente si è mantenuto/a emodinamicamente stabile, in assenza di recidiva anginosa, dispnea a riposo, aritmie sostenute o complicanze maggiori.',
  postpci: 'Decorso post-procedurale regolare, in assenza di complicanze vascolari clinicamente evidenti in sede di accesso, con stabilità emodinamica e assenza di recidiva anginosa.',
  hfbetter: 'Progressivo miglioramento del compenso emodinamico e respiratorio dopo terapia diuretica/vasoattiva, con riduzione della congestione clinica e stabilizzazione dei parametri vitali.',
  planacs: 'Si programma monitoraggio telemetrico, controllo seriato ECG/biomarcatori, ottimizzazione terapia antitrombotica e anti-ischemica secondo rischio ischemico-emorragico, completamento iter invasivo secondo indicazione clinica e rivalutazione ecocardiografica.',
  planhf: 'Si programma monitoraggio clinico-laboratoristico, bilancio idrico e diuresi, ottimizzazione terapia diuretica e cardiovascolare, supporto respiratorio se indicato, ricerca e correzione dei trigger di scompenso e rivalutazione ecocardiografica.',
  followup: 'Si raccomanda prosecuzione della terapia indicata, controllo ematochimico secondo modifiche terapeutiche, rivalutazione cardiologica programmata e accesso urgente in caso di dolore toracico protratto, dispnea ingravescente, sincope o peggioramento clinico.'
};

function init(){
  qsa('.tabbtn[data-tab]').forEach(b=>b.addEventListener('click',()=>showTab(b.dataset.tab)));
  $('urgentTopBtn').addEventListener('click',()=>{showTab('urgent'); $('urgentPanel').scrollIntoView({behavior:'smooth'});});
  $('themeBtn').addEventListener('click',()=>{document.documentElement.dataset.theme = document.documentElement.dataset.theme==='dark'?'light':'dark'});
  $('resetBtn').addEventListener('click',()=>{if(confirm('Vuoi svuotare tutti i campi?')){qsa('input, textarea').forEach(x=>x.value=''); qsa('select').forEach(x=>x.selectedIndex=0); updateAll();}});
  $('scenario').addEventListener('change',()=>{showScenario(s('scenario')); updateAll();});
  qsa('.urgent-scenario').forEach(b=>b.addEventListener('click',()=>{ $('scenario').value=b.dataset.scenario; showScenario(b.dataset.scenario); updateAll(); document.querySelector('#mod_'+b.dataset.scenario)?.scrollIntoView({behavior:'smooth'}); }));
  qsa('input,select,textarea').forEach(el=>el.addEventListener('input', updateAll));
  $('generateBtn').addEventListener('click', updateAll); $('recalcBtn').addEventListener('click', updateAll); $('goOutput1').addEventListener('click',()=>{updateAll(); showTab('output')}); $('goOutputUrg').addEventListener('click',()=>{updateAll(); showTab('output')});
  qsa('[data-copy]').forEach(b=>b.addEventListener('click',()=>copyText($(b.dataset.copy).innerText)));
  $('printBtn').addEventListener('click',()=>window.print());
  $('downloadTxtBtn').addEventListener('click',downloadTxt);
  $('copyTherapyBtn').addEventListener('click',()=>copyText(buildTherapy()));
  $('copyCheckBtn').addEventListener('click',()=>copyText($('checkOutput').value)); $('copyBlockBtn').addEventListener('click',()=>copyText($('blockOutput').value));
  $('addDrugBtn').addEventListener('click',addDrug);
  $('drugClass').addEventListener('change',populateDrugPreset);
  $('checkType').addEventListener('change',()=>{$('checkOutput').value=CHECKS[s('checkType')]});
  $('blockType').addEventListener('change',()=>{$('blockOutput').value=BLOCKS[s('blockType')]});
  populateDrugClasses(); $('checkOutput').value=CHECKS.coro; $('blockOutput').value=BLOCKS.stable; showScenario(s('scenario')); updateAll();
  if('serviceWorker' in navigator){navigator.serviceWorker.register('service-worker.js').catch(()=>{});}
}
function showTab(tab){qsa('.section').forEach(x=>x.classList.toggle('active',x.id===tab)); qsa('.tabbtn[data-tab]').forEach(x=>x.classList.toggle('active',x.dataset.tab===tab));}
function showScenario(sc){qsa('.module-card').forEach(x=>x.classList.remove('show')); const el=$('mod_'+sc); if(el) el.classList.add('show');}
function populateDrugClasses(){const c=$('drugClass'); c.innerHTML=Object.keys(DRUGS).map(k=>`<option>${k}</option>`).join(''); populateDrugPreset();}
function populateDrugPreset(){const cls=s('drugClass'); $('drugPreset').innerHTML=(DRUGS[cls]||[]).map(d=>`<option>${d}</option>`).join('');}
function addDrug(){const d=s('drugPreset'); if(!d) return; const t=$('therapyText'); t.value = (t.value.trim()?t.value.trim()+"\n":"") + d; updateAll();}
async function copyText(txt){try{await navigator.clipboard.writeText(txt||''); flash('Copiato negli appunti.')}catch(e){alert('Copia non riuscita: seleziona manualmente il testo.')}}
function flash(msg){const old=document.title; document.title='✓ '+msg; setTimeout(()=>document.title=old,900)}
function downloadTxt(){const blob=new Blob([$('mainOutput').innerText],{type:'text/plain;charset=utf-8'}); const a=document.createElement('a'); a.href=URL.createObjectURL(blob); a.download='cardioward_output_anonimo.txt'; a.click(); URL.revokeObjectURL(a.href);}

function calculations(){
  const age=n('age'), weight=n('weight'), height=n('height'), creat=n('creat'), sex=s('sex');
  const bmi = weight && height ? weight/((height/100)**2) : null;
  const crcl = age && weight && creat && sex ? (((140-age)*weight)/(72*creat))*(sex==='F'?0.85:1) : null;
  const tc=n('tc'), hdl=n('hdl'), tg=n('tg'), ldlIn=n('ldl');
  const nonhdl = tc && hdl ? tc-hdl : null;
  const ldlCalc = tc && hdl && tg!=null && tg<400 ? tc-hdl-(tg/5) : null;
  const ldl = ldlIn ?? ldlCalc;
  const po2=n('po2'), fio2=n('fio2'); const pf = po2 && fio2 ? po2/(fio2/100) : null;
  const na=n('na'), cl=n('cl'), hco3=n('hco3'), albumin=n('albumin'); const ag = na!=null && cl!=null && hco3!=null ? na - cl - hco3 : null; const agCorr = ag!=null && albumin!=null ? ag + 2.5*(4-albumin) : null;
  const hba=n('hba1c'), hbau=s('hba1c_unit'); const hbaPct = hba!=null ? (hbau==='%' ? hba : 0.09148*hba+2.152) : null; const hbaMmol = hba!=null ? (hbau==='mmol/mol' ? hba : (hba-2.152)/0.09148) : null;
  const risk = inferRisk(); const target = targetLDL(risk); const gap = ldl && target ? ((ldl-target)/ldl)*100 : null;
  const chadsva = calcChads(false); const chadsvasc = calcChads(true); const hasbled = calcHasbled(); const spesi = calcSPESI();
  return {bmi,crcl,nonhdl,ldlCalc,ldl,pf,ag,agCorr,hbaPct,hbaMmol,risk,target,gap,chadsva,chadsvasc,hasbled,spesi};
}
function inferRisk(){
  if(s('cv_risk')) return s('cv_risk');
  const cad=s('hx_cad').toLowerCase(); const egfr=n('egfr'); const dm=s('rf_dm'); const ldl=n('ldl');
  if(cad && !cad.includes('no')) return 'molto alto';
  if(egfr!=null && egfr<30) return 'molto alto';
  if(dm && !dm.includes('No') && (egfr!=null && egfr<60 || s('hx_cad') && !s('hx_cad').includes('No'))) return 'molto alto';
  if(ldl!=null && ldl>=190) return 'alto';
  if(egfr!=null && egfr<60) return 'alto';
  if(dm && !dm.includes('No')) return 'alto';
  const sc= n('score2') ?? n('score2op') ?? n('score2dm'); if(sc!=null){if(sc>=20) return 'molto alto'; if(sc>=10) return 'alto'; if(sc>=2) return 'moderato'; return 'basso';}
  return '';
}
function targetLDL(risk){return risk==='molto alto'?55:risk==='alto'?70:risk==='moderato'?100:risk==='basso'?116:null;}
function calcChads(withSex){let p=0; const age=n('age'); if(age>=75)p+=2; else if(age>=65)p+=1; if(s('hx_hf')&&!s('hx_hf').includes('No'))p+=1; if(s('rf_htn')&&!s('rf_htn').includes('No'))p+=1; if(s('rf_dm')&&!s('rf_dm').includes('No'))p+=1; const cad=s('hx_cad').toLowerCase(); if(cad.includes('stroke')||cad.includes('tia'))p+=2; if(cad && !cad.includes('no'))p+=1; if(withSex && s('sex')==='F')p+=1; return p;}
function calcHasbled(){let p=0; const sbp=n('sbp'), age=n('age'), egfr=n('egfr'), inr=n('inr'); if(sbp && sbp>160)p++; if(egfr && egfr<60)p++; if(age && age>65)p++; if(inr && inr>3)p++; if(s('hx_cad').toLowerCase().includes('stroke'))p++; return p;}
function calcSPESI(){let p=0; const age=n('age'), hr=n('hr'), sbp=n('sbp'), spo2=n('spo2'); if(age && age>80)p++; if(hr && hr>=110)p++; if(sbp && sbp<100)p++; if(spo2 && spo2<90)p++; if(s('hx_hf') && !s('hx_hf').includes('No'))p++; if(s('hx_other').toLowerCase().includes('oncolog')||s('hx_other').toLowerCase().includes('tumor'))p++; return p;}

function updateMetrics(){
  const c=calculations();
  const metrics=[
    ['BMI', c.bmi?`${round(c.bmi)} kg/m²`:'...', bmiInterp(c.bmi)], ['CrCl CG', c.crcl?`${round(c.crcl)} mL/min`:'...', 'Cockcroft-Gault per dosing DOAC/farmaci'], ['LDL-C', c.ldl?`${round(c.ldl)} mg/dL`:'...', c.ldlCalc&&!n('ldl')?'calcolato Friedewald':'valore inserito/calcolato'], ['non-HDL', c.nonhdl?`${round(c.nonhdl)} mg/dL`:'...', 'colesterolo totale - HDL'], ['Rischio CV', c.risk||'...', 'classe lipidologica orientativa'], ['Target LDL', c.target?`<${c.target} mg/dL`:'...', c.gap>0?`gap ~${round(c.gap)}%`:''], ['P/F', c.pf?`${round(c.pf)}`:'...', pfInterp(c.pf)], ['Anion gap', c.ag!=null?`${round(c.ag)} mmol/L`:'...', c.agCorr!=null?`corretto albumina ${round(c.agCorr)} mmol/L`:'' ], ['HbA1c', c.hbaPct?`${round(c.hbaPct,1)}% / ${round(c.hbaMmol,0)} mmol/mol`:'...', 'conversione NGSP/IFCC'], ['CHA₂DS₂-VA', `${c.chadsva}`, 'automatico orientativo'], ['CHA₂DS₂-VASc', `${c.chadsvasc}`, 'automatico orientativo'], ['HAS-BLED', `${c.hasbled}`, 'automatico orientativo'], ['sPESI', `${c.spesi}`, c.spesi>0?'non basso rischio':'0 se nessun criterio inserito'], ['GRACE', f('grace'), n('grace')>=140?'alto rischio (manuale)':'manuale'], ['SCAI shock', f('scai'), 'manuale/clinico']
  ];
  $('metrics').innerHTML=metrics.map(m=>`<div class="metric"><div class="name">${m[0]}</div><div class="value">${m[1]}</div><div class="interp">${m[2]||''}</div></div>`).join('');
}
function bmiInterp(x){if(!x)return ''; if(x<18.5)return 'sottopeso'; if(x<25)return 'normopeso'; if(x<30)return 'sovrappeso'; return 'obesità';}
function pfInterp(x){if(!x)return ''; if(x<100)return 'grave alterazione ossigenazione'; if(x<200)return 'alterazione moderata'; if(x<300)return 'alterazione lieve'; return 'nei limiti/compatibile con FiO₂';}
function updateAlerts(){
  const arr=[]; const k=n('k'), qtc=n('ecg_qtc'), hb=n('hb'), egfr=n('egfr'), lact=n('lactate'), ldl=calculations().ldl, target=calculations().target, pf=calculations().pf, grace=n('grace');
  if(k!=null && k<3.5) arr.push(['warn','K⁺ basso: rischio aritmico, valutare correzione secondo contesto.']);
  if(k!=null && k>=5.5) arr.push(['danger','K⁺ elevato: valutare urgenza, ECG e protocollo iperkaliemia.']);
  if(qtc!=null && qtc>=500) arr.push(['danger','QTc ≥500 ms: rischio torsione, rivedere farmaci QT-prolunganti e K/Mg.']);
  if(hb!=null && hb<10) arr.push(['warn','Hb ridotta: considerare impatto su ischemia, sanguinamento e antitrombotici.']);
  if(egfr!=null && egfr<30) arr.push(['danger','eGFR <30 mL/min/1.73 m²: attenzione a contrasto, DOAC e farmaci renali.']);
  if(ldl!=null && target!=null && ldl>=target) arr.push(['warn',`LDL-C non a target per rischio ${calculations().risk}: target <${target} mg/dL.`]);
  if(lact!=null && lact>=2) arr.push(['warn','Lattati elevati: rivalutare perfusione/shock/sepsi/ipossia.']);
  if(pf!=null && pf<300) arr.push(['warn',`P/F ridotto (${round(pf)}): monitorare ossigenazione e supporto respiratorio.`]);
  if(grace!=null && grace>=140) arr.push(['danger','GRACE ≥140 inserito: profilo NSTE-ACS ad alto rischio, valutare strategia invasiva precoce/urgente secondo quadro.']);
  if(s('hx_af')&&!s('hx_af').includes('No') && !/apixaban|rivaroxaban|edoxaban|dabigatran|warfarin|oac|anticoag/i.test(s('therapyText'))) arr.push(['warn','FA/flutter in anamnesi ma anticoagulante non riconosciuto nella terapia compilata.']);
  if(!arr.length) arr.push(['ok','Nessun alert automatico maggiore dai dati attualmente inseriti.']);
  $('alerts').innerHTML=arr.map(a=>`<div class="alert ${a[0]}">${a[1]}</div>`).join('');
}

function symptomText(){
  const neg=[], pres=[];
  const map=[['sym_angina','angor da sforzo o a riposo', 'angina_detail'],['sym_dyspnea','dispnea a riposo o da sforzo rilevante','dyspnea_detail'],['sym_palpit','cardiopalmo soggettivo','palpit_detail'],['sym_syncope','episodi sincopali o presincopali','syncope_detail'],['sym_congestion','ortopnea, dispnea parossistica notturna o edemi declivi','congestion_detail'],['sym_claud','claudicatio intermittens',''],['sym_neuro','sintomi neurologici focali recenti','']];
  for(const [id,label,det] of map){const v=s(id); if(v==='nega') neg.push(label); if(v==='present') pres.push(det&&has(det)?`${label} (${s(det)})`:label);}
  let parts=[]; if(neg.length) parts.push(`nega ${joinIt(neg)}`); if(pres.length) parts.push(`riferisce ${joinIt(pres)}`); if(!parts.length && s('emptyMode')!=='omit') return `Sul piano sintomatologico: ${dots()}.`; if(!parts.length)return '';
  return 'Sul piano sintomatologico, il/la paziente ' + parts.join('; ') + '.';
}
function riskText(){
  const items=[]; const add=(label,val)=>{if(val && val!=='No')items.push(label(val));};
  add(v=>`ipertensione arteriosa ${v.replace('Sì, ','')}`,s('rf_htn'));
  if(s('rf_dm') && s('rf_dm')!=='No') items.push(`diabete mellito ${s('rf_dm').replace('Tipo 2, ','tipo 2 in ').replace('Tipo 1','tipo 1')}`);
  if(s('rf_dyslip') && s('rf_dyslip')!=='No') items.push(`dislipidemia ${s('rf_dyslip').replace('Sì, ','')}`);
  if(s('rf_smoke')) items.push(s('rf_smoke'));
  if(s('rf_family')==='Sì') items.push('familiarità per cardiopatia ischemica precoce');
  if(s('rf_ckd')==='Sì') items.push('malattia renale cronica nota');
  if(!items.length) return s('emptyMode')==='omit'?'':`Fattori di rischio cardiovascolare: ${dots()}.`;
  return `Fattori di rischio cardiovascolare: ${joinIt(items)}.`;
}
function hxText(){const items=[]; ['hx_cad','hx_af','hx_hf'].forEach(id=>{const v=s(id); if(v && v!=='No')items.push(v)}); if(has('hx_valve'))items.push(s('hx_valve')); if(has('hx_device'))items.push(s('hx_device')); if(has('hx_other'))items.push(s('hx_other')); if(!items.length)return s('emptyMode')==='omit'?'':`Anamnesi cardiovascolare: ${dots()}.`; return `In anamnesi cardiovascolare si segnala: ${joinIt(items)}.`;}
function vitalsText(){const parts=[]; if(has('sbp')||has('dbp'))parts.push(`PA ${f('sbp')}/${f('dbp')} mmHg`); if(has('hr'))parts.push(`FC ${f('hr')} bpm`); if(has('spo2'))parts.push(`SpO₂ ${f('spo2')}%`); if(has('temp'))parts.push(`T ${f('temp')}°C`); if(has('urine'))parts.push(`diuresi ${s('urine')}`); if(!parts.length)return s('emptyMode')==='omit'?'':`Parametri vitali: ${dots()}.`; return `Parametri vitali: ${parts.join(', ')}.`;}
function objectiveText(){const p=[]; if(has('obj_general'))p.push(s('obj_general')); if(has('obj_cv'))p.push(`obiettività cardiovascolare: ${s('obj_cv')}`); if(has('obj_lung'))p.push(`torace: ${s('obj_lung')}`); if(!p.length)return s('emptyMode')==='omit'?'':`Esame obiettivo: ${dots()}.`; return `All’esame obiettivo il/la paziente appare ${p.join('; ')}.`;}
function ecgText(){const p=[]; if(has('ecg_rhythm'))p.push(s('ecg_rhythm')); if(has('ecg_pr'))p.push(`PR ${s('ecg_pr')} ms`); if(has('ecg_qrs'))p.push(`QRS ${s('ecg_qrs')} ms`); if(has('ecg_qtc'))p.push(`QTc ${s('ecg_qtc')} ms`); if(has('ecg_st'))p.push(s('ecg_st')); if(!p.length)return s('emptyMode')==='omit'?'':`ECG: ${dots()}.`; return `ECG: ${p.join(', ')}.`;}
function labText(){
  const items=[]; const add=(id,label,unit)=>{if(has(id))items.push(`${label} ${s(id)}${unit}`); else if(s('emptyMode')==='dots')items.push(`${label} ...${unit}`)};
  add('hb','Hb',' g/dL'); add('ht','Ht','%'); add('wbc','GB',' ×10³/µL'); add('plt','PLT',' ×10³/µL'); add('creat','creatinina',' mg/dL'); add('egfr','eGFR',' mL/min/1.73 m²'); add('urea','urea',' mg/dL'); add('na','Na⁺',' mmol/L'); add('k','K⁺',' mmol/L'); add('cl','Cl⁻',' mmol/L'); add('mg','Mg²⁺',' mg/dL'); add('ca','Ca²⁺',' mg/dL'); add('ast','AST',' U/L'); add('alt','ALT',' U/L'); add('bili','bilirubina totale',' mg/dL'); add('crp','PCR',' mg/L'); add('pct','PCT',' ng/mL'); add('glucose','glicemia',' mg/dL');
  if(has('hba1c')) items.push(`HbA1c ${s('hba1c')} ${s('hba1c_unit')}`); else if(s('emptyMode')==='dots') items.push('HbA1c ...');
  add('tc','colesterolo totale',' mg/dL'); add('hdl','HDL-C',' mg/dL');
  if(has('ldl')) items.push(`LDL-C ${s('ldl')} mg/dL`); else { const l=calculations().ldlCalc; if(l) items.push(`LDL-C calcolato ${round(l)} mg/dL`); else if(s('emptyMode')==='dots') items.push('LDL-C ... mg/dL');}
  add('tg','trigliceridi',' mg/dL'); add('apob','ApoB',' mg/dL'); add('lpa','Lp(a)',' mg/dL'); add('ntprobnp','NT-proBNP',' pg/mL'); add('troponin','hs-cTn',' ng/L'); add('inr','INR',''); add('aptt','aPTT',' sec'); add('ddimer','D-dimero',' ng/mL'); add('tsh','TSH',' mIU/L'); add('ferritin','ferritina',' ng/mL'); add('tsat','TSAT','%'); add('ph','pH',''); add('pco2','pCO₂',' mmHg'); add('po2','pO₂',' mmHg'); add('hco3','HCO₃⁻',' mmol/L'); add('be','BE',' mmol/L'); add('lactate','lattati',' mmol/L');
  const pf=calculations().pf; if(pf)items.push(`P/F ${round(pf)}`);
  if(!items.length) return s('emptyMode')==='omit'?'':`Esami ematochimici: ${dots()}.`;
  return `Esami ematochimici: ${items.join(', ')}.`;
}
function buildTherapy(){const txt=s('therapyText'); const note=s('therapyNote'); if(!txt && !note) return s('emptyMode')==='omit'?'':`Terapia: ${dots()}.`; return `Terapia ${s('docType').toLowerCase().includes('dimissione')?'alla dimissione':'in atto/proposta'}:\n${txt || dots()}${note?`\nNote: ${note}`:''}`;}
function calcText(){const c=calculations(); const parts=[]; if(c.bmi)parts.push(`BMI ${round(c.bmi)} kg/m²`); if(c.crcl)parts.push(`CrCl Cockcroft-Gault ${round(c.crcl)} mL/min`); if(c.nonhdl)parts.push(`non-HDL-C ${round(c.nonhdl)} mg/dL`); if(c.risk)parts.push(`rischio CV/lipidologico ${c.risk}`); if(c.target)parts.push(`target LDL-C <${c.target} mg/dL`); if(c.gap>0)parts.push(`gap LDL-C residuo circa ${round(c.gap)}%`); if(c.pf)parts.push(`P/F ${round(c.pf)}`); if(c.ag!=null)parts.push(`anion gap ${round(c.ag)} mmol/L`); if(c.hbaPct)parts.push(`HbA1c ${round(c.hbaPct,1)}% / ${round(c.hbaMmol,0)} mmol/mol`); if(s('hx_af')&&!s('hx_af').includes('No'))parts.push(`CHA₂DS₂-VA ${c.chadsva}, CHA₂DS₂-VASc ${c.chadsvasc}, HAS-BLED orientativo ${c.hasbled}`); if(has('grace'))parts.push(`GRACE ${s('grace')}`); if(has('timi'))parts.push(`TIMI ${s('timi')}`); if(has('precise'))parts.push(`PRECISE-DAPT ${s('precise')}`); if(has('score2'))parts.push(`SCORE2 ${s('score2')}%`); if(has('score2op'))parts.push(`SCORE2-OP ${s('score2op')}%`); if(has('score2dm'))parts.push(`SCORE2-Diabetes ${s('score2dm')}%`); if(has('scai'))parts.push(`SCAI shock ${s('scai')}`); return parts.length ? `Calcoli/score: ${parts.join('; ')}.` : (s('emptyMode')==='omit'?'':`Calcoli/score: ${dots()}.`);}
function urgentText(){
  const sc=s('scenario'); const out=[];
  if(sc==='acs') out.push(`Percorso ACS: quadro ${f('acs_type')} ${has('acs_site')?`in sede ${s('acs_site')}`:''}, esordio ${f('acs_onset')}, stabilità ${f('acs_stability')}, Killip ${f('killip')}. Strategia prevista: ${f('acs_strategy')}. ${has('culprit')?`Vaso culprit: ${s('culprit')}.`:''}${has('revasc')?` Rivascolarizzazione: ${s('revasc')}.`:''}${has('acs_cath')?` Coronarografia/PCI: ${s('acs_cath')}.`:''}${has('acs_note')?` Nota: ${s('acs_note')}.`:''}`);
  else if(sc==='ahf') out.push(`Percorso scompenso acuto/shock: fenotipo ${f('ahf_type')}, profilo ${f('ahf_profile')}, assetto pressorio/perfusionale ${f('ahf_bp')}. Supporto respiratorio: ${f('resp_support')}. Strategia diuretica/vasodilatatrice: ${f('ahf_diuretic')}; supporto vasoattivo/inotropo: ${f('ahf_vaso')}. Trigger sospetto: ${f('ahf_trigger')}. ${has('lvef')?`LVEF ${s('lvef')}%.`:''} ${s('ahf_note')}`);
  else if(sc==='pe') out.push(`Percorso embolia polmonare: ${f('pe_type')}, stabilità ${f('pe_stability')}, valutazione VD ${f('pe_rv')}. Strategia: ${f('pe_strategy')}. sPESI automatico orientativo ${calculations().spesi}. ${s('pe_note')}`);
  else if(sc==='arrest') out.push(`Percorso arresto/post-ROSC: ritmo iniziale ${f('ar_rhythm')}, stato ${f('ar_status')}, no-flow ${f('noflow',' min')}, low-flow ${f('lowflow',' min')}, shock erogati ${f('shocks')}. Causa sospetta: ${f('ar_cause')}. Strategia post-ROSC: ${f('ar_strategy')}. ${s('ar_note')}`);
  else if(sc==='storm') out.push(`Percorso storm aritmico: ${f('storm_type')}, stabilità ${f('storm_stability')}, trigger ${f('storm_trigger')}. Trattamento rapido: ${f('storm_treat')}. ${s('storm_note')}`);
  else if(sc==='brady') out.push(`Percorso bradiaritmia/blocco AV: ${f('brady_type')}, quadro clinico ${f('brady_sym')}, cause reversibili ${f('brady_rev')}. Trattamento: ${f('brady_treat')}. ${s('brady_note')}`);
  else if(sc==='af') out.push(`Percorso FA/flutter: ${f('af_type')}, durata ${f('af_duration')}, strategia ${f('af_strategy')}, anticoagulazione ${f('af_oac')}. ${s('af_note')}`);
  else if(sc==='elective') out.push(`Procedura elettiva: ${f('elective_type')}. Antitrombotici: ${f('elective_antithrom')}. Check: ${f('elective_check')}. ${s('elective_note')}`);
  else if(sc==='ccs') out.push(`Percorso CCS: clinical likelihood ${f('ccs_likelihood')}, test proposto ${f('ccs_test')}. ${s('ccs_note')}`);
  else if(sc==='valve') out.push(`Percorso valvulopatia: ${f('valve_type')} di grado ${f('valve_sev')}, sintomi ${f('valve_sym')}. Next step: ${f('valve_plan')}. ${s('valve_note')}`);
  else if(sc==='perimyocarditis') out.push(`Percorso miocardite/pericardite: quadro ${f('peri_type')}, red flags ${f('peri_red')}, imaging/work-up ${f('peri_img')}, piano ${f('peri_plan')}.`);
  else if(sc==='endocarditis') out.push(`Percorso endocardite: contesto ${f('endo_context')}, work-up ${f('endo_work')}, complicanze ${f('endo_comp')}.`);
  else if(sc==='prevention') out.push(`Percorso prevenzione: ${calcText()} ${s('prev_note')}`);
  return sentence(out.join(' '));
}
function planText(){
  const sc=s('scenario'); let plan='';
  if(sc==='acs') plan=BLOCKS.planacs; else if(sc==='ahf') plan=BLOCKS.planhf; else if(sc==='pe') plan='Si programma stratificazione del rischio embolico, valutazione ecocardiografica/biomarcatori se indicati, anticoagulazione o strategia riperfusiva secondo profilo emodinamico-emorragico, monitoraggio clinico e follow-up dedicato.';
  else if(sc==='arrest') plan='Si programma gestione intensiva post-ROSC, identificazione e trattamento della causa reversibile, monitoraggio emodinamico/ventilatorio, valutazione coronarografica o diagnostica alternativa secondo quadro clinico e protocollo rianimatorio.';
  else if(sc==='storm') plan='Si programma monitoraggio intensivo, correzione trigger reversibili, stabilizzazione elettrica e metabolica, terapia antiaritmica secondo indicazione, interrogazione device se presente e valutazione elettrofisiologica/ablativa.';
  else if(sc==='visit') plan='Si conferma/prosegue follow-up cardiologico, ottimizzazione dei fattori di rischio e della terapia in atto, con rivalutazione clinico-strumentale secondo indicazione.';
  else if(sc==='elective') plan='Si procede con preparazione pre-procedurale, verifica esami, consenso, gestione antitrombotica e piano post-procedura secondo protocollo locale.';
  else plan='Si programma completamento dell’iter diagnostico-terapeutico, monitoraggio clinico e rivalutazione secondo evoluzione del quadro.';
  if(has('therapyNote')) plan += ' ' + s('therapyNote');
  return plan;
}
function buildMain(){
  const intro = `Documento: ${s('docType')}. Ambito: ${$('scenario').selectedOptions[0].text}.`;
  const profile = `Paziente ${s('sex')==='M'?'di sesso maschile':s('sex')==='F'?'di sesso femminile':'di sesso ...'}, anni ${f('age')}${has('weight')||has('height')?`, peso ${f('weight',' kg')}, altezza ${f('height',' cm')}`:''}${s('source')?`, proveniente da ${s('source')}`:''}. Allergie: ${f('allergies')}. Motivo di accesso/valutazione: ${f('chief')}.`;
  const sections=[intro, profile, symptomText(), riskText(), hxText(), vitalsText(), objectiveText(), ecgText(), labText(), has('echo_text')?`Ecocardiogramma/imaging cardiaco: ${s('echo_text')}.`:(s('emptyMode')==='dots'?`Ecocardiogramma/imaging cardiaco: ${dots()}.`:''), has('proc_text')?`Procedure/imaging: ${s('proc_text')}.`:(s('emptyMode')==='dots'?`Procedure/imaging: ${dots()}.`:''), calcText(), urgentText(), buildTherapy(), `Piano: ${planText()}`].filter(Boolean).map(sentence);
  if(s('styleMode')==='sections') return sections.map((x,i)=>`${i+1}. ${x}`).join('\n');
  if(s('styleMode')==='balanced') return sections.join('\n\n');
  return sections.join(' ');
}
function updateOutputs(){
  $('labOutput').innerText=labText(); $('therapyOutput').innerText=buildTherapy(); $('planOutput').innerText=planText(); $('urgentOutput').innerText=urgentText(); $('calcOutput').innerText=calcText(); $('mainOutput').innerText=buildMain();
}
function updateAll(){updateMetrics(); updateAlerts(); updateOutputs();}
function joinIt(arr){if(arr.length<=1)return arr[0]||''; return arr.slice(0,-1).join(', ')+' e '+arr[arr.length-1];}

document.addEventListener('DOMContentLoaded', init);
