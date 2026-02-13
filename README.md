# 🍵 My Kawaii Expenses 2026 🍵

Un'applicazione web kawaii con tema verde matcha per gestire le tue spese annuali! 🌿💚

## 🎀 Caratteristiche

- **🍵 Kakeibo Question** - Domanda fissa "How can I improve?" con nota editabile per riflessioni
- **📊 Totale Mese Corrente** - Display fisso che mostra quanto hai speso questo mese
- **📂 Carica il tuo Excel** - Importa il tuo file Excel esistente
- **➕ Gestisci le spese** - Aggiungi, modifica ed elimina spese
- **🏷️ Categorie Strutturate** - Sottocategorie predefinite basate sulla categoria primaria
- **💾 Salvataggio automatico** - Tutte le modifiche vengono salvate nel browser (localStorage)
- **📥 Scarica Excel aggiornato** - Scarica un nuovo file Excel con TUTTE le spese (originali + nuove)
- **📊 Dashboard Moderna** - Visualizza statistiche con liste e barre di progresso:
  - Spese per mese (vista lista con progress bar)
  - Spese per categoria primaria (vista lista con progress bar)
  - **Spese per sotto-categoria** (vista lista con progress bar)
- **🍵 Design Moderno** - Interfaccia responsive e app-like con tema verde matcha rilassante
- **🌿 Funziona Offline** - Nessun server necessario!

## 🚀 Come Usare

### 1️⃣ Avvio

Semplicissimo! **Apri il file `index.html` direttamente nel browser** (doppio click sul file).

L'applicazione funziona completamente offline, non serve nessun server! ✨

### 2️⃣ Importa i Tuoi Dati Excel

1. Clicca su **"📂 Carica Excel"** nella Dashboard
2. Seleziona il tuo file `2026 - MY Expenses.xlsx`
3. I dati verranno caricati e salvati nel browser! ✨

### 3️⃣ Gestisci le Tue Spese

**Visualizza le spese per mese:**
- Clicca sui tab mensili (Gennaio, Febbraio, ecc.)

**Aggiungi una nuova spesa:**
1. Vai sul mese desiderato
2. Clicca **"➕ Aggiungi Spesa"**
3. Compila il form:
   - Nome della spesa
   - Data (giorno del mese)
   - Importo in Euro
   - Categoria principale (Housing, Health, ecc.)
   - **Sotto-categoria** - Scegli da un menu predefinito basato sulla categoria primaria!
4. Clicca **"💾 Salva"**

**Modifica una spesa:**
- Clicca sul pulsante **"✏️ Modifica"** nella riga della spesa

**Elimina una spesa:**
- Clicca sul pulsante **"🗑️ Elimina"** nella riga della spesa

### 4️⃣ Scarica l'Excel Aggiornato

1. Clicca su **"📥 Scarica Excel Aggiornato"** nella Dashboard
2. Verrà scaricato un nuovo file `2026 - MY Expenses.xlsx`
3. **Questo file è IDENTICO all'originale**, ma contiene:
   - ✅ Tutte le spese originali dall'Excel caricato
   - ✅ Tutte le nuove spese aggiunte nella PWA
   - ✅ Tutte le modifiche effettuate
   - ✅ **Tutte le FORMULE originali preservate**
   - ✅ **Tutta la FORMATTAZIONE originale preservata**
   - ✅ **Tutti i GRAFICI originali preservati**
   - ✅ Fogli per ogni mese (Jan, Feb, Mar, ecc.)
   - ✅ Foglio "Expenses" con il riepilogo per categoria

⚠️ **IMPORTANTE**: Per preservare formule e formattazione, devi prima caricare l'Excel originale (step 2) prima di scaricare!

### 5️⃣ Workflow Consigliato

Per il massimo della sicurezza:

1. **All'inizio della sessione**: Carica il tuo Excel originale
2. **Durante l'uso**: Aggiungi/modifica spese (salvate automaticamente nel browser)
3. **Alla fine della sessione**: Scarica l'Excel aggiornato come backup
4. **Periodicamente**: Scarica backup regolari (consigliato settimanale)

## 📁 Struttura File

```
celi-expences/
├── index.html              # ⭐ Applicazione principale (apri questo!)
├── README.md               # Questo file con le istruzioni
├── 2026 - MY Expenses.xlsx # Il tuo Excel originale
├── my-expenses-2026.json   # Dati convertiti in JSON (opzionale, per debug)
├── analyze_excel.py        # Script Python per analizzare Excel
└── convert_to_html_format.py # Script Python per convertire Excel in JSON
```

**Nota**: I file `.py` sono opzionali e servono solo per debug/sviluppo.

## 🎨 Categorie e Sotto-Categorie

Le spese sono organizzate con categorie strutturate. Quando selezioni una categoria primaria, potrai scegliere tra sottocategorie predefinite:

- 🏠 **Housing**: Rent, SpeseCondo, Internet, Furniture, Insurances, Cleaning, TV, Electricity, Phone
- 💊 **Health**: Dottori, Medicine, Sport, Palestra
- 🛒 **Groceries**: Migros, Coop, OtherGrocerie
- 🚗 **Transport**: Treno, Benzina, AltroMacchina
- 🍕 **Out**: Restaurants, Bar, Asporto&Domicilio, Cinema, AltreEsperienze
- ✈️ **Travel**: Travel, Concerts
- 👗 **Clothing**: Robe, Accessori, Scarpe, Makeup, Skincare, Hair
- 🎮 **Leisure**: Tech, Books, Leisure, Learning, Games, OtherLeisure
- 🎁 **Gifts**: Gifts
- 💳 **Fees**: Brokers, Banks, Consulting, OtherFees
- 📦 **OtherExpenses**: Pepe, OtherExpenses

## 💾 Salvataggio Dati

I dati vengono salvati nel browser in **LocalStorage**:

1. **Spese** - Salvate automaticamente ad ogni modifica
2. **Excel Originale** - Salvato quando carichi l'Excel (con formule e formattazione)
3. **Persistenza** - I dati rimangono anche se chiudi la pagina

⚠️ **IMPORTANTE**:
- Se cancelli i dati del browser (cronologia, cache), perdi tutto!
- **Soluzione**: Scarica regolarmente l'Excel aggiornato come backup
- Il LocalStorage ha un limite (circa 5-10 MB). Se il tuo Excel è molto grande, potrebbe dare errore.

💡 **Consiglio**: Scarica un backup Excel almeno una volta a settimana!

## 🔧 Altre Funzioni

### Esporta JSON
Clicca su **"💾 Esporta JSON"** per scaricare i dati in formato JSON (backup alternativo).

### Cancella Tutto
Clicca su **"🗑️ Cancella Tutto"** per eliminare tutti i dati dal browser.
⚠️ **ATTENZIONE**: questa azione è irreversibile!

## 🍵 Header Fisso con Kakeibo

In alto nella pagina troverai sempre:

- **"How can I improve?"** - La domanda Kakeibo per riflettere sulle tue abitudini di spesa
- **Nota Editabile** - Scrivi le tue riflessioni, obiettivi o promemoria (salvati automaticamente!)
- **Totale Mese Corrente** - Vedi in tempo reale quanto hai speso nel mese attuale

## 📊 Dashboard

La Dashboard mostra statistiche con **liste e barre di progresso**:

- **Totale Anno 2026** - Somma di tutte le spese
- **Media Mensile** - Media delle spese per mese
- **Mese più Costoso** - Il mese con più spese
- **Totale Spese** - Numero totale di spese registrate
- **Spese per Mese** - Lista con barre di progresso per ogni mese
- **Spese per Categoria Primaria** - Lista ordinata con barre di progresso
- **Spese per Sotto-Categoria** - Lista ordinata con barre di progresso

## 🌟 Tips & Tricks

1. **Usa la nota Kakeibo**: Scrivi ogni giorno una riflessione su come migliorare le tue abitudini di spesa
2. **Monitora il mese corrente**: Controlla regolarmente il totale del mese corrente nell'header fisso
3. **Backup regolari**: Scarica l'Excel aggiornato almeno una volta a settimana
4. **Carica sempre l'Excel**: All'inizio di ogni sessione, carica l'Excel originale per preservare formule
5. **Categorie strutturate**: Usa sempre le sottocategorie predefinite per statistiche più precise
6. **Dashboard visuale**: Usa le barre di progresso per identificare rapidamente le categorie più costose
7. **Date corrette**: Inserisci sempre la data corretta per mantenere l'ordine cronologico
8. **Bookmark**: Aggiungi `index.html` ai preferiti del browser per accesso rapido

## 🐛 Risoluzione Problemi

**L'Excel non viene importato correttamente:**
- Verifica che il file sia nel formato `.xlsx` o `.xls`
- Controlla che ci siano i fogli con i nomi dei mesi (Jan, Feb, Mar, ecc.)
- Apri la console del browser (F12) per vedere errori dettagliati

**I dati non vengono salvati:**
- Controlla che il localStorage sia abilitato nel browser
- Verifica di non essere in modalità navigazione privata/incognito
- Verifica che il browser abbia spazio disponibile

**L'Excel scaricato non ha le formule:**
- Assicurati di aver caricato prima l'Excel originale (📂 Carica Excel)
- Se vedi l'alert "Non ho trovato l'Excel originale", ricarica l'Excel prima di scaricare

**Errore "LocalStorage pieno":**
- Il tuo Excel è troppo grande per il LocalStorage
- Soluzione: Scarica regolarmente l'Excel e cancella i dati dal browser
- Oppure: Usa file Excel più piccoli (senza immagini/grafici pesanti)

**Le modifiche non si vedono nell'Excel scaricato:**
- Premi F5 per ricaricare la pagina
- Verifica che le modifiche siano salvate (controlla la Dashboard)
- Ricarica l'Excel originale e riprova

## 🎨 Personalizzazione

Vuoi cambiare i colori? Modifica queste variabili CSS in `index.html`:

```css
/* Colore principale (rosa) */
#ff6b9d

/* Colore secondario (viola) */
#9c6bcf

/* Sfondo */
linear-gradient(135deg, #ffeef8 0%, #e3f2fd 50%, #f3e5f5 100%)
```

## 📱 Compatibilità Browser

- ✅ Chrome/Edge (Raccomandato)
- ✅ Firefox
- ✅ Safari
- ✅ Opera
- ✅ Browser mobile (Chrome, Safari mobile, ecc.)

## 📄 Licenza

Uso personale. Divertiti a gestire le tue spese in modo kawaii! 🌸✨

---

Fatto con 💖 e tanto ✨
