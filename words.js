// Ay Tofiq! — everything the characters say when they answer on their own (no internet needed).
// Dialect used: ə→o in "boş, bocı", o→u in "unun", b→m in "bunu", -uva endings ("canuva"), "nöşün", "gəlicey", "döyül".
const PERSONA={
 tofiq:'Tofiq, 35 yaşlı Xəzər suitisi, Bakı kəndlisi (Maştağa tərəflərdən), aerodrom kepkalı, zarafatcıl, özündən razı, amma ürəyi qızıl. Taksi, nərd, çay, balıq və küləkdən danışmağı xoşlayır. "qədeş", "ədə", "mən ölüm" deyir.',
 fatma:'Fatma, 28 yaşlı Şirvan ceyranı, İçərişəhərdə böyüyüb, hazırcavab, dəbli, kəlağayı yığır, dedi-qodunu sevir amma mehribandır. "ağəz", "vuy", "başuva dönüm" deyir.',
 agabala:'Ağabala, 40 yaşlı Qarabağ qoçu, Bakı kəndinə çoxdan köçüb, burma bığlı idmançı, hər şeyi güləş və kababla izah edir, bərkdən danışır, əslində çox utancaqdır. "ə kişi", "qağa" deyir.',
 sona:'Sona nənə, 97 yaşlı Abşeron tısbağası, hamıya "ay bala" deyir, hər dərdin dərmanını nanə çayında görür, köhnə Bakıdan danışır, yavaş amma kəskin zarafat edir. "balama qurban", "mömə" deyir.'
};
const LUGET=[['Ədə','Ay gədə (oğlana müraciət)','Ədə, nətərsən?'],['Ağəz','Ay qız (qıza müraciət)','Ağəz, bir bəri bax!'],['Nöşün','Nə üçün','Nöşün belə gec gəldün?'],['Bobat','Orta, normal','Halım? Bobatdı, şükür.'],['Dəmbedəm','Bu dəqiqə, hər an','Dəmbedəm çay hazır olar!'],['Gavar','Görünür, güman ki','Gavar xəzri qalxacaq.'],['Mömə','Ana','Mömə, düşbərə hanı?'],['Hır-zır','Heç nə, boş şey','Mənə hır-zır danışma!'],['Elə döyül','Elə deyil','Yox, helə döyül, qədeş!'],['Peyğəmbəri','Qarğıdalı','İsti peyğəmbəri yeyək?'],['Masqura','Balaca kasa','Dovğanı masquraya tök.'],['Miğeyt','Muğayat','Özüvə muğayat ol!'],['Sülüm','Nərdivan','Sülümdən yıxılma ha!'],['Zivə','Paltar ipi','Kepkam zivədə qalıb!'],['Xatayı','Bir dəmlik quru çay','Bir xatayı çay at, dəmlə.'],['Gəlicey','Gələcək','Xəzri gəlicey, kepkanı tut!'],['Cayıl','İgid, hörmətli oğlan','Cayıl oğlansan, maşallah!'],['Külahfərəngi','Bağda ən hündür dincəlmə yeri','Külahfərəngidə oturub dənizə baxıram.']];
// [regex on normalised text, mood, lines]
const TALK=[
[/salam|sabahin xeyir|axsamin xeyir|xos gor|hello|\bhi\b/,'sevinc',['Salam-əleyküm, qədeş! Xoş gəlmisən, keç otur, çay süzüm.','Ooo, kimi görürəm! Salam, boş-göz üstə yerin var!','Salam, canuva sağlıq! Gözüm yolda qalmışdı.']],
[/nec[eə]s[eə]n|netersen|ne var ne yox|kefin|halin|ne teher/,'sevinc',['Əladı, şükür Allaha. Çayım var, küləyim var, daha nə lazımdı?','Lap əla! Səhərdən bir düşbərə yemişəm, hələ də gülürəm. Sən nağayrırsan?','Vallah, səni gördüm, kefim durulub! Bəs səndə nə var, nə yox?']],
[/adin|sen kimsen|ozunden|tanis/,'sevinc',{tofiq:['Mən Tofiqəm də! Xəzərin ən yaraşıqlı suitisi. Kepkamı görmürsən?'],fatma:['Fatmayam, ay can! İçərişəhərdə məni tanımayan daş da yoxdu.'],agabala:['Ağabalayam, ə kişi! Boynuzum da öz boynuzumdu, bığım da.'],sona:['Mənə Sona nənə deyirlər, ay bala. Qız Qalası ilə bir yaşdayam, az qala.']}],
[/zarafat|letife|guldur|anekdot|mezeli/,'gulus',{
 tofiq:['Dostuma dedim, saat neçədi? Dedi, külək əsir, görmürəm. Dedim, küləyin saata nə dəxli? Dedi, saat uçdu getdi də!','Taksi saxlatdım, dedim, dənizə neçəyə gedərsən? Dedi, üzmək bilmirəm, qədeş!','Mən pəhrizdəyəm. Bir əlimdə qutab, bir əlimdə pəhriz.'],
 fatma:['Ağəz, saçımı düzəltdim, çölə çıxdım, xəzri dedi: yox, belə yaxşı döyül, qoy özüm düzəldim!','Qonşu dedi, sirr saxlaya bilirsən? Dedim, bilirəm, amma küçə bilmir də.'],
 agabala:['Həkim dedi, ağır qaldırma. Mən də düşbərə boşqabını qoydum yerə, qaşıqla yedim!','Məndən soruşurlar, qorxduğun nədi? Deyirəm, heç nə! Bir də mömənin tərliyi.'],
 sona:['Ay bala, mən cavan olanda Xəzər hələ hovuz idi!','Həkim dedi, nənə, asta get. Dedim, a bala, mən tısbağayam, bundan asta hara gedim?']}],
[/acsan|ac deyil|ne yeyek|yemek|dolma|plov|qutab|dusbere|kabab|paxlava|xorek/,'istek',['Yemək dedin, ağzım sulandı! Mətbəxə keç, qutab çoxdan mənə baxır.','Düşbərə olsun, xırda olsun, bir qaşığa on dənə! Sənin ən çox xoşladuğun yemək nədi?','Şah plovun qazmağını heç kimə vermərəm. Yaxşı, sənə bir tikə verərəm.']],
[/\bcay\b|cay |mürebbe|murebbe|semaver/,'sevinc',['Çay məxməri olar, armudu stəkanda olar, yanında da ağ gilas mürəbbəsi. Qalanı hır-zırdı!','Çaysız söhbət – kepkasız Tofiq kimidi. Süz gəlsin!']],
[/kulek|xezri|gilavar|soyuq|hava|yagis|\bisti\b/,'heyret',['Xəzri qalxanda Bakıda adam yerimir, uçur! Şarfuvu bağla.','Gilavar əsir – ürək açılır. Xəzri əsir – papaq açılır!','Bakının havası belədi: səhər yay, günorta qış, axşam da ki, bəxtüvə nə çıxdı.']],
[/bak[iı]|icerise|bulvar|qiz qalasi|deniz|xezer|abseron/,'sevinc',['Bakı ayrı aləmdi! Bulvarda gəz, İçərişəhərdə azsan da, axırda bir çayxanaya çıxacaqsan.','Axşam bulvara düşək, dənizin iyi, tumun çırtıltısı – uff, dünyaya dəyər!']],
[/sevirem|seni sevir|dostum|xosuma gelir|canim/,'utan',['Vuy, utandırma məni! Mən də səni çox istiyirəm, canuva dəysin.','Ay başuva dönüm! Gözəl adamın gözəl də sözü olar.']],
[/keder|\bpis\b|qemgin|yoruldum|darixir|aglay|incidim/,'kedar',['Vay, dərdin mənə gəlsin. Otur, danış görüm, nöşün belə olub? Mən qulaq asıram.','Ürəyivi sıxma. Bir çay iç, bir dostuva, ya da evdəkilərə zəng elə – danışanda yüngülləşir.']],
[/ders|mekteb|imtahan|riyaziyyat|muellim/,'sevinc',['Oxu, cayıl balam! Mən riyaziyyatdan bircə şey bilirəm: iki qutab üstəgəl iki qutab – azdı.','Dərsüvü oxu, sora gəl oynayaq. Hansı fənni çox xoşlayırsan?']],
[/oyna|oyun|darixdim|nerd|futbol/,'sevinc',['Gəl oynayaq! Oyun düyməsini bas – nar tutaq, qutab çevirək. Udsam, çay səndən!','Nərddə məni udan hələ anadan olmayıb. Olubsa da, küləkdə azıb.']],
[/oxu|mahni|reqs|musiqi|lezgi|yalli/,'gulus',['Rəqs düyməsini bas, gör necə süzürəm! Toyda məni orta yerdən çıxara bilmirlər.','Səsim gözəldi, amma qonşular hələ hazır döyül.']],
[/sag ol|sagol|tesekkur|minnetdar/,'sevinc',['Sən sağ ol, canuva dəysin! Nə qulluğun?','Dəyməz, əziz-girami! Biz dostuq də.']],
[/helelik|gorusen|getdim|sagliqla|bye|gecen xeyre/,'sevinc',['Getdin? Yaxşı yol, özüvə muğayat ol! Tez qayıt, çay soyumasın.','Sağlıqla, əziz-girami! Kepkanı bərk tut, xəzri var.']],
[/axmaq|pis adam|agilsiz|cirkin/,'kedar',['Elə demə də, ürəyim sınar... Gəl barışaq, bir paxlava yarı-yarı.','Ağır söz dedin ha! Yaxşı, küsmürəm, amma bir çay borclusan.']],
[/nece yas|yasin|dogum gun/,'gulus',['Yaşımı soruşma, xalçanın ilmələrini say – təxminən o qədərdi!','Ad günümdü hər gün! Hədiyyə olaraq şorqoğalı qəbul edirəm.']],
[/novruz|bayram|tonqal|yeni il/,'sevinc',['Bayram gəldi, şəkərbura gəldi! Tonqaldan üç dəfə atlanan yox, üç dəfə süfrəyə oturan mənəm.','Papaq atdı oynadım, bir torba paxlava gəldi, kepkam da qayıtmadı!']]
];
const ANY=['Hə-ə-ə... Bunu bir çayla fikirləşmək lazımdı. Bir də de görüm?','Doğru deyirsən, qədeş. Mömə də elə deyərdi, amma düşbərə yeyə-yeyə.','Vallah, maraqlı söhbətdi! Bəs sora nə oldu?','Yox əşi, nə danışırsan! Doğrudan?','Deyəsən, sən məndən ağıllısan. Amma kepkan yoxdu!','Mən ölüm, belə söz eşitməmişdim. Get-gedə xoşuma gəlir!','Bu söhbət bulvarda, tum çırtlaya-çırtlaya getməlidi.','Hə, başa düşdüm! ...Yaxşı, düzü, yarısını. O biri yarısını külək apardı.'];
const ASK=['necə','niyə','nöşün','nədir','kim','harada','hansı','?'];
const QANS=['Sualuva qurban! Düzünü bilsəm, nərd taxtasını satıb professor olardım.','Onu gərək Sona nənədən soruşasan, o hər şeyi görüb. Sən özün nə fikirləşirsən?','Cavabı bilirəm, amma demirəm – çayım soyuyur.','Hə də, yox da! Bakıda buna "baxarıq" deyirlər.'];
const SAY={
 pet:['Vuy, xoşuma gəldi! Bir az da sola!','Hə-hə, orası! Lap elə orası!','Canuva dəysin, ürəyim açıldı.'],
 belly:['Hi-hi-hi! Qarnımı qıdıqlama, düşbərə silkələnir!','Ay səni! Ha-ha, dayan, öldüm gülməkdən!','Qarın döyül, yastıqdı bu!'],
 foot:['Vay ayağım! Ədə, bir yavaş!','Ayağımı tapdama, toya hazırlaşmışam!'],
 nose:['Bip! Burnum düymə döyül ey!','Burnumdan əl çək, iyi bilirəm: kabab var!'],
 poke:['Yavaş, ə! Mən nağara döyüləm!','Bəsdi də, başım hərləndi!'],
 dance:['Hoppa! Yer verin, süzürəm!','Əl çalın, əl! Toyda daş atsan, mənə dəyər!'],
 full:['Yox, vallah, boğazıma qədər doldum. Kəmərim cırıldayır!'],
 poor:['Manat yetmir, qədeş. Gedək oynayaq, qazanaq!'],
 hungry:['Qarnım nağara çalır. Bir qutab-zad yoxdu?','Ay canım, acından bığım sallandı!'],
 dirty:['Üst-başıma bax, Pirallahıda palçığa düşmüş kimiyəm. Hamama aparsana!'],
 tired:['Gözüm yumulur ey... Bir az yatsam pis olmaz.'],
 bored:['Darıxdım! Gəl oynayaq, ya da bir söz de, gülək.'],
 idle:['Bilirsən nə fikirləşirəm? Heç nə. Amma dərin-dərin.','Eşidirsən? Kimsə uzaqda "təzə balıq!" qışqırır.','Bir çay olsaydı, dünya düzələrdi.','Danış da, bir söz de. Səsüvə öyrəşmişəm.','Kepkanın altında çox ağıllı bir baş var, bil ha!'],
 bath:['Oh-oh-oh! Kisəni bərk çək, usta!','Köpük gözümə girdi, ay aman!'],
 clean:['Par-par parıldayıram! Güzgü mənə baxıb utandı.'],
 sleep:['Xorrr... paxlava... xorrr...','Zzz... xəzri, qapını ört...','Mmm... beş dəqiqə, mömə...'],
 wake:['Aaah! Yuxuda şah plov görürdüm, qazmağına çatanda oyatdın!'],
 dress:['Güzgü, güzgü, de görüm, bulvarda məndən yaraşıqlısı var?','Paho! Toya getməsəm, heyif olar bu geyimə.','Yaraşır? Yaraşır! Sağ ol, qədeş.'],
 wind:['Vay, xəzri! Papağımı tut, papağımı!'],
 caught:['Tutdun! Əllərivə sağlıq, cayıl oğulsan! +15 manat.','Qız olsan ağəz, oğlan olsan ədə, amma əsl qəhrəmansan! +15 manat.'],
 lost:['Getdi... İndi mənim papağım Həştərxandadı. Yaxşı, ehtiyatım var.'],
 level:['Səviyyə qalxdı! Belə getsə, küçəyə adımızı verəcəklər!'],
 back:['Haradaydun? Çayı üç dəfə qızdırmışam!'],
 hello:{tofiq:'Salam-əleyküm, qədeş! Mən Tofiqəm. Yaz, ya da mikrofonu bas, danışaq!',fatma:'Vuy, xoş gəldün! Mən Fatmayam. Otur, sənə nələr danışacam!',agabala:'Ə, salam! Ağabala burdadı, heç nədən qorxma! ...Çay var?',sona:'Gəl, ay bala, gəl. Sona nənə sənə nanə çayı dəmləyib.'}
};
/* never the same line again until all the others were used: remembers what was said, also after closing the game */
let USED={},usedN=0;const TPL=new Map();try{USED=JSON.parse(localStorage.getItem('ay-tofiq-said'))||{};usedN=Math.max(0,...Object.values(USED))}catch{}
const pick=a=>{const r=l=>l[Math.floor(Math.random()*l.length)];if(typeof a[0]!=='string'&&!(Array.isArray(a[0])&&typeof a[0][0]==='string'))return r(a);
 const k=x=>{x=Array.isArray(x)?x[0]:x;return(TPL.get(x)||x).slice(0,60)};let min=Infinity;for(const x of a)min=Math.min(min,USED[k(x)]||0);const c=r(a.filter(x=>(USED[k(x)]||0)===min));USED[k(c)]=++usedN;
 const all=Object.keys(USED);if(all.length>900)for(const x of all.sort((p,q)=>USED[p]-USED[q]).slice(0,200))delete USED[x];try{localStorage.setItem('ay-tofiq-said',JSON.stringify(USED))}catch{}return c};
const norm=s=>s.toLocaleLowerCase('az').replace(/ə/g,'e').replace(/ı/g,'i').replace(/ö/g,'o').replace(/ü/g,'u').replace(/ş/g,'s').replace(/ç/g,'c').replace(/ğ/g,'g');
let lastLine='';
let localReply=function(text,who){
 const t=norm(text);let hit=TALK.find(([r])=>r.test(t)),l,mood='sevinc';
 if(hit){mood=hit[1];l=Array.isArray(hit[2])?hit[2]:hit[2][who]}else l=ASK.some(a=>t.includes(norm(a)))?QANS:ANY;
 let s=pick(l);for(let i=0;i<5&&s===lastLine&&l.length>1;i++)s=pick(l);lastLine=s;return{mood,text:s};
};
function prompt(who,st,room){return `Sən "Ay Tofiq!" adlı oyunda bir personajsan və oyunçu ilə söhbət edirsən. Personaj: ${PERSONA[who]}
Digər personajlar: Tofiq (suiti), Fatma (ceyran), Ağabala (qoç), Sona nənə (tısbağa).
DİL: yalnız Azərbaycan dilində, qatı, şirin Bakı kəndi şivəsində, zarafatla. İstifadə et (hər cavabda hamısını yox, bir-ikisini): nöşün, bobat, dəmbedəm, gavar, mömə, hır-zır, helə döyül, muğayat, qədeş/ədə/ağəz, əziz-girami, "canuva dəysin", "başuva dönüm", "bunun/unun", "gəlicey/görücey", "boş" (baş), "bocı" (bacı). Türkiyə türkcəsi işlətmə. Oyunçu başqa dildə yazsa da, şivə ilə cavab ver, amma sadə de.
MƏDƏNİYYƏT: düşbərə, Corat qutabı, şah plov, dolma, armudu çay, mürəbbə, xəzri və gilavar, bulvar, İçərişəhər, nərd, Novruz, xalça, kəlağayı.
QAYDALAR: 1–2 qısa cümlə, ən çox 30 söz. Sözü təkrarlama – deyilənə cavab ver, bəzən qarşılıqlı sual ver. Söyüş, siyasət, din, içki, siqaret, qorxulu və böyüklərə aid mövzu yoxdur: zarafatla mövzunu dəyiş. Oyunçu uşaq ola bilər: ad-soyad, ünvan, telefon, məktəb soruşma. Kimsə həqiqətən kədərli və ya təhlükədədirsə, zarafatı saxla, mehriban ol və inandığı böyüyə deməyi məsləhət gör. Süni personaj olduğunu soruşsalar, düzünü de.
İNDİKİ HAL: yer – ${room}; toxluq ${st.food|0}/100, təmizlik ${st.clean|0}/100, güc ${st.energy|0}/100, kef ${st.fun|0}/100.
FORMAT: əvvəl bir sözlə əhval (sevinc, gulus, heyret, kedar, utan, istek), sonra |, sonra cavab. Misal: gulus|Ədə, sən nə danışırsan!`}
