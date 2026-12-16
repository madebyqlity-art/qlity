# QLITY — Privacy QA: ručna kontrolna lista

**Status:** kod i testovi logike pregledani; kompletan vizuelni/browser QA nije izvršen jer izvršna datoteka Chromium nije dostupna, a veza s lokalnim preglednikom nije uspostavljena. Ova lista je precizna uputa za preostalu provjeru; nije izvještaj o prolazu tih testova.

## Priprema

1. Raspakujte ZIP u zaseban folder; ne prepisujte staru verziju.
2. Otvorite Start.command. Ako macOS blokira izvođenje, otvorite Terminal u tom folderu i pokrenite `python3 dev-server.py`.
3. Koristite adresu ispisanu u Terminalu (uobičajeno 8765). Za ove testove:
   - Redovno: http://localhost:8765/
   - Razvojni pregled: http://localhost:8765/?cookie-preview=1
   - Početno stanje: http://localhost:8765/?cookie-preview=1&reset=1
4. U Chrome DevTools uključite Preserve log (Network), otvorite Console i Application → Local Storage. Koristite isključivo izmišljene podatke za checkout; ne unosite stvarne kontakt podatke.
5. Ponovite vizuelne provjere na 1440×900, 768×1024, 390×844, 320×568, pri zoomu 200% i, ako je moguće, na Safari/Chrome na stvarnom uređaju.

## A — Cookie banner i postavke
- [ ] Otvoriti početno stanje. Banner je vidljiv, označen „RAZVOJNI PREGLED · bez stvarnog praćenja“, nije potpuno prekrivanje stranice. Naslov, opis, link i sva tri dugmeta čitljivi.
- [ ] Provjeriti da „Prihvati sve“ i „Odbij neobavezne“ imaju jednaku vizuelnu važnost i 48 px minimalnu visinu. Na uskom ekranu dugmad su u koloni, bez izrezivanja; ako je visina premala, sadržaj se može pomjerati unutar bannera.
- [ ] Kliknuti Politika kolačića: otvara se u novoj kartici; početni banner i testna odluka nisu izgubljeni.
- [ ] Kliknuti Prilagodi postavke: modal se otvara; opcionalne kategorije nisu uključene na početku; neophodne tehnologije nisu promjenjive.
- [ ] Taster Tab/Shift+Tab: vidljiv fokus, kretanje ostaje unutar modala; Space mijenja checkbox; Escape ili X zatvaraju bez promjene, fokus se vraća na dugme koje ga je otvorilo.
- [ ] Odbiti sve iz bannera → banner nestaje. Refresh i navigacija Shop → pravne stranice → početna: banner ostaje skriven.
- [ ] U footeru otvoriti Postavke kolačića: oba polja isključena. Uključiti samo Analitički kolačići, sačuvati, ponovno otvoriti: analitika uključena, marketing isključen; refresh zadržava odabir.
- [ ] Odabrati Prihvati sve → oba uključena; zatim Odbij neobavezne → oba isključena. Razvojni status prije footera prikazuje odgovarajuću testnu odluku.
- [ ] Kliknuti Ponovi početni banner: banner se vraća; testne postavke su uklonjene, korpa i redovne postavke nisu izmijenjene.
- [ ] Provjeriti regularnu adresu /: banner se ne prikazuje, Planned/planirane kategorije su zaključane, informacija objašnjava da nema praćenja. Nema alata za reset ni razvojnih oznaka. Otvaranje preview URL-a na običnom statičkom serveru ne aktivira demo.
- [ ] Provjeriti mrežu u obje verzije: nema zahtjeva prema GA4, Meta Pixelu ili drugim tracking domenama, prije ili poslije izbora. Lokalni fontovi i slike se učitavaju normalno. Bez klika na vanjski link nema vanjskih zahtjeva.
- [ ] Application → Local Storage: demo odluka je samo u qlity-dev-consent-v1; redovni qlity-consent-v1 se u ovoj verziji bez providera ne upisuje. Obrisati samo demo ključ i refresh: banner se vraća. Testirati istu adresu u dvije kartice i ponovno učitajte nakon promjene.
- [ ] Opcionalno: u DevTools promijeniti demo vrijednost at na timestamp star 181 dan, refresh: izbor ističe i banner se vraća. Ne mijenjati podatke druge stranice.
- [ ] Provjeriti da se modal može pomjerati na kratkom ekranu bez pomjeranja pozadine; naslovi, kontrole, tekst i dugmad nisu odsječeni. U VoiceOver provjeriti naziv dijaloga, checkbox nazive/stanja i redoslijed fokusa.

## B — Pravne stranice i footer
- [ ] U footeru kliknuti svaku od tri poveznice: Politika privatnosti (#politika-privatnosti), Politika kolačića (#politika-kolacica), Uslovi kupovine (#uslovi-kupovine). Očekivan naslov i fokus; sadržaj počinje ispod fiksnog zaglavlja.
- [ ] Direktno otvoriti svaki hash; refresh, browser Back/Forward, linkovi između dokumenata i Nazad na shop. Nema praznih stranica. Footer linkovi se prelamaju prirodno.
- [ ] Provjeriti širinu teksta i ritam sekcija na svim širinama; legalna tabela ima samostalni horizontalni scroll, bez prelijevanja cijele stranice.
- [ ] U svakoj stranici jasno vidljiv radni nacrt i oznake POTREBNO POTVRDITI; provjeriti identitet firme, kontakt, rokove, pružaoce, dostavu, cijene/poreze i pravne postupke.
- [ ] Provjeriti izvore AZLP i Ombudsmana ako imate internet; ne tretirati vanjske izvore kao potvrdu stvarnih poslovnih procesa.
- [ ] U Politici kolačića kliknuti Postavke kolačića i zatvoriti modal bez gubitka stranice.

## C — Checkout
- [ ] Na Shop dodati proizvod koji ima cijenu. Otvoriti korpu → Narudžba. Thumbnail radius 12 px; vizuelni izgled proizvoda i prethodne funkcije sačuvani.
- [ ] Lično preuzimanje je početno odabrano; adresa nije vidljiva, nije obavezna. Odabrati dostavu: adresa postaje vidljiva, obavezna polja traže unos, napomena ima radius 16 px. Prebaciti nazad na lično preuzimanje: unesena adresa i napomena se brišu.
- [ ] Marketing checkbox je neoznačen i označen kao neobavezan. Label i checkbox rade klikom i tastaturom; demonstracijski tekst je čitljiv.
- [ ] Unijeti Test / QLITY / test@example.invalid. Neispravan e-mail blokira dugme, ispravno formatiran omogućava. Sa neoznačenim checkboxom Završi upit radi. Ponoviti s označenim checkboxom: identična mogućnost završetka.
- [ ] Prije završetka otvoriti Politiku privatnosti i Uslove kupovine iz checkouta u novoj kartici; vratiti se i potvrditi da su uneseni podaci ostali u obrascu.
- [ ] Završiti simulirani upit: prikazuje se #hvala, korpa je prazna, nema POST/XHR/fetch zahtjeva. Provjeriti Local Storage da nema imena, e-maila, telefona, adrese ni marketinške saglasnosti.
- [ ] Na mobilnom prikazu radio opcije, polja, label i dugmad nisu odsječeni; checkbox i linkovi imaju jasan fokus, Screen Reader čita grupu načina preuzimanja i opis marketinškog polja.

## D — Regresija
- [ ] Početna, Shop, detalji proizvoda, galerija, accordion, dodavanje i uklanjanje iz korpe, kontakt forma (ne slati stvarnu poruku), loader i navigacija rade kao ranije.
- [ ] Console: nema novih JavaScript grešaka. Network: relevantni lokalni resursi 200. Ne testirati stvarne narudžbe, newsletter, analitiku ili naplatu jer nisu implementirani.
- [ ] Evidentirati uređaj, browser/verziju, širinu, rezultat i screenshot problema (bez stvarnih ličnih podataka).

## Prije objave, nezavisno od ovog QA
- [ ] Potvrditi podatke iz posebne poslovne liste, konkretne pravne osnove, pružaoce, rokove i opravdanost trajne pohrane korpe. Pravna provjera nacrta.
- [ ] Potvrditi stvarno procesiranje narudžbi, zaštitu, evidenciju saglasnosti za newsletter, odjavu i pristup.
- [ ] Ako se uvode opcionalni SDK-ovi, provjeriti stvarno blokiranje prije pristanka i čišćenje pri povlačenju; trenutni testni adapteri nemaju mrežne efekte.
- [ ] Iz produkcijskog paketa izostaviti dev-server.py, launcher, testove i QA dokumente. Ne prenositi razvojne zapise ni simuliranu saglasnost na produkciju.
