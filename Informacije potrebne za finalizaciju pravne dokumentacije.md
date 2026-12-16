# Informacije potrebne za finalizaciju pravne dokumentacije

**Status: radna lista za vlasnika QLITY-ja — nije pravno mišljenje.**

## Identitet i kontakt
- [ ] Puni registrovani naziv firme, pravni oblik i registrovano sjedište.
- [ ] JIB, PDV status/broj (ako primjenjivo), podaci registracije i drugi obavezni identifikatori.
- [ ] Službeni kontakt e-mail, telefon i radno vrijeme; potvrditi da je kuc.kuc@qlity.ba doista poslovni kontakt.
- [ ] Kontakt za privatnost, odgovorna osoba i potreba imenovanja službenika za zaštitu podataka.

## Narudžbe, preuzimanje i potrošači
- [ ] Potvrditi koja polja su potrebna za narudžbe, izdavanje računa i eventualnu dostavu; ne tražiti adresu za lično preuzimanje ako nije potrebna u druge zakonske svrhe.
- [ ] Potvrditi proizvode, dostupnost, cijene, valutu, porezni status i prikaz ukupnog iznosa.
- [ ] Potvrditi načine plaćanja, mjesto, radno vrijeme, postupak i rok ličnog preuzimanja.
- [ ] Odlučiti hoće li postojati kurirska dostava; ako da, odrediti područje, cijene, rokove, kurira i podatke koji mu se prosljeđuju.
- [ ] Definisati proces naručivanja, trenutak sklapanja ugovora i potvrdu kupcu na trajnom mediju.
- [ ] Definisati postupak otkazivanja, reklamacija, povrata i povrata novca, zakonske rokove i primjenjive izuzetke.
- [ ] Potvrditi kanale korisničke podrške, adresu za povrat i nadležne propise u BiH, entitetu ili kantonu.

## Obrada i vanjski pružaoci
- [ ] Potvrditi stvarne svrhe, kategorije podataka i pravne osnove: ugovor/predugovorne radnje, zakonska obaveza, saglasnost ili dokumentovani legitimni interes prema potrebi.
- [ ] Potvrditi da li se nude termini, konkretan servis (Calendly ili drugi), podatke koji se traže i ugovorne odnose. Posebno provjeriti eventualne osjetljive podatke.
- [ ] Potvrditi da li je newsletter aktivan, pružaoca, sadržaj i učestalost, evidenciju saglasnosti (tekst/verzija, vrijeme, potrebni dokaz) i odjavu.
- [ ] Evidentirati hosting, e-mail, rezervacije, kurirske, računovodstvene i druge pružaoce, uloge, ugovore, pristup i podobrađivače.
- [ ] Evidentirati lokacije obrade i međunarodne prijenose te odgovarajuće zakonske zaštitne mjere.
- [ ] Odrediti rokove čuvanja i brisanja po svrsi (narudžba/račun, upiti, termini, newsletter, logovi, saglasnosti).
- [ ] Odrediti ko ima pristup podacima i narudžbama, provjeriti organizacijske/tehničke mjere, sigurnost, incidente, kopije i postupak ostvarivanja prava.
- [ ] Provjeriti evidencije obrade, procjene rizika i legitimnog interesa, potrebu procjene uticaja i postupak prijave povrede podataka.
- [ ] Provjeriti hosting kolačiće, logove, stvarne mrežne zahtjeve i rokove na produkciji.
- [ ] Ako se uvode GA4, Meta Pixel ili drugi alati, pravno provjeriti primjenjivost saglasnosti, inventar, kategorije, trajanje, prijenose i povlačenje; implementirati stvarno zaustavljanje i čišćenje.

## Odobrenje prije objave
- [ ] Povezati siguran backend i provjeriti da se samo nužni podaci šalju i pohranjuju.
- [ ] Ukloniti oznake prototipa tek nakon povezivanja stvarnih servisa; ne označavati narudžbu ili saglasnost potvrđenom bez uspješnog server-side odgovora.
- [ ] Dopuniti sva označena polja u Politici privatnosti, Politici kolačića i Uslovima kupovine.
- [ ] Pravno pregledati dokumente i stvarne procese prema Zakonu o zaštiti ličnih podataka BiH (Sl. glasnik 12/25), Zakonu o zaštiti potrošača i drugim primjenjivim propisima, uključujući eventualne posebne propise o pristupu uređajima/kolačićima.
- [ ] Odobriti verziju, datum i način obavještavanja o izmjenama.
- [ ] Završiti vizuelni, mobilni, pristupačni i produkcijski funkcionalni QA.

Izvori: [AZLP – novi zakon](https://azlp.ba/Novi_zakon_i_obavjestenje/Default.aspx?id=4463&langTag=bs-BA&pageIndex=1), [pravni osnovi](https://azlp.ba/Provodenje_ZZLP/default.aspx?id=4813&langTag=bs-BA&pageIndex=1), [prava nosilaca podataka](https://azlp.ba/Gradani/default.aspx?id=4703&langTag=bs-BA&pageIndex=1), [Ombudsman za zaštitu potrošača](https://ozp.gov.ba/zakoni).

Dodatno za provjeru: [AZLP — obrada ličnih podataka putem kolačića](https://azlp.ba/Provodenje_ZZLP/default.aspx?id=4855&langTag=bs-BA&pageIndex=1). Potvrditi da je trajanje pohrane korpe nužno i razmjerno zahtijevanoj funkciji; razlikovati podatke za korpu od eventualnih dodatnih funkcija. Razvojna simulacija nije stvarna evidencija saglasnosti.
