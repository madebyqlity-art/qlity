(function(){
"use strict";
const P = s => '<span class="legal-placeholder">[POTREBNO POTVRDITI: '+s+']</span>';
const section=(n,title,body)=>'<section><h2>'+n+'. '+title+'</h2>'+body+'</section>';
const p=s=>'<p>'+s+'</p>';
const link=(href,label)=>'<a href="'+href+'">'+label+'</a>';
const external=(href,label)=>'<a href="'+href+'" target="_blank" rel="noopener noreferrer">'+label+'</a>';
const contact=P('kontakt za privatnost');
const agency=external('https://azlp.ba/','Agencija za zaštitu ličnih podataka u BiH');
const consumer=external('https://ozp.gov.ba/zakoni','Institucija ombudsmana za zaštitu potrošača u BiH');
const ul=items=>'<ul>'+items.map(item=>'<li>'+item+'</li>').join('')+'</ul>';
const privacy=[
['Kontrolor podataka',p('Kontrolor ličnih podataka je Qlity d.o.o. Sarajevo, ul. Envera Šehovića br. 34, 71000 Sarajevo (Novo Sarajevo), JIB 4202828940003 (u daljem tekstu: Društvo). Društvo putem web shopa www.qlity.ba prodaje proizvode za organizaciju i lični razvoj, te omogućava zakazivanje usluga psihološke podrške. Lične podatke obrađuje u skladu sa Zakonom o zaštiti ličnih podataka („Službeni glasnik BiH“, broj 12/25, u daljem tekstu: Zakon).')+p('Kontakt za pitanja o zaštiti ličnih podataka: Amna Tuzović, direktor, amna.tuzovic@qlity.ba, telefon: 062 692 100.')],
['Koje podatke prikupljamo',ul([
'Kupci proizvoda: ime i prezime, adresa za dostavu, broj telefona, e-mail, podaci o narudžbi i iznos za plaćanje pouzećem.',
'Zakazivanje konsultacija: ime i prezime, e-mail, broj telefona i odabrani termin.',
'Konsultacije psihološke podrške: podaci o psihičkom zdravlju i ličnim okolnostima koje korisnik iznese tokom konsultacije – ovo su posebne kategorije ličnih podataka (podaci koji se odnose na zdravlje).',
'Newsletter: e-mail adresa, ime (ako ga korisnik unese), datum i način prijave, te podaci o otvaranju poruka i kliku na linkove.',
'Sadržaj komunikacije (upiti, reklamacije, izjave o odustanku).',
'Tehnički podaci: IP adresa, kolačići i podaci o uređaju i korištenju web shopa, u skladu sa Politikom kolačića.'
])+p('Podatke o platnim karticama Društvo ne prikuplja, jer se proizvodi plaćaju pouzećem.')],
['Svrhe i pravni osnovi obrade',ul([
'Obrada narudžbe, isporuka i naplata pouzećem – izvršenje ugovora.',
'Izdavanje računa, vođenje poslovnih knjiga i porezne obaveze – zakonska obaveza.',
'Rješavanje reklamacija i zahtjeva za odustanak – izvršenje ugovora i Zakon o zaštiti potrošača.',
'Zakazivanje i održavanje konsultacija – izvršenje ugovora (radnje na zahtjev korisnika).',
'Obrada podataka o zdravlju u okviru konsultacija – izričita saglasnost korisnika u skladu sa članom 11. stav (2) tačka a) Zakona, koju korisnik daje prije prve konsultacije i može je povući u svakom trenutku.',
'Slanje newslettera – saglasnost korisnika (prijava sa potvrdom putem e-maila), koja se može povući u svakom trenutku.',
'Sigurnost web shopa i sprečavanje zloupotreba – legitimni interes Društva.',
'Statistika posjećenosti (Google Analytics) – saglasnost korisnika data putem banera za kolačiće.',
'Mjerenje efikasnosti oglasa i prikazivanje prilagođenih oglasa (Meta Pixel, Google Ads) – saglasnost korisnika data putem banera za kolačiće.'
])],
['Podaci o zdravlju – posebna zaštita',ul([
'Podaci o zdravlju obrađuju se isključivo radi pružanja psihološke podrške korisniku i dostupni su samo licu koje pruža konsultaciju.',
'Prilikom zakazivanja putem Calendly ne traže se podaci o zdravlju ni razlog dolaska.',
'Podaci o zdravlju ne dostavljaju se kurirskoj službi, servisu za newsletter, alatima za analitiku niti bilo kojem drugom primaocu i ne koriste se u marketinške svrhe.',
'Podaci o zdravlju mogu se otkriti trećem licu samo uz izričitu saglasnost korisnika ili kada to nalaže zakon (npr. neposredna opasnost po život).'
])],
['Primaoci podataka (obrađivači)',ul([
'Express One d.o.o., Hadžići – dostava pošiljki i naplata pouzećem (ime i prezime, adresa, telefon, iznos za naplatu).',
'Calendly LLC, SAD – alat za zakazivanje termina konsultacija (ime, e-mail, telefon, termin).',
'Brevo (Sendinblue SAS), Francuska – slanje newslettera (e-mail, ime, podaci o prijavi i otvaranju poruka).',
'Google Ireland Limited / Google LLC – Google Analytics i Google Ads, samo uz saglasnost korisnika (pseudonimizirani podaci o korištenju web shopa).',
'Meta Platforms Ireland Limited / Meta Platforms, Inc. – Meta Pixel, samo uz saglasnost korisnika (podaci o posjeti i radnjama na web shopu, identifikatori kolačića).',
'Pružalac hostinga Globalhost – tehnički rad web shopa.',
'Respect d.o.o., Sarajevo – računovodstveni servis, vođenje poslovnih knjiga.',
'Nadležni organi – kada je to propisano zakonom.'
])+p('Obrađivači podatke obrađuju samo po nalogu Društva, na osnovu ugovora o obradi ličnih podataka ili uslova o obradi podataka tih pružalaca. Društvo podatke ne prodaje niti ih ustupa trećim licima u marketinške svrhe.')],
['Prenos podataka izvan Bosne i Hercegovine',p('Korištenjem servisa Calendly, Google (Analytics i Ads) i Meta Pixel podaci se mogu prenositi u Sjedinjene Američke Države, a korištenjem servisa Brevo u Evropsku uniju. Prenos se vrši samo uz primjenu zaštitnih mjera propisanih Zakonom, a naročito standardnih ugovornih klauzula o zaštiti podataka koje ti pružaoci primjenjuju. Podaci o zdravlju se ne prenose putem ovih servisa.')],
['Rok čuvanja',ul([
'Računi i knjigovodstvena dokumentacija – u rokovima propisanim zakonima o računovodstvu i porezima.',
'Podaci o narudžbama i reklamacijama – dok traju zakonski rokovi za reklamacije i zahtjeve iz ugovora.',
'Podaci o zakazanim terminima (Calendly) – 12 mjeseci od održanog termina.',
'Podaci o zdravlju iz konsultacija – prema tački 4. ove Politike.',
'Korisnički nalog – do brisanja naloga na zahtjev korisnika.',
'Podaci za newsletter – do odjave, odnosno povlačenja saglasnosti.',
'Google Analytics – do 14 mjeseci (postavka zadržavanja podataka).',
'Kolačići – prema Politici kolačića.'
])],
['Zaštita podataka',p('Društvo primjenjuje tehničke i organizacione mjere zaštite: šifriranu vezu (HTTPS), zaštitu pristupa lozinkom i dvofaktorskom autentifikacijom, ograničen pristup podacima samo ovlaštenom licu, odvojeno i šifrovano čuvanje podataka o zdravlju, redovne sigurnosne kopije i ugovore o obradi sa obrađivačima. Društvo ne vrši automatizovano odlučivanje koje proizvodi pravne učinke za korisnike. Prikazivanje prilagođenih oglasa putem Meta i Google oglašivačkih alata vrši se samo uz saglasnost korisnika, koja se može povući u postavkama kolačića.')],
['Prava ispitanika',p('Svako lice čije podatke Društvo obrađuje ima pravo na informaciju i pristup podacima, ispravku, brisanje, ograničenje obrade, prenosivost, prigovor na obradu (uključujući prigovor na direktni marketing) i povlačenje saglasnosti u svakom trenutku, bez uticaja na zakonitost obrade prije povlačenja. Zahtjevi se upućuju na kontakt naveden u tački 1. Društvo odgovara najkasnije u roku od 30 dana. Ispitanik ima pravo podnijeti prigovor Agenciji za zaštitu ličnih podataka u Bosni i Hercegovini.')],
['Izmjene',p('Društvo može izmijeniti ovu Politiku privatnosti. Važeća verzija uvijek je objavljena u web shopu.')+p('Sarajevo, 17.12.2026. godine<br>Qlity d.o.o. Sarajevo<br>Direktor: Amna Tuzović')]
];
const cookie=[
['Šta su kolačići i slične tehnologije',p('Kolačići su male datoteke koje preglednik može pohraniti. Lokalna pohrana (localStorage) čuva podatke na uređaju bez automatskog slanja serveru. Postavke preglednika mogu uticati na obje tehnologije.')],
['Zašto se koriste',p('Stranica koristi lokalnu pohranu za korpu. Pohrana redovnih postavki privatnosti predviđena je za slučaj uvođenja konkretnih opcionalnih tehnologija; trenutno nema potrebe sačuvati izbor. U pregledanom kodu ove verzije nema aktivnih analitičkih ili marketinških skripti. ')],
['Inventar tehnologija','<p class="legal-table-hint">Na manjim ekranima tabelu možete pomjerati vodoravno.</p><div class="legal-table-wrap" tabindex="0" role="region" aria-label="Inventar tehnologija"><table class="legal-table"><thead><tr><th>Naziv</th><th>Pružalac</th><th>Svrha</th><th>Kategorija</th><th>Trajanje</th></tr></thead><tbody><tr><td>qlity-korpa (localStorage)</td><td>QLITY</td><td>Čuva ID proizvoda, jezik i količinu u korpi; bez kontaktnih podataka</td><td>Funkcionalna — čuvanje korpe na zahtjev korisnika; potvrditi neophodnost trajanja</td><td>Do uklanjanja proizvoda ili brisanja pohrane; nema automatskog isteka</td></tr><tr><td>qlity-consent-v1 (localStorage)</td><td>QLITY</td><td>Predviđena pohrana izbora kategorija, verzije, vremena i oznaka pružalaca kada budu konfigurirani</td><td>Upravljanje privatnošću</td><td>Izbor vrijedi 180 dana; zapis se uklanja pri narednoj provjeri nakon isteka</td></tr><tr><td>HTTP kolačići, serverski logovi</td><td>'+P('hosting')+'</td><td>'+P('provjeriti produkciju')+'</td><td>Nepotvrđeno</td><td>Nepotvrđeno</td></tr></tbody></table></div>'+p('Fontovi i slike učitavaju se lokalno. Vanjski linkovi za e-poštu otvaraju se samo na zahtjev.')],
['Kategorije',p('Tehnologije za korpu i pamćenje privatnosti imaju funkcionalnu namjenu. Analitičke i marketinške tehnologije su samo moguća buduća funkcionalnost. Google Analytics 4 i Meta Pixel nisu instalirani. Prije njihovog uvođenja ažurirat ćemo inventar, svrhe, primaoce, trajanje, prijenose i pravni osnov.')],
['Postavke i povlačenje saglasnosti',p('Postavke možete otvoriti u podnožju ili ovdje. Ako se uvedu dodatne tehnologije, dobrovoljni izbor moći će se promijeniti ili povući. Trenutno su njihove kategorije zaključane u redovnom prikazu. Budući skripti moraju se zaustaviti i njihovi podaci ukloniti gdje je tehnički moguće. Pohranu možete obrisati i u pregledniku; time se može isprazniti korpa.')+'<button class="btn btn--primary" type="button" data-cookie-open aria-haspopup="dialog">Postavke kolačića</button>'],
['Kontakt',p('Za upite: '+contact+'. Datum odobrenja: '+P('datum')+'.')]
];
const terms=[
['Opće informacije',p('Ovi uslovi opisuju kupovinu QLITY proizvoda. Trgovac: '+P('registrovani naziv, sjedište, JIB i kontakt')+'.')],
['Proizvodi i cijene',p('Opisi i cijene prikazani su na stranicama proizvoda. Cijene su izražene u KM (BAM). '+P('potvrditi cijene, porezni status, ukupnu cijenu i eventualne troškove dostave prije zaključivanja ugovora')+'.')],
['Proces naručivanja',p('Kupac bira kalendar, obavezni jezik i količinu, pregledava korpu, unosi podatke za kurirsku dostavu i bira pouzeće ili uplatu na račun. Sažetak prikazuje međuzbir, dostavu i ukupan iznos. '+P('način potvrde, dostupnost proizvoda, trenutak sklapanja ugovora, potvrda na trajnom mediju')+'.')],
['Način plaćanja',p('Predviđene su dvije mogućnosti: plaćanje pouzećem prilikom kurirske dostave ili uplata na račun prije slanja. Uplata na račun nije automatski označena kao plaćena; potrebna je provjera prije otpreme. '+P('primalac uplate, adresa, banka, broj transakcijskog računa, svrha uplate, reference i uslovi plaćanja')+'.')],
['Kurirska dostava',p('Predviđena je isključivo kurirska dostava. Ukupan iznos uključuje dostavu. '+P('naziv kurirske službe, naknada dostave, područje dostave, procijenjeni rok i uslovi isporuke')+'.')],
['Otkazivanje narudžbe',p('Kupac će moći kontaktirati trgovca radi otkazivanja. Kod ugovora na daljinu mogu se primjenjivati zakonska prava na odustanak, uključujući rokove i izuzetke propisane zakonom. '+P('tačan postupak, rokovi, obavijesti i zakonska primjenjivost za konkretne proizvode')+'.')],
['Reklamacije i povrat',p('Kupac zadržava zakonska prava u slučaju nedostatka ili kada je primjenjivo odustajanje od kupovine na daljinu. '+P('kontakt za reklamacije, postupak, rokovi, troškovi povrata i način povrata novca uz pravnu provjeru')+'. Za informacije: '+consumer+'.')],
['Kontakt informacije',p('Podrška: '+P('potvrđeni broj telefona, e-mail i adresa')+'.')],
['Završne odredbe',p('Datum odobrenja: '+P('datum')+'. '+link('#politika-privatnosti','Politika privatnosti')+'.')]
];
const pages={'politika-privatnosti':['Politika privatnosti',privacy],'politika-kolacica':['Politika kolačića',cookie],'uslovi-kupovine':['Uslovi kupovine',terms]};
window.QL_PRIVACY_CONTENT={has:key=>Object.prototype.hasOwnProperty.call(pages,key),title:key=>pages[key][0],render:key=>{
const [title,sections]=pages[key];
return '<article class="legal-page"><a class="co-back" href="#shop">← Nazad na shop</a><h1 tabindex="-1">'+title+'</h1><nav class="legal-index" aria-label="Pravna dokumentacija">'+Object.keys(pages).filter(k=>k!==key).map(k=>link('#'+k,pages[k][0])).join('')+'</nav>'+sections.map(([t,b],i)=>section(i+1,t,b)).join('')+'</article>';
}};
})();
