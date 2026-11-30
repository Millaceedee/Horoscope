/* Extra forecast text variants. Loaded before horoscope.js.
   Lisää uusia lauseita vapaasti listoihin: logiikka huomaa ne automaattisesti.
   Sign order: Aries … Pisces. House order: 1 … 12. */
(function (root) {
'use strict';
const L = s => s.trim().split('\n').map(x => x.trim());
const G = s => s.trim().split(/\n\s*\n/).map(L);

root.HoroscopeTexts = {
fi: {
open: G(`
Oinaan into etsii nyt kohdetta; valitse yksi, niin voima ei hajoa joka suuntaan.
Sinussa on valmiutta lähteä liikkeelle ensimmäisenä, ja joku voi hyvinkin seurata perässä.
Oinaana huomaat nopeasti, mikä junnaa paikallaan. Nyt voit olla se, joka antaa vauhdin.
Suoruutesi on lahja, kun sen seuraksi ottaa pienen annoksen lämpöä.
Kilpailuhenki herää helposti; kisaa mieluummin eilistä itseäsi vastaan.
Uusi alku ei vaadi suurta elettä. Oinaalle riittää usein yksi rohkea puhelu tai viesti.

Härän vahvuus näkyy nyt siinä, ettet lähde jokaisen kiireen mukaan.
Aistit ovat hereillä: hyvä ruoka, luonto tai pehmeä musiikki voi palauttaa voimasi.
Härkänä rakennat mieluiten kerralla kunnolla, ja nyt siihen avautuu tilaa.
Muutos ei uhkaa kaikkea tuttua. Voit pitää juuret ja silti kasvattaa uuden oksan.
Kärsivällisyytesi alkaa tuottaa jotain näkyvää, vaikka eteneminen on tuntunut hitaalta.
Kysy itseltäsi, mikä tuo oikeaa turvaa ja mikä vain näyttää turvalliselta.

Kaksosen uteliaisuus avaa nyt oven, jonka ohi muut kävelevät.
Päässäsi on monta välilehteä auki. Sulje muutama, niin tärkein latautuu nopeammin.
Kaksosena löydät sanat tilanteeseen, jossa muut vielä etsivät niitä.
Sattumalta kuultu lause voi antaa sinulle kokonaan uuden idean.
Vaihtelu virkistää, mutta yksi loppuun viety asia tuntuu juuri nyt erityisen hyvältä.
Kevyt keskustelu voi muuttua syväksi, jos jaksat kysyä vielä yhden kysymyksen.

Ravun vaisto on tarkka; erota silti oma huoli toisen mielialasta.
Kaipaat pesää, jossa saa olla keskeneräinen. Sellaisen voi rakentaa pienistä asioista.
Rapuna muistat yksityiskohdat, jotka saavat toisen tuntemaan itsensä nähdyksi.
Kuori suojaa, mutta sen raosta pääsee sisään myös hyviä asioita.
Vanha muisto voi nousta pintaan ja kertoa, mitä tarvitset juuri nyt.
Huolenpitosi on arvokasta. Tällä kertaa osa siitä kuuluu sinulle itsellesi.

Leijonan lämpö tarttuu: huoneen tunnelma voi muuttua jo siitä, miten tervehdit.
Sinulla on lupa näkyä ilman, että ansaitset sen ensin suorituksella.
Leijonana johdat parhaiten silloin, kun annat muidenkin loistaa.
Luova kipinä pyytää leikkiä, ei täydellistä lopputulosta.
Ylpeys voi suojella tai estää. Avun pyytäminen ei vie sinulta mitään.
Sydämesi tietää, mikä innostaa sitä aidosti. Anna sille puheenvuoro.

Neitsyen tarkka silmä huomaa nyt ratkaisun, joka on ollut aivan nenän edessä.
Kaikkea ei tarvitse korjata kerralla; valitse se, millä on oikeasti väliä.
Neitsyenä autat mielelläsi, mutta muista kysyä, haluaako toinen apua vai kuuntelijaa.
Järjestys ulkona voi tuoda yllättävän paljon tilaa myös ajatuksille.
Keskeneräinen versio, jonka näytät muille, voi olla hyödyllisempi kuin piilossa hiottu.
Keho kertoo tahdin. Tauko ajoissa säästää pidemmältä pysähdykseltä.

Vaa’an kyky nähdä molemmat puolet on nyt arvokas, kunhan muistat myös valita.
Kauneus rauhoittaa sinua: pieni muutos ympäristössä voi vaihtaa koko mielialan.
Vaakana rakennat siltoja, mutta sillalla ei tarvitse asua.
Reiluus alkaa siitä, että lasket omat tarpeesi mukaan yhtälöön.
Hyvä seura avaa ajatuksen, joka ei yksin pyörittelemällä liikahtanut.
Ystävällinen ”ei” voi säilyttää suhteen paremmin kuin vastahakoinen ”kyllä”.

Skorpionin katse yltää syvälle; muista nostaa se välillä myös kevyempiin asioihin.
Jokin sinussa on valmis uudistumaan, kunhan annat vanhan nahan irrota.
Skorpionina aistit, kun jotain jää sanomatta. Kysy ennen kuin päättelet.
Intohimosi on polttoainetta. Valitse tarkasti, mihin moottoriin kaadat sen.
Luottamus ei synny valvomalla, vaan pienistä pidetyistä lupauksista.
Hiljainen päättäväisyytesi vie nyt pidemmälle kuin näyttävä ele.

Jousimiehen nuoli kaipaa maalia; yksi selvä suunta tekee seikkailusta antoisamman.
Mieli janoaa uutta: vieras aihe, reitti tai ihminen voi sytyttää innon.
Jousimiehenä näet ison kuvan. Nyt kannattaa vilkaista myös pienellä painettu teksti.
Optimismisi rohkaisee muitakin, varsinkin kun lupaat vain sen, minkä aiot pitää.
Vapaus voi löytyä myös siitä, että viet aloittamasi asian valmiiksi.
Rehellisyytesi osuu parhaiten, kun annat toiselle aikaa vastata.

Kauriin pitkäjänteisyys näkyy: vuorta noustaan askel kerrallaan, ja olet jo matkalla.
Tavoitteesi ansaitsee suunnitelman, jossa on varattu aikaa myös palautumiseen.
Kauriina kannat vastuuta luontevasti. Mieti, mikä siitä kuuluu oikeasti sinulle.
Kuiva huumorisi keventää tilanteen juuri oikealla hetkellä.
Menestys tuntuu paremmalta, kun sen jakaa jonkun kanssa.
Vanha sitoumus voi kaivata päivitystä, jotta se palvelee nykyistä sinua.

Vesimiehen oivallus voi kuulostaa aluksi oudolta; selitä se yhdellä esimerkillä.
Kaipaat tilaa ajatella omilla ehdoillasi, eikä siinä ole mitään väärää.
Vesimiehenä näet, mikä yhteisössä voisi toimia paremmin. Aloita pienestä kokeilusta.
Yllättävä tuttavuus voi tuoda juuri puuttuvan palan ideaasi.
Itsenäisyys ja läheisyys mahtuvat samaan päivään, kun kerrot, mitä tarvitset.
Tulevaisuus kiehtoo, mutta jokin tässä hetkessä pyytää myös huomiotasi.

Kalojen mielikuvitus virtaa vapaana; kirjaa paras kuva talteen ennen kuin se haihtuu.
Herkkyytesi poimii tunnelmat. Käy välillä omassa rauhassa tyhjentämässä ne pois.
Kaloina ymmärrät usein ilman sanoja, mutta toiset saattavat silti tarvita ne.
Unelma saa muodon, kun annat sille päivämäärän ja ensimmäisen askeleen.
Lempeys ja selkeä raja eivät ole toistensa vastakohtia.
Taide, vesi tai hiljaisuus voi auttaa sinua löytämään taas suunnan.`),

ques: G(`
Mikä saisi minut innostumaan, vaikka kukaan muu ei innostuisi?
Missä voisin antaa toisen mennä ensin?
Minkä aloitetun asian haluan oikeasti viedä maaliin?
Mihin kiukkuni yrittää kiinnittää huomioni?
Milloin viimeksi tein jotain ensimmäistä kertaa?

Mikä muutos pelottaa, vaikka se voisi tehdä hyvää?
Mistä nautin tänään ilman, että se maksaa mitään?
Mitä olen arvostanut liian vähän?
Missä sitkeys on muuttunut jumittamiseksi?
Mikä saa kehoni rentoutumaan?

Mitä opin viimeksi, joka yllätti minut?
Milloin kuuntelin loppuun asti keskeyttämättä?
Minkä viestin olen jättänyt lähettämättä?
Mikä uteliaisuuteni kohde ansaitsee syvemmän sukelluksen?
Mitä sanoisin, jos minun ei tarvitsisi olla nokkela?

Mikä tunne on tänään omaani ja mikä lainattua?
Missä saan olla täysin turvassa?
Mitä pyytäisin, jos tietäisin saavani sen lempeästi?
Mistä menneestä asiasta voisin jo päästää irti?
Millainen huolenpito tuntuisi nyt hyvältä?

Mistä olen aidosti ylpeä, vaikka se ei näy ulospäin?
Kenen menestystä voisin juhlia koko sydämestäni?
Missä esitän enemmän kuin olen?
Mikä saa minut nauramaan vatsa kipeänä?
Mihin haluan käyttää rohkeuteni?

Mikä on jo valmista, vaikka haluaisin vielä hioa?
Kenelle voisin delegoida jotain?
Mitä sanoisin ystävälle, joka vaatisi itseltään näin paljon?
Mikä arjen yksityiskohta tuo minulle iloa?
Missä epätäydellisyys voisi olla helpotus?

Kenen hyväksyntää odotan, ja tarvitsenko sitä?
Mikä tekisi tästä tilanteesta reilun myös minulle?
Missä kauneus on unohtunut arjestani?
Minkä erimielisyyden voisin ottaa puheeksi rauhassa?
Mitä valitsisin, jos kukaan ei kysyisi perusteluja?

Mikä minussa on muuttunut viime aikoina?
Missä yritän hallita sitä, mitä en voi hallita?
Mitä olisi anteeksianto, myös itselleni?
Mikä salattu toive kaipaa päivänvaloa?
Mihin haluan keskittyä koko sydämestäni?

Mitä haluaisin ymmärtää maailmasta paremmin?
Missä lähipiirissäni on vielä tutkimaton paikka?
Minkä lupauksen annoin liian kevyesti?
Mikä uskomukseni kaipaa koettelua?
Mistä olen kiitollinen juuri tässä, ilman että lähden minnekään?

Miltä onnistuminen näyttäisi ilman muiden mittareita?
Mitä voisin tehdä puolet kevyemmin?
Ketä voisin pyytää neuvomaan?
Mikä pitkän ajan haaveeni on edelleen elossa?
Milloin viimeksi lopetin työt hyvällä omallatunnolla?

Mikä sääntö ansaitsisi tulla kyseenalaistetuksi?
Missä pidän etäisyyttä, vaikka kaipaan yhteyttä?
Millaisen tulevaisuuden eteen haluan tehdä jotain?
Mikä tekee minusta erilaisen hyvällä tavalla?
Mitä yhteisöni tarvitsisi, ja mitä voin siitä antaa?

Mikä tunne haluaisi tulla ilmaistuksi luovasti?
Missä sanon kyllä, vaikka tarkoitan ei?
Mitä intuitioni on toistanut jo pitkään?
Mikä auttaa minua palaamaan maan pinnalle?
Kenen seurassa saan olla pehmeä?`),

theme: G(`
Oma ääni kuuluviin
Uusi ensiaskel
Sinun vuorosi
Rohkeasti näkyviin

Rakenna turvaa
Mikä on sen arvoista?
Hyvä riittää
Vaali omaasi

Kysy ja kuuntele
Sanat liikkeelle
Opi jotain pientä
Lähetä se viesti

Kotipesän aika
Lämpöä lähelle
Vahvista pohjaa
Perheen rytmi

Anna leikille tilaa
Sydän edellä
Luova hetki
Näytä lämpösi

Arki kuntoon
Kehon viestit
Yksi tapa kerrallaan
Selkeyttä rutiineihin

Kahdestaan paremmin
Reilu vaihtokauppa
Kuuntele toista puolta
Yhteinen sävel

Pinnan alle
Rehellisyyden hetki
Uudistumisen paikka
Selvitä keskeneräinen

Uusi näkökulma
Suunta kauas
Opiskele ja tutki
Anna maailman yllättää

Tavoite näkyviin
Vastuu ja suunta
Työn hedelmät
Rakenna mainettasi

Porukalla eteenpäin
Toiveet ääneen
Löydä omasi joukko
Katse tulevaan

Hiljaisuuden voima
Lataa akut
Anna asian kypsyä
Sulje ovi hetkeksi`),

house: G(`
Tapasi astua huoneeseen vaikuttaa nyt tavallista enemmän.
Peilistä katsoo ihminen, joka saa päivittää kuvaa itsestään.
Oma jaksaminen on koko muun toiminnan lähtökohta.

Pieni katsaus tuloihin ja menoihin voi tuoda mielenrauhaa.
Taidoillasi on arvoa, jota ehkä aliarvioit.
Mieti, mihin omistamasi tavarat ja aikasi oikeasti menevät.

Lähiympäristöstä löytyy tietoa, jota olet etsinyt kauempaa.
Yksi selventävä kysymys voi estää pitkän väärinkäsityksen.
Kirjoittaminen, lukeminen tai pieni kurssi virkistää mieltä.

Kodin nurkka, jota olet vältellyt, odottaa vuoroaan.
Suvun tai perheen asia voi kaivata lempeää otetta.
Se, missä lepäät, vaikuttaa siihen, mitä jaksat.

Harrastus, jonka jätit tauolle, voi kutsua takaisin.
Flirtti, leikki ja nauru kuuluvat nyt asiaan.
Tee jotain, jossa tulos ei ratkaise.

Unirytmi, ruoka ja liike ansaitsevat pienen tarkistuksen.
Työpäivän järjestys voi ratkaista enemmän kuin ahkeruus.
Pieni huoltotyö nyt säästää suuremmalta vaivalta.

Toisen ihmisen näkökulma voi toimia peilinä.
Sopimus tai yhteinen suunnitelma kannattaa käydä läpi ääneen.
Läheisessä suhteessa pienet eleet painavat paljon.

Yhteiset rahat, lainat tai vastuut kaipaavat selkeyttä.
Jokin vaihe lähenee loppuaan ja tekee tilaa seuraavalle.
Syvä keskustelu on mahdollinen, kun molemmat uskaltavat.

Totuttu reitti voi vaihtua, ja se avaa silmät.
Eri tavalla ajatteleva ihminen voi opettaa paljon.
Pidemmän matkan tai opintojen suunnittelu tuntuu nyt innostavalta.

Työsi jälki puhuu puolestasi, kun annat sen näkyä.
Esimies, asiakas tai muu vaikuttaja saattaa huomata panoksesi.
Mieti, mihin suuntaan haluat urasi kulkevan seuraavaksi.

Vanha ystävä tai uusi ryhmä voi antaa tuulta purjeisiin.
Yhteinen hanke etenee, kun jokainen saa oman roolinsa.
Tulevaisuuden toive kirkastuu, kun puhut siitä.

Mielen taustalla pyörivä asia selkenee rauhassa.
Luopuminen yhdestä menosta voi olla paras päätös.
Unet ja hiljaiset hetket kantavat nyt viestejä.`),

planet: G(`
Auringon valo osuu kohtaan, jossa voit näyttää, kuka olet.
Aurinko lisää elinvoimaa sinne, minne suuntaat huomiosi.
Auringon kulku nostaa esiin asian, joka kaipaa sydäntäsi mukaan.

Kuu liikkuu nopeasti: sama asia voi tuntua huomenna jo toiselta.
Kuu herkistää vaistot ja paljastaa, missä kaipaat turvaa.
Kuun valossa pienet tunnelman muutokset kertovat paljon.

Merkurius tuo viestejä, kysymyksiä ja uusia yhteyksiä.
Merkurius auttaa järjestämään ajatukset, kunhan et ahnehdi liikaa kerralla.
Merkuriuksen liike suosii neuvottelua ja tarkkaa lukemista.

Venus houkuttelee hidastamaan kauniin asian äärelle.
Venus lisää sovinnollisuutta ja halua olla lähellä.
Venuksen kautta näet selvemmin, mistä todella pidät.

Mars sytyttää tekemisen halun, ja liike purkaa ylimääräisen kiihkon.
Mars antaa rohkeutta tarttua asiaan, jota olet siirtänyt.
Marsin energia voi nostaa kierroksia; hengähdä ennen vastaamista.

Jupiter suurentaa sen, mihin se koskee, joten valitse viisaasti.
Jupiter tuo toiveikkuutta ja kannustaa ajattelemaan isommin.
Jupiterin vaikutus ruokkii oppimista ja anteliaisuutta.

Saturnus pyytää rakentamaan kestävästi, vaikka se veisi aikaa.
Saturnus näyttää, missä tarvitaan rajaa, aikataulua tai päätöstä.
Saturnuksen opetus avautuu toistamalla, ei kiirehtimällä.`),

moon: G(`
Uudenkuun hämärässä siemen saa itää rauhassa; kaikkea ei tarvitse vielä kertoa.
Uusikuu avaa uuden kierron. Mitä haluat sen aikana oppia?
Kirjaa uudenkuun aikaan yksi toive ja yksi teko sen eteen.

Kasvava sirppi kannustaa kokeilemaan, vaikka suunnitelma on vielä luonnos.
Kuun alkaessa kasvaa pienikin liike kerryttää vauhtia.
Nyt kannattaa kerätä tietoa, apua ja välineitä.

Ensimmäisen neljänneksen jännite pyytää valitsemaan suunnan.
Jos jokin hankaa, säädä keinoa ennen kuin luovut tavoitteesta.
Puolikuu suosii tekoja: yksi päätös vie eteenpäin.

Kuun pullistuessa kohti täyttä viimeistely palkitsee.
Pyydä palautetta nyt, kun muutoksia ehtii vielä tehdä.
Odotus tiivistyy; pidä rytmi tasaisena loppusuoralla.

Täysikuu voimistaa tunteita, joten anna suurten reaktioiden laskeutua.
Täydenkuun valossa näet, mikä on kantanut hedelmää.
Jokin huipentuu. Juhli sitä ennen kuin ryntäät seuraavaan.

Täyden kuun jälkeen on hyvä sulatella, mitä paljastui.
Vähenevä kuu suosii opettamista, auttamista ja kiittämistä.
Karsi suunnitelmasta se, mikä ei enää tunnu tarpeelliselta.

Viimeinen neljännes on siivouksen paikka, kaapeissa ja kalenterissa.
Anna anteeksi pieni asia, joka on vienyt turhaan tilaa.
Arvioi rehellisesti, mikä ansaitsee jatkon.

Kuun hiipuessa saa tehdä vähemmän ilman selityksiä.
Päätä keskeneräinen asia ennen uuden aloittamista.
Hiljentyminen valmistaa maaperää seuraavalle alulle.`),

elem: G(`
Taivaan sävy on omassa elementissäsi, joten luontaiset vahvuutesi ovat helposti käytössä.
Nyt saat olla sellainen kuin olet: ympäröivä rytmi tuntuu tutulta.
Tunnelma myötäilee luonnettasi ja antaa lisävirtaa.

Taivaan sävy tukee elementtiäsi; yhteistyö erilaisen mutta sopivan energian kanssa sujuu.
Saat myötätuulta, kun tartut siihen itse.
Ympäristö täydentää sinua sopivasti, joten ota apu vastaan.

Taivaan sävy on sinulle vierasta maaperää, ja juuri siitä voi oppia uutta.
Rytmi ympärilläsi voi poiketa omastasi; jousta hieman, mutta pidä suuntasi.
Pieni hankaus kertoo, missä voit kasvaa mukavuusalueen ulkopuolelle.`),

rulerL: [
  (p, a) => `Hallitsijaplaneettasi ${p} kulkee nyt alueella ”${a}”, joten sen teemat tuntuvat sinussa erityisen vahvoina.`,
  (p, a) => `Merkkisi suunnannäyttäjä ${p} valaisee tällä hetkellä aluetta ”${a}”.`,
  (p, a) => `Seuraa aluetta ”${a}”: siellä liikkuu hallitsijasi ${p}.`
],
rulerR: p => `${p} on perääntymässä, joten tarkista ja viimeistele ennen uuden aloittamista.`,
aspArea: [a => `Sinulla tämä näkyy etenkin alueella ”${a}”.`, a => `Huomaat sen todennäköisimmin täällä: ${a}.`, a => `Sinun kohdallasi näyttämönä on ”${a}”.`],
chg: [
  (p, s, d, a) => `${p} siirtyy ${d} merkkiin ${s}, ja painopiste kääntyy kohti aluetta ”${a}”.`,
  (p, s, d, a) => `Merkkivaihto ${d}: ${p} → ${s}. Sinulla se herättää alueen ”${a}”.`
],

close: L(`
Yksi hyvin tehty asia riittää tälle jaksolle.
Pidä lupaus, jonka annoit itsellesi.
Kiitä jotakuta, joka ei sitä odota.
Anna vastaukselle aikaa saapua.
Valitse se, mikä keventää huomista.
Muutaman minuutin hiljaisuus voi selkeyttää koko tilanteen.
Saat muuttaa mieltäsi, kun saat uutta tietoa.
Aloita helpoimmasta kohdasta ja anna vauhdin kasvaa.
Nauru on tänäänkin hyvä neuvonantaja.
Kerro läheiselle, mitä arvostat hänessä.
Jätä jotain tahallasi huomiseen.
Kysy apua ennen kuin väsyt.
Ulkoilma voi tehdä ihmeitä jumiutuneelle ajatukselle.
Huomaa edistyminen, älä vain puuttuvaa.`),

area: [
  G(`
Älä lue hiljaisuudesta liikaa.
Anna itsellesi ja toiselle väljyyttä.
Pienet väärinymmärrykset ratkeavat kysymällä.

Arkinen huomaavaisuus kantaa pitkälle.
Yhteinen hetki ilman puhelinta tekee hyvää.
Kerro toiveesi selkeästi, älä odota arvaamista.

Uskalla ehdottaa jotain uutta yhdessä.
Vetovoima on koholla; ole avoin.
Sydämellinen viesti saa hyvän vastaanoton.`),
  G(`
Tarkista yksityiskohdat ennen lähettämistä.
Älä lupaa aikataulua, jota et voi pitää.
Hoida perusasiat ja säästä isot väännöt.

Etene listan mukaan, yksi kohta kerrallaan.
Hyvä hetki viimeistellä rästit.
Selkeä viestintä pitää työn liikkeessä.

Ehdota ideaasi nyt.
Vaativampikin tehtävä voi sujua hyvin.
Ota ohjat hankkeessa, joka kiinnostaa.`),
  G(`
Nuku yön yli ennen isompaa hankintaa.
Käy läpi tilaukset, joita et käytä.
Lue sopimuksen ehdot huolella.

Pysy budjetissa ja huomaa pienet säästöt.
Vertaile ennen kuin valitset.
Hyvä hetki päivittää rahasuunnitelma.

Harkittu panostus omaan osaamiseen voi kannattaa.
Neuvottelulle on suotuisa sävy; tarkista silti luvut.
Pitkän ajan suunnitelma saa hyvän alun.`),
  G(`
Lepo on nyt edistymistä.
Vanha kaava voi nousta esiin; kohtaa se lempeästi.
Älä vertaa vauhtiasi muiden vauhtiin.

Kymmenen minuuttia päivässä riittää alkuun.
Kirjaa ylös, mitä olet oppinut.
Toisto vahvistaa sen, minkä olet jo aloittanut.

Tartu oppimismahdollisuuteen.
Oivallus voi syntyä nopeasti; ota se talteen.
Astu pieni askel mukavuusalueen yli.`)
],

adv: G(`
Tee yksi päätös vain itsesi vuoksi.
Huomaa, miten haluat esittäytyä juuri nyt.

Kirjaa ylös, mihin rahaa ja aikaa kuluu.
Anna taidollesi sille kuuluva hinta.

Vastaa viestiin, joka on odottanut.
Kysy ennen kuin oletat.

Varaa ilta kotona olemiseen.
Korjaa tai siivoa yksi pieni asia.

Tee jotain pelkästä tekemisen ilosta.
Näytä kiinnostuksesi avoimesti.

Kevennä yhtä arjen kohtaa.
Pidä tauko ennen kuin on pakko.

Sovi yhteinen aika tärkeälle ihmiselle.
Etsi ratkaisu, jossa molemmat voittavat jotain.

Nimeä asia, jota olet vältellyt.
Selvitä yhteinen vastuu mustaa valkoisella.

Ota selvää aiheesta, joka kutkuttaa.
Suunnittele pieni retki uuteen paikkaan.

Valitse yksi tärkein tavoite.
Kerro onnistumisestasi sille, jonka pitää tietää.

Ota yhteyttä ystävään, jota olet ajatellut.
Liity mukaan tai kutsu muita mukaan.

Jätä kalenteriin tyhjä kohta.
Kirjoita mielen päällä oleva paperille ennen nukkumaan menoa.`),

asp: G(`
voimat yhdistyvät, joten tarkoituksesi kannattaa pitää kirkkaana.
alkaa jakso, jossa nämä kaksi asiaa kulkevat käsi kädessä.

pieni aloite voi avata hyvän yhteistyön.
tuki on tarjolla, kun tartut siihen.

ristiveto näyttää, mikä kaipaa säätöä.
kärsivällisyys auttaa löytämään kolmannen vaihtoehdon.

luontevat taidot pääsevät käyttöön.
virtaus helpottaa; anna sille suunta.

toisen näkemys täydentää omaasi.
etsi keskitie ennen kuin valitset puolen.`)
},

en: {
open: G(`
Your Aries drive is looking for a target; pick one so the force does not scatter.
You are ready to move first, and someone may well follow you.
As an Aries you quickly spot what is stuck, and you can set the pace.
Your directness is a gift when it travels with a little warmth.
Competitiveness wakes easily; try racing yesterday's version of yourself.
A new start needs no grand gesture. One brave message can be enough.

Your Taurus strength shows in not joining every rush.
Your senses are awake: good food, nature or soft music can restore you.
You like to build things properly, and there is room for that now.
Change need not threaten what is familiar. Keep the roots and grow a new branch.
Your patience is starting to show results, even if progress felt slow.
Ask what truly brings safety and what only looks safe.

Gemini curiosity opens a door others walk past.
You have many tabs open. Close a few and the important one loads faster.
You can find words for a moment where others are still searching.
A sentence overheard by chance could give you a whole new idea.
Variety refreshes, yet finishing one thing would feel especially good now.
Small talk can turn deep if you ask one more question.

Your Cancer instinct is sharp; still, separate your worry from someone else's mood.
You long for a nest where unfinished is fine, and small things can build it.
You remember the details that make someone feel seen.
A shell protects, but good things can also come in through the gap.
An old memory may surface and show what you need now.
Your care is precious. Save a share of it for yourself.

Leo warmth is catching: the way you greet people can change a room.
You may be seen without earning it through performance first.
You lead best when you let others shine too.
A creative spark wants play, not a perfect result.
Pride can protect or block. Asking for help takes nothing from you.
Your heart knows what truly excites it. Let it speak.

Your Virgo eye can spot a solution that has been right in front of you.
Not everything needs fixing at once; choose what really matters.
Before helping, ask whether the other person wants advice or an ear.
Order around you can make surprising room for your thoughts.
A draft you share may be more useful than one polished in hiding.
Your body sets the tempo. An early pause prevents a longer stop.

Libra's gift for seeing both sides is valuable, as long as you also choose.
Beauty calms you: a small change in your surroundings can shift your mood.
You build bridges, but you do not have to live on them.
Fairness begins by counting your own needs too.
Good company can move a thought that would not budge alone.
A kind no may protect a bond better than a reluctant yes.

Your Scorpio gaze goes deep; lift it to lighter things now and then.
Something in you is ready to renew once the old skin is allowed to fall.
You sense what is left unsaid. Ask before you conclude.
Your passion is fuel. Choose carefully which engine gets it.
Trust grows from small promises kept, not from watching closely.
Quiet determination takes you further now than a dramatic gesture.

Your Sagittarius arrow wants a mark; one clear direction enriches the adventure.
Your mind is hungry: a new topic, route or person can light it up.
You see the big picture. Glance at the small print as well.
Your optimism lifts others, especially when you promise only what you will keep.
Freedom can also come from finishing what you started.
Your honesty lands best when you leave time for a reply.

Capricorn stamina shows: mountains are climbed step by step, and you are on the way.
Your goal deserves a plan with room for recovery.
Responsibility comes naturally to you. Check which parts are truly yours.
Your dry humour lightens things at just the right moment.
Success feels better when shared.
An old commitment may need updating to serve who you are now.

An Aquarius insight may sound odd at first; explain it with one example.
You need room to think on your own terms, and that is fine.
You see what could work better in your community. Start with a small trial.
An unexpected acquaintance may bring the missing piece to your idea.
Independence and closeness fit in one day when you say what you need.
The future fascinates, yet something in the present wants attention too.

Your Pisces imagination is flowing; catch the best image before it fades.
Your sensitivity picks up moods. Take quiet time to rinse them away.
You often understand without words, but others may still need them.
A dream takes shape when you give it a date and a first step.
Gentleness and a clear boundary are not opposites.
Art, water or silence can help you find your direction again.`),

ques: G(`
What would excite me even if nobody else cared?
Where could I let someone else go first?
Which thing I started do I really want to finish?
What is my irritation trying to show me?
When did I last do something for the first time?

Which change scares me although it could do me good?
What can I enjoy today for free?
What have I valued too little?
Where has persistence turned into being stuck?
What lets my body relax?

What did I learn lately that surprised me?
When did I last listen to the end without interrupting?
Which message have I not sent?
Which curiosity of mine deserves a deeper dive?
What would I say if I did not have to be clever?

Which feeling today is mine and which is borrowed?
Where am I completely safe?
What would I ask for if I knew it would be given kindly?
Which past thing could I now let go?
What kind of care would feel good now?

What am I truly proud of, even if it does not show?
Whose success could I celebrate wholeheartedly?
Where am I performing more than being?
What makes me laugh until it hurts?
Where do I want to spend my courage?

What is already finished although I want to polish it?
What could I hand over to someone else?
What would I tell a friend who demanded this much of themselves?
Which everyday detail brings me joy?
Where could imperfection be a relief?

Whose approval am I waiting for, and do I need it?
What would make this fair for me too?
Where has beauty slipped out of my days?
Which disagreement could I raise calmly?
What would I choose if no one asked for reasons?

What has changed in me lately?
Where am I trying to control the uncontrollable?
What would forgiveness look like, including for myself?
Which hidden wish needs daylight?
What do I want to give my whole heart to?

What would I like to understand better about the world?
Which nearby place have I never explored?
Which promise did I make too lightly?
Which belief of mine needs testing?
What am I grateful for right here, without going anywhere?

What would success look like without other people's measures?
What could I do half as heavily?
Whom could I ask for advice?
Which long-held dream is still alive?
When did I last stop working with a clear conscience?

Which rule deserves to be questioned?
Where do I keep distance although I long for contact?
What kind of future do I want to work for?
What makes me different in a good way?
What does my community need that I can offer?

Which feeling wants to be expressed creatively?
Where do I say yes and mean no?
What has my intuition been repeating?
What helps me come back down to earth?
With whom may I be soft?`),

theme: G(`
Let your voice be heard
A new first step
Your turn
Be boldly visible

Build security
What is it worth?
Good is enough
Tend what is yours

Ask and listen
Set words in motion
Learn one small thing
Send that message

Time for the nest
Warmth close by
Strengthen the base
Family rhythm

Make room for play
Heart first
A creative moment
Show your warmth

Sort the everyday
Body signals
One habit at a time
Clearer routines

Better as two
A fair exchange
Hear the other side
Common ground

Below the surface
A moment of honesty
Room to renew
Settle the unfinished

A new angle
Look into the distance
Study and explore
Let the world surprise you

Make the goal visible
Duty and direction
Fruits of your work
Build your name

Forward together
Say your hopes
Find your people
Eyes on the future

The power of quiet
Recharge
Let it ripen
Close the door awhile`),

house: G(`
The way you enter a room counts more than usual.
You may update the picture you hold of yourself.
Your own energy is the starting point for everything else.

A quick look at income and spending can bring peace of mind.
Your skills are worth more than you may assume.
Consider where your things and your time actually go.

Something you sought far away may be found close by.
One clarifying question can prevent a long misunderstanding.
Writing, reading or a short course refreshes your mind.

The corner of home you have avoided is waiting its turn.
A family matter may need a gentle touch.
Where you rest shapes what you can manage.

A paused hobby may call you back.
Flirting, play and laughter belong here now.
Do something where the result does not matter.

Sleep, food and movement deserve a small check.
The order of your workday may matter more than effort.
A little maintenance now saves bigger trouble.

Another person's view can act as a mirror.
Talk an agreement or shared plan through aloud.
In close bonds, small gestures weigh a lot.

Shared money, loans or duties call for clarity.
A phase is nearing its end and making room.
A deep talk is possible when both dare.

A change of usual route can open your eyes.
Someone who thinks differently can teach you much.
Planning a longer trip or studies feels inspiring.

Your work speaks for you when you let it be seen.
Someone influential may notice your contribution.
Think about where you want your career to go next.

An old friend or new group can fill your sails.
A joint project moves when everyone has a role.
A hope for the future sharpens when you talk about it.

What hums in the background clears in peace.
Dropping one plan may be the best decision.
Dreams and quiet moments carry messages now.`),

planet: G(`
Sunlight falls where you can show who you are.
The Sun adds vitality wherever you place your attention.
The Sun raises a matter that needs your heart in it.

The Moon moves fast: the same thing may feel different tomorrow.
The Moon sharpens instinct and shows where you want safety.
Under the Moon, small shifts of mood say a lot.

Mercury brings messages, questions and new links.
Mercury helps sort thoughts if you do not take on too many.
Mercury favours negotiation and careful reading.

Venus tempts you to linger over something lovely.
Venus raises goodwill and the wish to be close.
Venus shows more clearly what you really like.

Mars sparks action, and movement releases extra heat.
Mars lends courage for the task you postponed.
Mars can raise the temperature; breathe before replying.

Jupiter enlarges what it touches, so choose wisely.
Jupiter brings hope and invites bigger thinking.
Jupiter feeds learning and generosity.

Saturn asks you to build to last, even if slowly.
Saturn shows where a limit, schedule or decision is needed.
Saturn's lesson opens through repetition, not hurry.`),

moon: G(`
In the dark of the New Moon a seed may sprout unannounced.
The New Moon opens a cycle. What do you want to learn in it?
Write down one wish and one action for it.

The young crescent invites trying while the plan is still a sketch.
As the Moon grows, even small motion gathers speed.
Gather information, help and tools now.

First-quarter tension asks you to pick a direction.
If something rubs, change the method before dropping the goal.
The half Moon favours action: one decision moves you on.

As the Moon swells, finishing touches pay off.
Ask for feedback while there is time to adjust.
Anticipation builds; keep a steady rhythm.

The Full Moon amplifies feeling, so let big reactions settle.
In full light you see what has borne fruit.
Something peaks. Celebrate before rushing on.

After the full light, digest what was revealed.
The waning Moon favours teaching, helping and thanking.
Trim from the plan what no longer feels needed.

The last quarter is for clearing cupboards and calendars.
Forgive a small thing that has taken up space.
Judge honestly what deserves to continue.

As the Moon fades you may do less without explaining.
Close an open matter before starting another.
Stillness prepares the ground for the next start.`),

elem: G(`
The sky is in your own element, so natural strengths come easily.
You can simply be yourself: the rhythm around you feels familiar.
The mood matches your nature and adds energy.

The sky supports your element; a different but fitting energy cooperates.
There is a tailwind if you raise the sail.
Your surroundings complement you, so accept the help.

The sky is unfamiliar ground for you, which is where new learning lives.
The pace around you may differ from yours; bend a little, keep your course.
A little friction shows where you can grow.`),

rulerL: [
  (p, a) => `Your ruling planet ${p} is moving through “${a}”, so its themes feel especially strong.`,
  (p, a) => `${p}, guide of your sign, is lighting up “${a}”.`,
  (p, a) => `Watch the area of “${a}”: your ruler ${p} is there.`
],
rulerR: p => `${p} is retrograde, so check and finish before starting anew.`,
aspArea: [a => `For you this shows mostly in “${a}”.`, a => `You are likeliest to notice it around ${a}.`, a => `In your chart the stage is “${a}”.`],
chg: [
  (p, s, d, a) => `${p} enters ${s} on ${d}, turning the focus toward “${a}”.`,
  (p, s, d, a) => `A change of sign on ${d}: ${p} → ${s}. For you it wakes “${a}”.`
],

close: L(`
One thing done well is enough for now.
Keep a promise you made to yourself.
Thank someone who does not expect it.
Give the answer time to arrive.
Choose what makes tomorrow lighter.
A few quiet minutes can clear the whole picture.
You may change your mind when you learn something new.
Start with the easiest part and let momentum grow.
Laughter is still a good adviser.
Tell someone close what you value in them.
Leave something for tomorrow on purpose.
Ask for help before you tire.
Fresh air can loosen a stuck thought.
Notice progress, not only what is missing.`),

area: [
  G(`
Do not read too much into silence.
Give yourself and the other some room.
Small mix-ups clear up with a question.

Everyday consideration goes a long way.
Time together without phones does good.
State your wishes instead of hoping they are guessed.

Suggest something new to do together.
Attraction is up; stay open.
A heartfelt message is well received.`),
  G(`
Check details before sending.
Do not promise a schedule you cannot keep.
Handle basics and save big battles.

Work down the list one item at a time.
A good moment to clear the backlog.
Clear communication keeps things moving.

Pitch your idea now.
Even a demanding task may go well.
Take the lead where you are interested.`),
  G(`
Sleep on any bigger purchase.
Review subscriptions you do not use.
Read the terms carefully.

Stick to the budget and enjoy small savings.
Compare before choosing.
A good time to refresh your money plan.

A considered investment in your skills may pay off.
The tone favours negotiation; still check the numbers.
A long-term plan gets a good start.`),
  G(`
Rest is progress now.
An old pattern may surface; meet it gently.
Do not compare your pace with others.

Ten minutes a day is enough to begin.
Write down what you have learned.
Repetition strengthens what you started.

Seize a chance to learn.
An insight may come quickly; capture it.
Take a small step past your comfort zone.`)
],

adv: G(`
Make one decision purely for yourself.
Notice how you want to come across right now.

Note where money and time go.
Give your skill its proper price.

Answer the message that has been waiting.
Ask before assuming.

Reserve an evening at home.
Fix or tidy one small thing.

Do something for the pure joy of it.
Show your interest openly.

Lighten one part of your routine.
Take a break before you have to.

Set a time with someone important.
Look for a solution where both gain.

Name the thing you have avoided.
Put shared duties down in writing.

Look into a subject that intrigues you.
Plan a small outing somewhere new.

Pick the one goal that matters most.
Tell the right person about your success.

Contact a friend you have been thinking of.
Join in or invite others.

Leave a blank space in the calendar.
Write what is on your mind before sleep.`),

asp: G(`
their forces combine, so keep your intention clear.
a stretch begins where the two travel together.

a small initiative can open good cooperation.
support is there when you take it.

the cross-pull shows what needs adjusting.
patience helps you find a third option.

natural talents find use.
the flow makes things easier; give it a direction.

another view completes yours.
find the middle before taking a side.`)
}
};
})(typeof window !== "undefined" ? window : globalThis);
