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
['Šta su kolačići',p('Qlity d.o.o. Sarajevo – internet trgovina www.qlity.ba. Važi od: 17.12.2026. godine.')+p('Kolačići (engl. cookies) su male tekstualne datoteke koje web shop www.qlity.ba pohranjuje na uređaj korisnika (računar, tablet, mobilni telefon). Omogućavaju rad web shopa (npr. korpu i završetak kupovine), pamćenje postavki, sigurnost i analizu posjećenosti.')],
['Ko postavlja kolačiće',ul([
'Qlity d.o.o. Sarajevo – radi tehničkog rada i sigurnosti web shopa i pamćenja izbora korisnika o kolačićima.',
'Google (Google Analytics) – radi statistike posjećenosti, samo uz saglasnost.',
'Google (Google Ads) i Meta Platforms (Meta Pixel) – radi mjerenja efikasnosti oglasa i prikazivanja prilagođenih oglasa, samo uz saglasnost.',
'Ti kolačići podliježu i politikama privatnosti tih pružalaca.'
])],
['Vrste kolačića',ul([
'Neophodni kolačići – omogućavaju osnovni rad web shopa (korpa, prijava na nalog, završetak kupovine, sigurnost). Postavljaju se bez saglasnosti jer bez njih web shop ne može raditi.',
'Funkcionalni kolačići – pamte izbore korisnika (npr. jezik, sadržaj korpe). Postavljaju se uz saglasnost.',
'Statistički kolačići – prikupljaju podatke o načinu korištenja web shopa radi njegovog unapređenja. Postavljaju se samo uz saglasnost.',
'Marketinški kolačići – omogućavaju prikazivanje prilagođenih oglasa na web shopu i drugim stranicama. Postavljaju se samo uz saglasnost.'
])],
['Saglasnost i upravljanje kolačićima',p('Web shop koristi sistem za upravljanje saglasnošću za kolačiće Complianz, povezan sa Google Analytics 4, Meta Pixelom i Google Ads praćenjem konverzija. Statistički i marketinški kolačići (Google Analytics, Google Ads, Meta Pixel) ne postavljaju se niti prikupljaju podatke o korisniku dok korisnik ne da saglasnost za tu vrstu kolačića.')+p('Prilikom prve posjete korisniku se prikazuje obavještenje (baner) u kojem može prihvatiti sve kolačiće, odbiti one koji nisu neophodni ili odabrati vrste kolačića. Odbijanje mora biti jednako jednostavno kao i prihvatanje. Saglasnost se može promijeniti ili povući u svakom trenutku putem linka „Postavke kolačića“ na dnu stranice.')+'<button class="btn btn--primary" type="button" data-cookie-open aria-haspopup="dialog">Postavke kolačića</button>'+p('Kolačiće je moguće obrisati ili blokirati i u postavkama internet preglednika. Blokiranje neophodnih kolačića može onemogućiti kupovinu.')],
['Trajanje kolačića',p('Privremeni (session) kolačići brišu se zatvaranjem preglednika. Trajni kolačići ostaju na uređaju do isteka ili brisanja, u rokovima navedenim u tabeli.')+'<p class="legal-table-hint">Na manjim ekranima tabelu možete pomjerati vodoravno.</p><div class="legal-table-wrap" tabindex="0" role="region" aria-label="Pregled kolačića koje web shop koristi"><table class="legal-table"><thead><tr><th>Naziv</th><th>Pružalac</th><th>Vrsta / svrha</th><th>Trajanje</th></tr></thead><tbody><tr><td>woocommerce_cart_hash, woocommerce_items_in_cart, wp_woocommerce_session_*</td><td>Qlity d.o.o.</td><td>Neophodni – korpa, narudžba, sigurnost</td><td>Sesija/do 2 dana zavisno od kolačića</td></tr><tr><td>cmplz_functional, cmplz_statistics, cmplz_marketing, cmplz_preferences, cmplz_banner-status</td><td>Qlity d.o.o. (CMP)</td><td>Neophodni – pamti izbor korisnika o kolačićima</td><td>12 mjeseci</td></tr><tr><td>_ga</td><td>Google (Google Analytics)</td><td>Statistički – razlikovanje posjetilaca</td><td>2 godine</td></tr><tr><td>_ga_&lt;ID&gt;</td><td>Google (Google Analytics)</td><td>Statistički – održavanje stanja sesije</td><td>2 godine</td></tr><tr><td>_gcl_au i povezani Google Ads kolačići</td><td>Google</td><td>Marketinški – mjerenje konverzija i efikasnosti oglasa/remarketing</td><td>Do 90 dana (_gcl_au), ostali prema Google politici</td></tr><tr><td>_fbp i povezani Meta kolačići</td><td>Meta Platforms</td><td>Marketinški – mjerenje konverzija, remarketing i optimizacija Meta oglasa</td><td>Do 90 dana (_fbp), ostali prema Meta politici</td></tr></tbody></table></div>'+p('Tabela se ažurira pri svakoj izmjeni kolačića u web shopu.')],
['Lični podaci',p('Podaci prikupljeni putem kolačića obrađuju se u skladu sa Zakonom o zaštiti ličnih podataka („Službeni glasnik BiH“, broj 12/25) i Politikom privatnosti Društva.')],
['Izmjene',p('Društvo može izmijeniti ovu Politiku kolačića. Važeća verzija uvijek je objavljena u web shopu.')+p('Sarajevo, 17.12.2026. godine<br>Qlity d.o.o. Sarajevo<br>Direktor: Amna Tuzović')]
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
