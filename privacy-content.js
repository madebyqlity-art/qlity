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
['Uvodne odredbe',p('Qlity d.o.o. Sarajevo – internet trgovina www.qlity.ba. Važi od 17.12.2026. godine.')+p('Ovi Opšti uslovi korištenja i kupovine (u daljem tekstu: Uslovi) uređuju korištenje internet trgovine www.qlity.ba (u daljem tekstu: web shop) i prava i obaveze kupaca i prodavca – društva Qlity d.o.o. Sarajevo, sa sjedištem na adresi ul. Envera Šehovića br. 34, 71000 Sarajevo (Novo Sarajevo), upisanog u sudski registar Općinskog suda u Sarajevu pod MBS 65-01-0716-20, JIB 4202828940003 (u daljem tekstu: Prodavac).')+p('Na odnose između Prodavca i kupaca primjenjuju se ovi Uslovi i važeći propisi Bosne i Hercegovine, a naročito Zakon o zaštiti potrošača u Bosni i Hercegovini („Službeni glasnik BiH“, br. 25/06 i 88/15), Zakon o obligacionim odnosima i Zakon o zaštiti ličnih podataka („Službeni glasnik BiH“, broj 12/25).')+p('Korištenjem web shopa, registracijom ili naručivanjem proizvoda kupac potvrđuje da je pročitao, razumio i prihvatio ove Uslove. Uslovi su sastavni dio svakog ugovora o kupoprodaji zaključenog putem web shopa.')],
['Kupac',p('Kupac može biti punoljetno i poslovno sposobno fizičko lice ili pravno lice. Kupac je odgovoran za tačnost podataka koje unosi prilikom registracije i naručivanja; Prodavac ne odgovara za greške u isporuci nastale zbog netačnih ili nepotpunih podataka.')],
['Proizvodi i cijene',ul([
'Putem web shopa Prodavac prodaje kalendare i kartice (u daljem tekstu: proizvodi) i nudi termine za usluge psihološke podrške (konsultacije), u skladu sa tačkom 7. ovih Uslova. Proizvodi su dostupni do isteka zaliha.',
'Cijene su izražene u konvertibilnim markama (KM) i uključuju porez na dodatu vrijednost (PDV). Troškovi dostave prikazuju se posebno, prije potvrde narudžbe.',
'Za narudžbu važi cijena istaknuta u trenutku potvrde narudžbe. Prodavac može mijenjati cijene, ali izmjena ne utiče na već potvrđene narudžbe.',
'Fotografije i opisi proizvoda su informativnog karaktera. Prodavac nastoji da budu tačni, ali su moguće manje razlike u boji ili izgledu, kao i tehničke greške u prikazu. U slučaju očigledne greške u cijeni Prodavac će kupca obavijestiti prije isporuke, a kupac može odustati od narudžbe bez troškova.'
])],
['Registracija i naručivanje',ul([
'Kupovina je moguća bez registracije korisničkog naloga, unosom podataka potrebnih za obradu i dostavu narudžbe.',
'Kupac bira proizvode i dodaje ih u korpu, u kojoj može mijenjati količinu ili ukloniti proizvode.',
'Kupac unosi podatke za dostavu i fakturisanje, bira način dostave i plaćanja te potvrđuje narudžbu klikom na dugme za potvrdu narudžbe.',
'Prije potvrde kupcu se prikazuju ukupna cijena sa PDV-om, troškovi dostave, način plaćanja i rok isporuke.',
'Nakon potvrde narudžbe kupac na e-mail adresu dobija potvrdu narudžbe sa sadržajem narudžbe i ovim Uslovima. Ugovor o kupoprodaji smatra se zaključenim kada kupac primi potvrdu narudžbe.'
])],
['Načini plaćanja',ul([
'Proizvodi se plaćaju pouzećem – gotovinom kuriru prilikom preuzimanja pošiljke. Iznos za plaćanje jednak je ukupnoj cijeni iz potvrde narudžbe (cijena proizvoda i troškovi dostave).',
'Usluge psihološke podrške plaćaju se uplatom na transakcijski račun Prodavca prije ili nakon termina po dogovoru sa klijentom.',
'Online plaćanje platnim karticama trenutno nije omogućeno. Ako se uvede, način plaćanja i pravila o sigurnosti plaćanja biće objavljeni u web shopu.',
'Račun se kupcu dostavlja uz pošiljku i/ili elektronski na e-mail adresu.'
])],
['Dostava',ul([
'Dostava se vrši na adresu koju je kupac naveo, putem kurirske službe Express One d.o.o., na teritoriji Bosne i Hercegovine. Dostava izvan Bosne i Hercegovine trenutno nije omogućena; o njenom uvođenju kupci će biti obaviješteni u web shopu.',
'Rok isporuke je 5 radnih dana od potvrde narudžbe, a najkasnije 15 dana od narudžbe. Ako Prodavac ne može isporučiti proizvod u tom roku, o tome obavještava kupca i, ako je kupac već izvršio plaćanje, vraća plaćeni iznos najkasnije u roku od 15 dana.',
'Troškovi dostave iznose 11 KM po pošiljci.',
'Nakon otpreme kupac dobija obavještenje o otpremi, a po mogućnosti i broj za praćenje pošiljke.',
'Kupac je dužan prilikom preuzimanja pregledati pošiljku. Ako je ambalaža vidno oštećena, kupac može odbiti preuzimanje ili sa kurirom sačiniti zapisnik o oštećenju.'
])],
['Usluge psihološke podrške (konsultacije)',ul([
'Prodavac putem web shopa omogućava zakazivanje konsultacija psihološke podrške. Konsultacije pruža Amna Tuzović, geštalt psihoterapeut pod supervizijom, putem video poziva.',
'Termin se zakazuje putem alata za zakazivanje Calendly, unosom imena, e-mail adrese i odabirom termina. Prilikom zakazivanja korisnik ne unosi podatke o svom zdravstvenom stanju niti razlogu dolaska.',
'Prva konsultacija u trajanju od 20 minuta je besplatna.',
'Korisnik može otkazati ili pomjeriti termin najkasnije 24 sata prije zakazanog termina, putem linka iz potvrde zakazivanja ili na e-mail Prodavca.',
'Konsultacije nisu zamjena za hitnu medicinsku ili psihijatrijsku pomoć. U hitnim slučajevima korisnik se treba obratiti hitnoj medicinskoj pomoći (124) ili najbližoj zdravstvenoj ustanovi.',
'Sve informacije koje korisnik iznese tokom konsultacija smatraju se strogo povjerljivim i obrađuju se samo uz izričitu saglasnost korisnika, u skladu sa Politikom privatnosti.',
'Usluge pruža samo punoljetnim licima, osim ako roditelj ili staratelj zakaže termin za maloljetno lice i da saglasnost.'
])],
['Pravo na odustanak od ugovora',p('Kupac koji je potrošač ima pravo da u roku od 15 dana od dana prijema proizvoda, bez navođenja razloga, odustane od ugovora zaključenog putem web shopa. Kod usluge konsultacija rok od 15 dana teče od zakazivanja termina; ako je konsultacija, na zahtjev korisnika, održana prije isteka tog roka, korisnik nakon održane konsultacije nema pravo na odustanak. Detaljna pravila nalaze se u dokumentu '+link('#povrat-proizvoda-i-reklamacije','Povrat proizvoda i reklamacije')+', koji je sastavni dio ovih Uslova.')],
['Reklamacije',p('Kupac ima pravo na reklamaciju proizvoda sa nedostatkom u skladu sa Zakonom o zaštiti potrošača u Bosni i Hercegovini, na način opisan u dokumentu '+link('#povrat-proizvoda-i-reklamacije','Povrat proizvoda i reklamacije')+'.')],
['Newsletter',p('Kupac se može prijaviti na newsletter davanjem saglasnosti (označavanjem polja za prijavu i potvrdom putem linka poslanog na e-mail). Odjava je moguća u svakom trenutku putem linka u svakom newsletteru ili na e-mail Prodavca. Newsletter se šalje putem servisa Brevo.')],
['Zaštita ličnih podataka',p('Prodavac obrađuje lične podatke kupaca i korisnika usluga u skladu sa Zakonom o zaštiti ličnih podataka („Službeni glasnik BiH“, broj 12/25), Politikom privatnosti i Politikom kolačića objavljenim u web shopu.')],
['Intelektualno vlasništvo',p('Sadržaj web shopa (tekstovi, fotografije, logotipi, dizajn) zaštićen je propisima o autorskom i srodnim pravima i ne smije se kopirati, mijenjati ili koristiti u komercijalne svrhe bez prethodne pisane saglasnosti Prodavca, osim kada su prava trećih lica (proizvođača) drugačije uređena.')],
['Odgovornost i pristup web shopu',ul([
'Prodavac ne odgovara za privremenu nedostupnost web shopa zbog održavanja, tehničkih smetnji ili okolnosti izvan njegove kontrole, niti za sadržaj drugih internet stranica na koje vode linkovi.',
'Prodavac može ograničiti ili onemogućiti pristup korisniku koji zloupotrebljava web shop (lažne narudžbe, manipulacija sistemom, neželjene poruke i sl.).',
'Ova ograničenja ne isključuju niti ograničavaju prava kupca koja mu kao potrošaču pripadaju po zakonu.'
])],
['Izmjene Uslova',p('Prodavac može mijenjati ove Uslove. Izmjene stupaju na snagu objavljivanjem u web shopu i ne odnose se na narudžbe potvrđene prije objave izmjena.')],
['Rješavanje sporova',p('Sporove Prodavac i kupac nastoje riješiti sporazumno. Kupac se može obratiti i nadležnom organu za zaštitu potrošača ili udruženju potrošača. Za sporove je nadležan stvarno nadležni sud u Sarajevu, osim ako je za potrošača zakonom propisana drugačija nadležnost. Primjenjuje se pravo Bosne i Hercegovine.')],
['Kontakt',ul([
'Qlity d.o.o. Sarajevo, ul. Envera Šehovića br. 34, 71000 Sarajevo (Novo Sarajevo)',
'E-mail: amna.tuzovic@qlity.ba',
'Telefon: 062 692 100',
'Web: www.qlity.ba'
])+p('Sarajevo, 17.12.2026. godine<br>Qlity d.o.o. Sarajevo<br>Direktor: Amna Tuzović')]
];

const returns=[
['Pravo na odustanak od ugovora (povrat bez navođenja razloga)',p('Qlity d.o.o. Sarajevo – internet trgovina www.qlity.ba. Važi od: 17.12.2026. godine.')+ul([
'Kupac koji je potrošač može u roku od 15 dana od dana prijema proizvoda odustati od kupovine bez navođenja razloga i bez troškova, osim troška vraćanja proizvoda.',
'Odustanak se izjavljuje pisanim putem na e-mail shop@qlity.ba ili na adresu Prodavca, uz navođenje broja narudžbe. Kupac može koristiti Obrazac za odustanak koji je priložen uz ovaj dokument.',
'Proizvod se vraća neoštećen, u originalnom pakovanju i sa pripadajućom dokumentacijom, najkasnije u roku od 15 dana od izjave o odustanku.',
'Prodavac vraća plaćeni iznos, uključujući troškove prvobitne dostave, bez odgađanja, a najkasnije u roku od 15 dana od prijema pisanog obavještenja o odustanku. Budući da se plaćanje vrši pouzećem, povrat se vrši uplatom na transakcijski račun koji kupac navede u izjavi o odustanku. Prodavac može zadržati povrat novca dok ne primi vraćeni proizvod.',
'Ako je vrijednost proizvoda umanjena zbog rukovanja koje prelazi ono što je potrebno da se utvrde njegova svojstva i funkcionalnost, kupac odgovara za umanjenje vrijednosti.'
])],
['Izuzeci od prava na odustanak',p('Pravo na odustanak ne postoji za:')+ul([
'Kalendare, kartice i druge proizvode izrađene po posebnoj narudžbi ili specifikaciji kupca, odnosno personalizovane proizvode (npr. sa imenom, fotografijom ili tekstom kupca).',
'Proizvode koji se zbog svoje prirode ne mogu vratiti ili koji brzo propadaju ili im ubrzo ističe rok upotrebe.',
'Zapečaćene proizvode koji nisu pogodni za vraćanje iz higijenskih ili zdravstvenih razloga, ako je pečat otvoren nakon isporuke.',
'Audio i video zapise i računarske programe, ako ih je kupac otpakovao ili upotrijebio.',
'Usluge psihološke podrške (konsultacije) koje su, na zahtjev korisnika, u potpunosti pružene prije isteka roka za odustanak.'
])],
['Reklamacije – proizvodi sa nedostatkom',ul([
'Vidljive nedostatke kupac je dužan prijaviti pisanim putem (e-mailom na shop@qlity.ba ili na adresu Prodavca) u roku od 8 dana od preuzimanja proizvoda. Preporučuje se da kupac pošiljku pregleda odmah po preuzimanju.',
'Skrivene nedostatke kupac prijavljuje u roku od dva mjeseca od dana kada ih je otkrio, a najkasnije u roku od dvije godine od preuzimanja proizvoda.',
'Uz reklamaciju se dostavlja broj narudžbe ili račun, opis nedostatka i, po mogućnosti, fotografija.',
'Ako ne osporava nedostatak, Prodavac reklamaciju rješava bez odgađanja – popravkom, zamjenom proizvoda, sniženjem cijene ili povratom novca, prema zahtjevu kupca i u skladu sa zakonom.',
'Ako osporava nedostatak, Prodavac kupcu odgovara pisanim putem u roku od 8 dana od prijema reklamacije.',
'Kod osnovane reklamacije sve troškove vraćanja i ponovne dostave snosi Prodavac.',
'Prodavac vodi evidenciju primljenih reklamacija.'
])],
['Pogrešna isporuka i oštećenje u transportu',p('Ako je isporučen pogrešan proizvod ili je proizvod oštećen u transportu, kupac o tome obavještava Prodavca bez odgađanja, a Prodavac o svom trošku isporučuje ispravan proizvod ili vraća plaćeni iznos, prema izboru kupca.')],
['Garancija',p('Za proizvode za koje proizvođač daje garanciju, garancija se ostvaruje u skladu sa garantnim listom. Garancija ne isključuje prava kupca po osnovu odgovornosti Prodavca za nedostatke proizvoda.')],
[false,'<h2>Obrazac za odustanak od ugovora</h2>'+p('Za: Qlity d.o.o. Sarajevo, ul. Envera Šehovića br. 34, 71000 Sarajevo (Novo Sarajevo), shop@qlity.ba')+p('Ovim izjavljujem da odustajem od ugovora o kupoprodaji sljedećih proizvoda:')+p('Broj narudžbe: ____________________')+p('Proizvod(i): _________________________________________________')+p('Datum narudžbe / datum prijema: ____________________')+p('Ime i prezime kupca: ____________________')+p('Adresa kupca: ____________________________________________')+p('Broj transakcijskog računa i naziv banke za povrat novca: ____________________')+p('Datum: ____________')+p('Potpis (samo ako se obrazac šalje u papirnom obliku):<br>_____________________________________________')]
];

const pages={'politika-privatnosti':['Politika privatnosti',privacy],'politika-kolacica':['Politika kolačića',cookie],'uslovi-kupovine':['Opšti uslovi korištenja i kupovine',terms],'povrat-proizvoda-i-reklamacije':['Povrat proizvoda i reklamacije',returns]};
window.QL_PRIVACY_CONTENT={has:key=>Object.prototype.hasOwnProperty.call(pages,key),title:key=>pages[key][0],render:key=>{
const [title,sections]=pages[key];
return '<article class="legal-page"><a class="co-back" href="#shop">← Nazad na shop</a><h1 tabindex="-1">'+title+'</h1><nav class="legal-index" aria-label="Pravna dokumentacija">'+Object.keys(pages).filter(k=>k!==key).map(k=>link('#'+k,pages[k][0])).join('')+'</nav>'+sections.map(([t,b],i)=>t===false?'<section>'+b+'</section>':section(i+1,t,b)).join('')+'</article>';
}};
})();
