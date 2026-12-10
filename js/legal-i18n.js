(() => {
  const body = document.getElementById("legal-body");
  if (!body) return;

  const english = body.innerHTML;
  const page = body.dataset.legalPage;

  const ro = {
    terms: `
      <a href="index.html" class="back-link">← Înapoi la LowRange Labs</a>
      <p class="eyebrow">Legal · Outroads</p>
      <h1>Termeni și condiții</h1>
      <p class="legal-meta">Ultima actualizare: 29 septembrie 2026 · Acest document este disponibil în limba română și în limba engleză.</p>

      <p>Prezentul document („Termenii”) reglementează accesul și utilizarea aplicației mobile Outroads („Aplicația”) și a oricărui website asociat (împreună, „Serviciul”), operat de LowRange Labs („noi”, „nouă”, „al nostru”). LowRange Labs poate fi contactat la <a href="mailto:lowrangelabs@gmail.com">lowrangelabs@gmail.com</a>.</p>
      <p>Prin descărcarea, instalarea sau utilizarea Aplicației, accepți să respecți acești Termeni. Dacă nu ești de acord, nu utiliza Serviciul.</p>

      <h2>1. Despre Serviciu</h2>
      <p>Outroads este o aplicație de navigație în aer liber pentru iOS și Android, care utilizează hărți și stiluri de hartă online, straturi tematice de la terți, locuri salvate și trasee GPX importate de utilizatori. Outroads este un instrument de orientare și nu înlocuiește judecata, pregătirea și experiența ta atunci când călătorești în natură.</p>

      <h2>2. Eligibilitate</h2>
      <p>Trebuie să ai cel puțin 16 ani sau vârsta consimțământului digital din țara ta, dacă aceasta este mai mare, pentru a utiliza Serviciul. Dacă utilizezi Serviciul în numele unui minor, ești responsabil pentru respectarea acestor Termeni de către acesta.</p>

      <h2>3. Licența de utilizare a Aplicației</h2>
      <p>Sub rezerva respectării acestor Termeni, îți acordăm o licență limitată, personală, neexclusivă, netransmisibilă și revocabilă pentru a descărca și utiliza Aplicația pe dispozitivele pe care le deții sau le controlezi, în scop personal și necomercial.</p>
      <p>Aplicația este un software proprietar, protejat prin drepturi de autor. Cu excepția licenței de mai sus, nu îți sunt acordate drepturi asupra codului sursă, designului sau tehnologiei de bază. Nu poți copia, modifica, decompila, face inginerie inversă, distribui, sublicenția sau crea opere derivate din Aplicație, integral sau parțial, fără acordul nostru scris prealabil.</p>

      <h2>4. Utilizare acceptabilă</h2>
      <p>Accepți să nu:</p>
      <ul>
        <li>utilizezi Serviciul în scopuri ilegale sau cu încălcarea oricărei legi ori reglementări aplicabile, inclusiv prin pătrunderea pe proprietăți private sau în zone cu acces restricționat ori interzis;</li>
        <li>interferezi cu Serviciul, să îl perturbi sau să încerci să obții acces neautorizat la acesta, la serverele sale ori la rețelele conectate;</li>
        <li>utilizezi mijloace automatizate (boți, instrumente de scraping sau crawlere) pentru a accesa ori extrage date din Serviciu fără acordul nostru scris prealabil;</li>
        <li>denaturezi informațiile despre hărți, trasee sau siguranță din Serviciu ori să încarci conținut ilegal, dăunător sau care încalcă drepturile altora;</li>
        <li>eludezi restricțiile privind hărțile offline, licențierea sau accesul, implementate în Aplicație.</li>
      </ul>
      <p>Putem suspenda sau înceta accesul tău la Serviciu dacă avem motive rezonabile să credem că ai încălcat acești Termeni.</p>

      <h2>5. Date cartografice și date de la terți</h2>
      <p>MapLibre Native este SDK-ul de randare folosit pentru afișarea hărții în Aplicație; acesta este motorul hărții, nu un furnizor de date cartografice. OpenFreeMap găzduiește stilurile hărții de bază online și dalele vectoriale, ale căror date cartografice se bazează pe OpenStreetMap și schema OpenMapTiles. Agenția Europeană de Mediu (EEA) furnizează straturile pentru ariile protejate Natura 2000 și pentru apele din Directiva-cadru privind apa (WFD). Locurile de campare provin din date OpenStreetMap interogate prin Overpass. Datele Natural Earth furnizează relieful umbrit la niveluri mici de zoom în stilul Liberty.</p>
      <p>Datele de la terți sunt furnizate de sursele respective și pot fi incomplete, depășite sau inexacte. Starea traseelor, limitele ariilor protejate, informațiile despre locurile de campare și datele similare pot să nu reflecte condițiile reale, închiderile sezoniere, limitele proprietăților private sau restricțiile locale. Seturile de date ale terților sunt supuse propriilor licențe și condiții de atribuire.</p>
      <p>Atribuirea hărții este: <strong>„OpenFreeMap © OpenMapTiles Data from OpenStreetMap”</strong>. MapLibre Native este menționat separat ca SDK de randare.</p>

      <h2>6. Importuri GPX și conținutul utilizatorului</h2>
      <p>Aplicația îți permite să imporți propriile fișiere cu trasee GPX pentru a le afișa pe hartă. Orice fișiere imporți rămân responsabilitatea ta. Declari că ai dreptul de a utiliza și importa fișierele încărcate și că acest lucru nu încalcă drepturile unei terțe părți. Traseele importate sunt procesate și stocate local pe dispozitivul tău, iar noi nu le verificăm conținutul, exactitatea sau siguranța.</p>

      <h2>7. Hărți offline</h2>
      <p>Aplicația îți permite să descarci date și hărți tematice pentru utilizare offline. Hărțile offline sunt oferite pentru comoditate și, la fel ca toate datele cartografice din Serviciu, pot deveni depășite și sunt supuse limitărilor de exactitate descrise în Secțiunea 5. Ești responsabil să menții descărcările offline actualizate și să verifici informațiile importante prin surse oficiale înainte de a te baza pe ele pe teren.</p>

      <h2>8. Conturi</h2>
      <p>În prezent, Serviciul nu necesită un cont de utilizator. Dacă vom introduce conturi în viitor, termenii suplimentari privind înregistrarea, datele de autentificare și securitatea contului îți vor fi prezentați la acel moment.</p>

      <h2>9. Funcții plătite în viitor</h2>
      <p>În prezent, Serviciul este oferit gratuit. În viitor, putem introduce funcții plătite, abonamente sau achiziții în aplicație (de exemplu, hărți tematice premium ori spațiu offline extins). Dacă vom face acest lucru, prețurile, condițiile de facturare, reînnoire și anulare și politica de rambursare aplicabile vor fi comunicate înainte de achiziție și, după caz, procesate prin Apple App Store sau Google Play, conform condițiilor acestora. Acești Termeni vor fi actualizați înainte de introducerea oricăror funcții plătite.</p>

      <h2>10. Activități în aer liber — asumarea riscurilor</h2>
      <p><strong>Activitățile în aer liber și cele montane implică riscuri inerente, inclusiv, fără limitare, pericole ale terenului, vreme nefavorabilă, animale sălbatice, distanța față de ajutor, erori de orientare și vătămări corporale sau deces.</strong> Prin utilizarea Serviciului pentru planificarea sau sprijinirea activităților în aer liber, recunoști și accepți că:</p>
      <ul>
        <li>ești singurul responsabil pentru evaluarea condiției fizice, abilităților, echipamentului și pregătirii tale;</li>
        <li>nu te vei baza exclusiv pe Aplicație pentru decizii de orientare, siguranță sau planificare și vei avea asupra ta mijloace alternative de orientare, provizii și echipament de siguranță adecvat;</li>
        <li>îți asumi întreaga responsabilitate pentru siguranța ta și a oricărei persoane aflate în grija ta și pentru respectarea legilor locale, a permiselor și a regulilor ariilor protejate;</li>
        <li>LowRange Labs nu organizează, supraveghează și nu recomandă oficial nicio activitate pe care o desfășori folosind informații din Serviciu.</li>
      </ul>
      <p>În măsura maximă permisă de lege, LowRange Labs nu răspunde pentru vătămări, decese, pierderi sau prejudicii rezultate din ori legate de utilizarea Serviciului în contextul activităților în aer liber, inclusiv atunci când acestea sunt cauzate, integral sau parțial, de date cartografice sau despre trasee inexacte, incomplete ori depășite.</p>

      <h2>11. Excluderea garanțiilor</h2>
      <p>SERVICIUL ESTE FURNIZAT „CA ATARE” ȘI „AȘA CUM ESTE DISPONIBIL”, FĂRĂ GARANȚII DE NICIUN FEL, EXPRESE SAU IMPLICITE, INCLUSIV, FĂRĂ LIMITARE, GARANȚII DE VANDABILITATE, POTRIVIRE PENTRU UN ANUMIT SCOP, EXACTITATE SAU NEÎNCĂLCARE A DREPTURILOR. NU GARANTĂM CĂ SERVICIUL VA FI NEÎNTRERUPT, FĂRĂ ERORI SAU SIGUR ORI CĂ DATELE DESPRE HĂRȚI, TRASEE SAU LOCAȚIE VOR FI EXACTE SAU ACTUALE.</p>

      <h2>12. Limitarea răspunderii</h2>
      <p>ÎN MĂSURA MAXIMĂ PERMISĂ DE LEGEA APLICABILĂ, LOWRANGE LABS ȘI FUNCȚIONARII, ANGAJAȚII ȘI CONTRACTORII SĂI NU VOR FI RĂSPUNZĂTORI PENTRU NICIUN PREJUDICIU INDIRECT, INCIDENTAL, SPECIAL, SUBSECVENT SAU PUNITIV ȘI NICI PENTRU PIERDERI DE DATE, PROFITURI SAU VENITURI REZULTATE DIN SAU LEGATE DE UTILIZAREA SAU IMPOSIBILITATEA DE A UTILIZA SERVICIUL, CHIAR DACĂ AM FOST INFORMAȚI CU PRIVIRE LA POSIBILITATEA UNOR ASTFEL DE PREJUDICII.</p>
      <p>NIMIC DIN ACEȘTI TERMENI NU EXCLUDE SAU LIMITEAZĂ RĂSPUNDEREA CARE NU POATE FI EXCLUSĂ SAU LIMITATĂ POTRIVIT LEGII APLICABILE, INCLUSIV RĂSPUNDEREA PENTRU DECES SAU VĂTĂMARE CORPORALĂ CAUZATĂ DE NEGLIJENȚA GRAVĂ SAU CONDUITA VĂDIT ILICITĂ A NOASTRĂ ORI RĂSPUNDEREA CARE NU POATE FI LIMITATĂ POTRIVIT LEGISLAȚIEI ROMÂNE PRIVIND PROTECȚIA CONSUMATORILOR.</p>
      <p>Atunci când răspunderea nu poate fi exclusă, răspunderea noastră totală pentru Serviciu nu va depăși suma plătită de tine, dacă există, pentru Serviciu în cele douăsprezece (12) luni anterioare reclamației, în măsura maximă permisă de legea aplicabilă.</p>

      <h2>13. Proprietate intelectuală</h2>
      <p>Aplicația, inclusiv software-ul, designul, elementele de branding și conținutul original (cu excepția datelor cartografice furnizate de terți și a conținutului importat de tine), este proprietatea LowRange Labs și este protejată de legislația privind drepturile de autor și alte drepturi de proprietate intelectuală. Acești Termeni reglementează și utilizarea software-ului de bază. Toate drepturile care nu îți sunt acordate în mod expres sunt rezervate.</p>

      <h2>14. Confidențialitate</h2>
      <p>Modul în care gestionăm datele cu caracter personal este descris în <a href="privacy.html">Politica de confidențialitate</a>. Te rugăm să consulți această politică înainte de a utiliza Serviciul.</p>

      <h2>15. Modificarea Serviciului sau a Termenilor</h2>
      <p>Putem modifica, suspenda sau întrerupe Serviciul sau orice parte a acestuia în orice moment, fără răspundere față de tine. Putem actualiza acești Termeni periodic. Dacă facem modificări importante, vom oferi o notificare rezonabilă. Continuarea utilizării Serviciului după intrarea în vigoare a modificărilor constituie acceptarea Termenilor revizuiți.</p>

      <h2>16. Încetare</h2>
      <p>Putem suspenda sau înceta accesul tău la Serviciu în orice moment, cu sau fără motiv ori notificare, inclusiv pentru încălcarea acestor Termeni. Poți înceta utilizarea Serviciului în orice moment prin dezinstalarea Aplicației.</p>

      <h2>17. Legea aplicabilă și litigii</h2>
      <p>Acești Termeni sunt guvernați de legile României, fără a ține cont de principiile privind conflictul de legi. Orice litigiu rezultat din sau legat de acești Termeni ori de Serviciu va fi supus jurisdicției exclusive a instanțelor competente din România, cu excepția cazului în care normele obligatorii de protecție a consumatorilor din țara ta de reședință îți permit să inițiezi proceduri în altă parte.</p>

      <h2>18. Diverse</h2>
      <p>Dacă o prevedere a acestor Termeni este considerată neexecutorie, celelalte prevederi vor rămâne pe deplin în vigoare. Neaplicarea unei prevederi de către noi nu reprezintă o renunțare la aceasta. Acești Termeni reprezintă acordul integral dintre tine și LowRange Labs cu privire la Serviciu și înlocuiesc orice acorduri anterioare privind acest subiect.</p>

      <h2>19. Contact</h2>
      <p>Întrebările despre acești Termeni pot fi trimise la <a href="mailto:lowrangelabs@gmail.com">lowrangelabs@gmail.com</a>.</p>
    `,
    "terms-rest": `
      <a href="rest.html" class="back-link">← Înapoi la Rest</a><p class="eyebrow">Legal · Rest: Slow down. Do nothing.</p><h1>Termeni și condiții</h1><p class="legal-meta">Data intrării în vigoare: 22 octombrie 2026 · Disponibil în română și engleză.</p>
      <p>Acești Termeni și condiții („Termenii”) reglementează utilizarea aplicației mobile „Rest: Slow down. Do nothing.” („Rest” sau „Aplicația”), publicată de LowRange Labs („noi”). Ne poți contacta la <a href="mailto:lowrangelabs@gmail.com">lowrangelabs@gmail.com</a>. Prin utilizarea Rest, accepți acești Termeni. Dacă nu ești de acord, te rugăm să nu folosești Aplicația.</p>
      <h2>1. Ce oferă Rest: Slow down. Do nothing.</h2><p>Rest oferă pauze cu durată aleasă sau fără limită de timp, un parcurs opțional organizat în etape și o evidență privată a sesiunilor încheiate și a reflecțiilor. Finalizarea unei sesiuni încheie etapa respectivă și toate etapele mai scurte. Dacă te oprești mai devreme, sesiunea se salvează local, dar nu este luată în calcul pentru progresul parcursului sau statisticile sesiunilor încheiate. Aplicația este destinată uzului personal și nu reprezintă îngrijire medicală, terapie sau tratament pentru vreo afecțiune. Nu o folosi în situații în care atenția la ceea ce se întâmplă în jur este necesară pentru siguranță. Poți opri o sesiune oricând ai nevoie.</p>
      <h2>2. Vârsta utilizatorilor</h2><p>Rest nu se adresează copiilor sub 16 ani. Dacă legea aplicabilă impune o vârstă mai mare sau acordul unui părinte pentru utilizare, se aplică acea cerință.</p>
      <h2>3. Achiziție și acces</h2><p>Rest este planificată ca aplicație cu plată unică la descărcare. Prețul, taxele, metoda de plată și eventualele drepturi de rambursare sunt afișate de App Store sau Google Play înainte de achiziție. Achizițiile și rambursările sunt gestionate conform regulilor magazinului relevant și legislației de protecție a consumatorilor. În prezent, Rest nu are abonament sau achiziții în aplicație. Funcțiile se pot schimba prin actualizări; orice modificare semnificativă a modelului de plată va fi comunicată înainte de aplicare.</p>
      <h2>4. Licența și utilizarea permisă</h2><p>Cu respectarea acestor Termeni și a regulilor magazinului aplicabil, îți acordăm o licență limitată, neexclusivă și netransferabilă de a folosi Rest în scop personal, necomercial, pe dispozitivele pe care le deții sau controlezi. Nu ai voie să copiezi, să redistribui, să decompilezi sau să utilizezi abuziv Aplicația, cu excepția situațiilor în care legea permite expres acest lucru.</p>
      <h2>5. Datele tale și dispozitivul</h2><p>Rest nu necesită cont sau permisiunea pentru notificări. Nu utilizează publicitate sau analiză de utilizare. Istoricul sesiunilor, progresul și reflecțiile sunt stocate pe dispozitivul tău. Poți șterge istoricul sesiunilor din Aplicație; dezinstalarea Aplicației poate elimina și datele stocate local. Nu oferim salvare în cloud sau sincronizare între dispozitive pentru aceste date. Versiunile publicate folosesc Firebase Crashlytics pentru a transmite date despre erori și dispozitiv, astfel încât să putem remedia problemele. Consultă <a href="privacy.html">Politica de confidențialitate</a> pentru detalii.</p>
      <h2>6. Disponibilitate și modificări</h2><p>Putem actualiza Rest pentru a îmbunătăți funcțiile, securitatea sau compatibilitatea. Unele funcții pot să nu meargă pe fiecare dispozitiv sau versiune de sistem de operare. Putem modifica sau înceta oferirea Aplicației, cu respectarea drepturilor tale prevăzute de lege. Putem actualiza acești Termeni; data de mai sus indică intrarea în vigoare a versiunii curente. Dacă o modificare îți afectează semnificativ drepturile, îți vom oferi o notificare rezonabilă atunci când este necesar.</p>
      <h2>7. Proprietate intelectuală</h2><p>Software-ul, designul, numele și conținutul original Rest aparțin LowRange Labs sau licențiatorilor săi și sunt protejate de legea aplicabilă. Acești Termeni nu îți transferă dreptul de proprietate asupra lor.</p>
      <h2>8. Răspundere</h2><p>Rest este oferită cu grijă și competență rezonabile. Nu promitem funcționare neîntreruptă, lipsa erorilor sau un anumit rezultat pentru starea ta de bine. În măsura permisă de lege, nu răspundem pentru pierderi indirecte sau consecutive rezultate din utilizarea Aplicației. Nimic din acești Termeni nu exclude sau limitează drepturi ori răspunderi care nu pot fi excluse sau limitate prin lege, inclusiv drepturile obligatorii ale consumatorilor.</p>
      <h2>9. Legea aplicabilă și litigii</h2><p>Acești Termeni sunt guvernați de legea română. Instanțele din România au competență pentru litigii, cu excepția situațiilor în care normele obligatorii de protecție a consumatorilor îți permit să introduci acțiunea în altă parte sau impun aplicarea altei legi. Te rugăm să ne scrii mai întâi pentru a încerca să rezolvăm problema.</p>
      <h2>10. Contact</h2><p>Întrebări despre Rest: Slow down. Do nothing. sau acești Termeni: <a href="mailto:lowrangelabs@gmail.com">lowrangelabs@gmail.com</a>.</p>
    `,
    privacy: `
      <a href="index.html" class="back-link">← Înapoi la LowRange Labs</a>
      <p class="eyebrow">Legal</p>
      <h1>Politica de confidențialitate</h1>
      <p class="legal-meta">Ultima actualizare: 10 decembrie 2026 · Acest document este disponibil în limba română și în limba engleză.</p>
      <p>Această Politică de confidențialitate explică modul în care <strong>LowRange Labs</strong> („noi”, „nouă”, „al nostru”) colectează, utilizează și protejează informațiile atunci când folosești website-urile și aplicațiile noastre, inclusiv <strong>Outroads</strong>, <strong>Rest: Slow down. Do nothing.</strong>, <strong>Photo Location &amp; Data Remover</strong>, <strong>Trail Repair</strong> și orice alte aplicații sau jocuri publicate de noi (fiecare, o „Aplicație”). Politica se aplică tuturor produselor noastre; detaliile specifice fiecărei aplicații sunt prezentate în secțiunea <a href="#apps">Date colectate pentru fiecare aplicație</a>.</p>
      <p>Dacă nu ești de acord cu această politică, te rugăm să nu utilizezi aplicațiile sau website-ul nostru.</p>
      <h2>1. Informațiile pe care le colectăm</h2>
      <p>Datele colectate depind de aplicația utilizată — consultă secțiunea <a href="#apps">Date colectate pentru fiecare aplicație</a> pentru lista exactă. În general, putem colecta:</p>
      <ul>
        <li><strong>Date de localizare.</strong> Atunci când o aplicație oferă funcții de navigație, cartografiere sau localizare, accesăm locația GPS a dispozitivului pentru a furniza funcționalitatea respectivă.</li>
        <li><strong>Informații despre dispozitiv și date despre erori.</strong> Utilizăm <strong>Firebase Crashlytics</strong> (un serviciu Google) pentru a colecta automat informații despre dispozitiv și jurnale de erori atunci când o aplicație se închide neașteptat. Acest lucru ne ajută să diagnosticăm și să remediem problemele.</li>
        <li><strong>Informații de utilizare de bază</strong> furnizate agregat de Apple App Store și Google Play, precum numărul de instalări și de erori.</li>
      </ul>
      <p>Aplicațiile noastre actuale nu necesită crearea unui cont și nu colectăm în mod conștient informații în afara celor descrise aici sau în secțiunea specifică fiecărei aplicații.</p>
      <h2>2. Cum utilizăm informațiile</h2>
      <p>Prelucrăm aceste date în baza interesului nostru legitim de a opera și îmbunătăți aplicațiile (date despre dispozitiv și erori) și pentru a furniza serviciul solicitat (date de localizare, pentru afișarea poziției pe hartă).</p>
      <ul><li>Pentru a furniza și opera funcțiile principale ale aplicației.</li><li>Pentru a diagnostica erori, a remedia probleme și a îmbunătăți stabilitatea și performanța.</li><li>Pentru a respecta obligațiile legale și a aplica termenii noștri.</li></ul>
      <p>Nu vindem datele tale cu caracter personal și nu le utilizăm pentru publicitate de la terți.</p>
      <h2>3. Servicii de la terți</h2>
      <p>Ne bazăm pe următoarele servicii de la terți pentru operarea aplicațiilor:</p>
      <ul><li><strong>Firebase Crashlytics (Google LLC).</strong> Colectează informații despre dispozitiv și jurnale de erori. Consultă <a href="https://firebase.google.com/support/privacy" target="_blank" rel="noopener">politica Firebase privind confidențialitatea și securitatea</a> și <a href="https://policies.google.com/privacy" target="_blank" rel="noopener">Politica de confidențialitate Google</a>.</li><li><strong>OpenFreeMap și date cartografice bazate pe OpenStreetMap.</strong> Outroads poate solicita stiluri de hartă online, dale vectoriale și date cartografice în funcție de zona vizualizată. Aceste solicitări includ adresa IP a dispozitivului și coordonatele zonei vizibile și sunt trimise serviciului cartografic relevant pentru afișarea hărții; nu le asociem cu alte date personale și nu le stocăm pe serverele noastre.</li></ul>
      <p>Putem adăuga sau schimba serviciile de la terți pe măsură ce aplicațiile evoluează; politica va fi actualizată în consecință.</p>
      <h2>4. Partajarea și divulgarea datelor</h2><p>Nu vindem și nu închiriem informațiile tale personale. Partajăm date doar cu furnizorii de servicii enumerați mai sus, în măsura necesară funcționării lor, sau atunci când legea ne obligă, pentru protejarea drepturilor noastre ori în legătură cu un transfer de activitate.</p>
      <h2>5. Păstrarea datelor</h2><p>Păstrăm datele despre erori și diagnostic atât timp cât este necesar pentru diagnosticarea și remedierea problemelor. Datele de localizare utilizate pentru afișarea hărții pe dispozitiv nu sunt transmise sau stocate pe serverele noastre decât dacă se precizează în mod expres în secțiunea unei aplicații. Solicitările de dale de hartă sunt transmise furnizorilor ca parte normală a încărcării hărților.</p>
      <h2>6. Drepturile tale</h2><p>Dacă te afli în Spațiul Economic European, Regatul Unit sau într-o jurisdicție cu legi similare privind protecția datelor, ai dreptul să:</p><ul><li>soliciți accesul la datele personale pe care le deținem;</li><li>soliciți corectarea sau ștergerea datelor;</li><li>te opui anumitor prelucrări sau să soliciți restricționarea lor;</li><li>soliciți portabilitatea datelor, dacă este aplicabil;</li><li>depui o plângere la autoritatea locală de protecție a datelor.</li></ul><p>Pentru exercitarea acestor drepturi, contactează-ne la <a href="mailto:lowrangelabs@gmail.com">lowrangelabs@gmail.com</a>.</p>
      <h2>7. Confidențialitatea copiilor</h2><p>Aplicațiile noastre nu sunt destinate copiilor sub 16 ani sau sub vârsta aplicabilă a consimțământului digital și nu colectăm cu bună știință date personale de la copii sub această vârstă. Dacă ai motive să crezi că un copil ne-a furnizat date personale, contactează-ne pentru a putea lua măsuri de ștergere.</p>
      <h2>8. Securitate</h2><p>Luăm măsuri tehnice și organizatorice rezonabile pentru protejarea informațiilor împotriva accesului neautorizat, modificării sau pierderii. Totuși, nicio metodă de stocare sau transmitere electronică nu este 100% sigură.</p>
      <h2>9. Modificarea politicii</h2><p>Putem actualiza această Politică de confidențialitate periodic. Modificările importante vor fi reflectate prin actualizarea datei „Ultima actualizare”. Îți recomandăm să consulți periodic această pagină.</p>
      <h2>10. Contact</h2><p>Întrebările despre această Politică de confidențialitate sau practicile noastre privind datele pot fi trimise la <a href="mailto:lowrangelabs@gmail.com">lowrangelabs@gmail.com</a>.</p>
      <h2 id="apps">Date colectate pentru fiecare aplicație</h2><ul><li><a href="#outroads">Outroads</a></li><li><a href="#rest">Rest: Slow down. Do nothing.</a></li><li><a href="#photo-cleaner">Photo Location &amp; Data Remover</a></li><li><a href="#trail-repair">Trail Repair</a></li></ul><h3 id="trail-repair">Trail Repair</h3>
<p>Detaliile acestei secțiuni au prioritate față de descrierile generale din politică. Trail Repair parsează, inspectează, repară, editează și convertește documentele GPS local, pe dispozitiv. Aceste documente pot conține coordonate, date de timp, altitudini și alte atribute. Nu operăm un server LowRange Labs pentru încărcarea sau procesarea traseelor. Aplicația actuală nu include conturi, autentificare, reclame sau SDK-uri dedicate de analytics și urmărire și nu solicită acces la poziția GPS curentă, contacte, microfon sau cameră. Android declară permisiunea de internet; accesul la documente este ales de tine prin sistemul de operare.</p>
<ul><li><strong>Documente și stocare.</strong> Fișierele alese din iCloud Drive, Google Drive sau alt furnizor pot fi descărcate de acel serviciu. Editarea operează asupra datelor sesiunii. Exportul folosește destinația aleasă de tine; un fișier existent poate fi suprascris dacă accepți înlocuirea în dialogul sistemului. Alege alt nume sau alt loc pentru a păstra originalul. Pentru recuperarea ultimei sesiuni după repornire, aplicația păstrează pe dispozitiv copii locale ale surselor importate, modificările curente și istoricul Undo/Redo necesar. Sesiunea recuperabilă este exclusă din backupurile automate ale sistemului. Start over șterge sesiunea recuperabilă și modificările nesalvate; fișierele exportate rămân la destinațiile alese. Nu există arhivă online, sincronizare între dispozitive sau istoric permanent de versiuni. Gestionează copiile salvate și copiile din cloud prin aplicațiile sau serviciile respective.</li>
<li><strong>Hartă online.</strong> MapLibre GL JS afișează hărți OpenFreeMap, cu atribuiri pentru OpenMapTiles și contributorii OpenStreetMap. Dispozitivul trimite solicitări direct către infrastructura furnizorului, care primește datele normale de conexiune, inclusiv adresa IP. Solicitările pentru tile-uri pot dezvălui zona vizualizată. Documentul complet nu este încărcat ca fișier către OpenFreeMap; geometria este suprapusă local. Consultă <a href="https://openfreemap.org/privacy/">politica OpenFreeMap</a> pentru prelucrarea și păstrarea datelor de către furnizor. Harta necesită internet și nu permite descărcarea hărților offline.</li>
<li><strong>Altitudine de teren opțională.</strong> Doar când soliciți completarea altitudinii, aplicația descarcă tile-uri de teren <a href="https://mapterhorn.com/">Mapterhorn</a> pentru zonele relevante. Furnizorul primește zonele solicitate și informațiile normale de conexiune, inclusiv IP-ul; documentul complet al traseului nu este încărcat ca fișier. Altitudinile de teren sunt estimări, nu măsurători garantate, și pot fi inexacte sau indisponibile. Verifică previzualizarea înainte de aplicare și păstrează originalul. Accesul și disponibilitatea depind de furnizor. Consultă <a href="https://mapterhorn.com/privacy-policy/">politica Mapterhorn</a> și <a href="https://mapterhorn.com/attribution/">sursele, atribuirile și licențele datelor de teren</a>. Politica furnizorului descrie gestionarea și păstrarea datelor de conexiune; LowRange Labs nu controlează acele jurnale.</li>
<li><strong>Linkuri Google Maps.</strong> Linkurile complete acceptate sunt interpretate local. Extinderea unui link scurt trimite solicitări către Google, care primește linkul și informațiile normale de conexiune. Consultă <a href="https://policies.google.com/privacy">politica Google</a>. Sunt acceptate doar puncte și opriri cu poziții explicite; căutarea automată după nume sau adresă nu este inclusă în această versiune. Importarea opririlor nu reproduce traseul exact din Google Maps.</li>
<li><strong>Rutare opțională.</strong> Doar când soliciți recalcularea, aplicația trimite coordonatele opririlor confirmate către serverul HTTPS compatibil OSRM introdus de tine. Coordonatele sunt incluse în URL și pot apărea în jurnalele operatorului, împreună cu informații de conexiune precum IP-ul. Nu furnizăm un serviciu global de rutare LowRange Labs. Alege un operator ale cărui practici de confidențialitate le accepți; prelucrarea, păstrarea, accesul și costurile depind de acesta.</li>
<li><strong>Magazine și contact.</strong> Apple și Google prelucrează achizițiile și activitatea din magazine conform politicilor proprii. Dacă ne scrii pentru suport sau solicitări privind datele, primim adresa de email și informațiile trimise, le folosim pentru a răspunde și a rezolva cererea și le păstrăm numai cât este necesar acestui scop și obligațiilor legale aplicabile. Evită trimiterea fișierelor de traseu sau a coordonatelor personale dacă nu sunt necesare cererii.</li></ul>
<p>Absența SDK-urilor de urmărire nu împiedică prelucrarea datelor de conexiune de către serviciile externe descrise. Nu deținem o arhivă pe server cu documentele tale pentru a le recupera sau șterge. Pentru solicitări privind datele, contactează <a href="mailto:lowrangelabs@gmail.com">lowrangelabs@gmail.com</a>. Drepturile de mai sus se aplică unde sunt relevante; solicitările pentru date deținute independent de furnizori externi pot fi adresate și acestora.</p>
<h3 id="photo-cleaner">Photo Location &amp; Data Remover</h3><p>Fotografiile și metadatele sunt procesate local pe dispozitiv, inclusiv offline. Aplicația creează copii curate fără să modifice originalele. Nu încărcăm fotografiile pe serverele noastre și nu operăm un backend de procesare. Nu este necesar un cont și aplicația nu conține reclame sau analytics. Dacă alegi să distribui o copie prin altă aplicație sau serviciu, destinația o gestionează conform propriei politici. Aceste detalii specifice au prioritate față de descrierile generale din această politică.</p><h3 id="outroads">Outroads</h3><ul><li><strong>Date de localizare</strong> — utilizate pentru afișarea poziției pe hartă și pentru funcții de orientare în raport cu ariile protejate și traseele. Sunt procesate pe dispozitiv pentru a alimenta afișarea hărții.</li><li><strong>Informații despre dispozitiv și jurnale de erori</strong> — colectate prin Firebase Crashlytics pentru diagnosticarea erorilor și îmbunătățirea stabilității.</li></ul>
      <h3 id="rest">Rest: Slow down. Do nothing.</h3><ul><li><strong>Istoricul sesiunilor, progresul, starea configurării inițiale și reflecțiile</strong> — stocate local pe dispozitiv cu SQLite. Aplicația Rest: Slow down. Do nothing. nu necesită cont și nu trimite acest conținut către serverele noastre. Nu solicită permisiunea pentru notificări și nu utilizează publicitate sau analiză de utilizare. Poți șterge istoricul din Aplicație; dezinstalarea poate elimina și datele locale. Nu există salvare în cloud sau sincronizare între dispozitive.</li><li><strong>Date despre erori și dispozitiv</strong> — versiunile publicate folosesc Firebase Crashlytics pentru a trimite informații de diagnostic, precum rapoarte de eroare și detalii asociate despre dispozitiv sau aplicație, pentru a ne ajuta să identificăm și să remediem problemele. Versiunile de dezvoltare și previzualizare nu trimit rapoarte Crashlytics.</li></ul>
    `
  };

  const apply = (lang) => {
    body.innerHTML = lang === "ro" ? ro[page] : english;
  };

  window.lrlApplyLegalLanguage = apply;
  document.addEventListener("DOMContentLoaded", () => {
    const lang = localStorage.getItem("lrl-lang") === "en" ? "en" : "ro";
    apply(lang);
  });
})();
