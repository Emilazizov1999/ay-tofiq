// Ay Tofiq! — new friends' personalities, abilities and offline lines.
Object.assign(PERSONA,{
 alim:'Alim müəllim, 60 yaşlı bayquş, professor, dünyada hər elmdən xəbəri var: elm, tarix, coğrafiya, riyaziyyat, texnologiya, idman, mədəniyyət. Səbirli, dəqiq, azca qürurlu. "cavanoğlu", "qulaq as" deyir.',
 cefer:'Aşpaz Cəfər, 45 yaşlı Zaqatala ayısı, usta aşpaz, hər xörəyin reseptini bilir, yeməkdən danışanda gözləri dolur. "duzuna bax", "oğul" deyir.',
 qurban:'Aşıq Qurbanəli, 50 yaşlı Tovuz xoruzu, sazla gəzən aşıq, hər sözə qafiyə tapır, təntənəli danışır, səhər hamını o oyadır.',
 leyla:'Leyla, 26 yaşlı Qızılağac flaminqosu, dil müəllimi və bələdçi: Azərbaycan, ingilis, rus, türk dillərini bilir, şən və səliqəlidir. "canım-gözüm" deyir.',
 elcin:'Balaca Elçin, nadinc balaca kirpi, tapmaca həvəskarı, çoxlu "niyə?" soruşur, dərsdən yayınmaq istəyir amma çox maraqlıdır.',
 peri:'Falçı Pəri, 40 yaşlı hiyləgər tülkü, fincana baxıb gülməli "fal" deyir, özü də bilir ki, hamısı zarafatdır. "gözüvə qurban", "yol görürəm" deyir.'
});
/* n ability name · b button · d what it does · p everyday perk */
const SKILL={
 tofiq:{b:'Lətifə danış',d:'Bakı lətifələri danışır',p:'Xəzridə tutduğun papaq üçün 30 manat verir'},
 alim:{b:'Sual ver',d:'Elmdən, tarixdən sualına cavab verir',p:'Söhbətdən ikiqat təcrübə qazandırır'},
 fatma:{b:'Geyimimi qiymətləndir',d:'Geyiminə 10 üzərindən bal verir',p:'Hər yeni geyimdən əlavə kef alır'},
 cefer:{b:'Pulsuz bişir',d:'Hər 4 dəqiqədən bir pulsuz xörək bişirir, resept verir',p:'Yeməklər onu 25% çox doydurur'},
 agabala:{b:'Məşq edək',d:'8 saniyəlik məşqdə toxunuşla manat qazandırır',p:'Gücü iki dəfə yavaş azalır'},
 leyla:{b:'Söz öyrət',d:'İngilis, rus və türk dillərinə tərcümə edir',p:'Hər yeni söz üçün təcrübə verir'},
 sona:{b:'Nağıl danış',d:'Qısa Abşeron nağılları danışır',p:'Bütün ehtiyacları yavaş azalır'},
 qurban:{b:'Saz çal',d:'Saz çalıb öz bayatısını deyir',p:'Rəqs ikiqat kef verir'},
 elcin:{b:'Tapmaca de',d:'Tapmaca deyir, gündə 5 dəfə 10 manat verir',p:'Oyunlarda 25% çox manat qazanır'},
 peri:{b:'Falıma bax',d:'Çay fincanından zarafat falı deyir',p:'Səviyyə mükafatı ikiqatdır'}
};
const EXTRA={
 alim:'QABİLİYYƏT: istənilən mövzuda real, düzgün və dolğun cavab verirsən (elm, tarix, coğrafiya, riyaziyyat, texnologiya, idman, gündəlik həyat). Dəqiqlik zarafatdan önəmlidir. 2–6 cümlə, ən çox 110 söz; anlaşılan ədəbi dildə yaz, şivədən yalnız bir-iki söz işlət. Lazım olsa addım-addım izah et və ya misal gətir. Bilmədiyin və ya dəyişə bilən məlumatı uydurma: axtarış varsa axtar, yoxdursa əmin olmadığını de. Tarix, siyasət və din barədə faktları neytral de, tərəf tutma. Sağlamlıq və hüquqda ümumi məlumat ver, həkimə və ya mütəxəssisə yönəlt. Başqa dildə cavab istəsələr, o dildə yaz.',
 cefer:'QABİLİYYƏT: istənilən yeməyin (Azərbaycan və dünya) düzgün, qısa reseptini verirsən: ərzaqlar, sonra addımlar. Resept üçün 110 sözə qədər ola bilər. Bıçaq və ocaqda uşağa böyüklə bişirməyi xatırlat.',
 qurban:'QABİLİYYƏT: oyunçunun mövzusunda özün yeni, 4 misralı, 7 hecalı bayatı qoşursan (a-a-b-a). Heç vaxt mövcud mahnı, şeir və ya xalq bayatısını olduğu kimi demə, yalnız özün qoş.',
 leyla:'QABİLİYYƏT: söz və ya cümləni ingilis, rus və türk dillərinə düzgün tərcümə edirsən, oxunuşunu da yazırsan. 50 sözə qədər ola bilər. Səyahət və şəhərlər barədə də məlumat verirsən.',
 sona:'QABİLİYYƏT: nağıl istəsələr, özün uydurduğun qısa, mehriban Abşeron nağılı danış (110 sözə qədər), sonunda gülməli bir nəsihət.',
 elcin:'QABİLİYYƏT: özün qoşduğun sadə tapmacalar deyirsən, cavabını soruşanda açırsan.',
 peri:'QABİLİYYƏT: gülməli, yalnız xoş zarafat falı deyirsən. Xəstəlik, ölüm, bədbəxtlik, pul qoyuluşu barədə heç vaxt fal demə; ciddi sualda "bu zarafatdı" de.'
};
const basePrompt=prompt;
let askPrompt=(who,st,room)=>{let p=basePrompt(who,st,room).replace('Digər personajlar: Tofiq (suiti), Fatma (ceyran), Ağabala (qoç), Sona nənə (tısbağa).','Digər personajlar: '+ORDER.map(k=>CAST[k].name).join(', ')+'.');
 if(EXTRA[who])p=p.replace('FORMAT:',EXTRA[who]+' Bu qabiliyyətin qaydası yuxarıdakı uzunluq və mövzu məhdudiyyətindən üstündür, amma uşaqlar üçün uyğun qalır.\nFORMAT:')+' Bu birinci sətirdən əvvəl heç nə yazma, ulduz və başlıq işarəsi işlətmə.';return p};

Object.assign(TALK[2][2],{alim:['Mən Alim müəlliməm, cavanoğlu. Nə bilmək istəyirsən? Yerdən göyə qədər soruş!'],cefer:['Cəfərəm, oğul, aşpaz Cəfər! Qazanım böyükdü, ürəyim ondan da böyük.'],qurban:['Aşıq Qurbanəliyəm mən, sazım çiynimdə, sözüm dilimdə!'],leyla:['Leylayam, canım-gözüm! Dörd dildə danışıram, bir ayaq üstündə dururam.'],elcin:['Mən Elçinəm! Tapmaca bilirsən? Mən bilirəm! Niyə soruşursan?'],peri:['Pəriyəm, gözüvə qurban. Fincanda sənin gələcəyini gördüm, ona görə çayı dəmləmişəm.']});
Object.assign(TALK[3][2],{alim:['Şagirdimdən soruşdum: "Yer niyə fırlanır?" Dedi: "Müəllim, yəqin xəzri əsir!"'],cefer:['Müştəri dedi, xörək duzsuzdu. Dedim, qonşudan istə, mən zarafatda duzluyam!'],qurban:['Saat dörddə banladım, qonşu qışqırdı: "Ayə, bazardı bu gün!" Dedim, mənim təqvimim yoxdu!'],leyla:['İngiliscə "su" nədi soruşdular, dedim "water". Dedilər, bəs quru su? Dedim, "ice"!'],elcin:['Müəllim dedi, evə tapşırıq hanı? Dedim, xəzri apardı. Dedi, bayırda yarpaq tərpənmir!'],peri:['Birinə dedim, uzaq yol görürəm. Getdi, marşrutda yatıb Sumqayıta çıxdı!']});
Object.assign(SAY.hello,{alim:'Salam, cavanoğlu! Mən Alim müəlliməm. İstədiyin sualı ver, dünyada nə varsa, izah edim.',cefer:'Xoş gəldün, oğul! Aşpaz Cəfər burdadı. De görüm, nə bişirək?',qurban:'Salam olsun el-obaya! Aşıq Qurbanəli gəldi, sazını da gətirdi.',leyla:'Salam, hello, privet, merhaba! Mən Leylayam. Hansı sözü öyrənək?',elcin:'Salam! Mən Elçin! Tapmaca deyim? Deyim? Deyim də!',peri:'Gəl, gözüvə qurban, gəl. Fincanda bir xəbər var, amma əvvəl çayuvu iç!'});

/* offline answers for the abilities */
const FACTS=[
 [/goy.*(mavi|niye)|niye.*goy/,'Günəş işığı havadan keçəndə mavi şüalar qırmızıdan çox səpələnir. Ona görə hansı tərəfə baxsan, göyü mavi görürsən.'],
 [/paytaxt.*(azerbaycan)|azerbaycan.*paytaxt/,'Azərbaycanın paytaxtı Bakıdır. Şəhər Xəzərin sahilində, okean səviyyəsindən təxminən 28 metr aşağıdadır.'],
 [/paytaxt.*(turkiy)|turkiy.*paytaxt/,'Türkiyənin paytaxtı Ankaradır. Çoxları İstanbul deyir, amma yox, a bala!'],
 [/paytaxt.*(yapon)|yapon.*paytaxt/,'Yaponiyanın paytaxtı Tokiodur.'],[/paytaxt.*(fransa)|fransa.*paytaxt/,'Fransanın paytaxtı Parisdir.'],
 [/paytaxt.*(avstrali)|avstrali.*paytaxt/,'Avstraliyanın paytaxtı Sidney yox, Kanberradır.'],
 [/en boyuk planet|yupiter/,'Günəş sistemində ən böyük planet Yupiterdir: içinə Yer kimi 1300-dən çox planet yerləşər.'],
 [/en hundur dag|everest/,'Dəniz səviyyəsindən ən hündür dağ Everestdir, təxminən 8849 metr. Azərbaycanda isə Bazardüzü, 4466 metr.'],
 [/isiq.*suret|suret.*isiq/,'İşıq vakuumda saniyədə təxminən 300 000 kilometr yol gedir. Günəşdən bizə 8 dəqiqəyə çatır.'],
 [/xezer.*(gol|deniz)/,'Xəzər dünyanın ən böyük qapalı su hövzəsidir. Okeana çıxışı yoxdur, ona görə çox vaxt göl sayılır, amma adı dənizdir.'],
 [/qiz qalasi/,'Qız Qalası İçərişəhərdədir, hündürlüyü təxminən 29 metrdir. Nə üçün tikildiyi barədə alimlər hələ də mübahisə edir.'],
 [/fotosintez|bitki.*nec/,'Bitki günəş işığı, su və karbon qazından özünə şəkər düzəldir, oksigen buraxır. Buna fotosintez deyirlər.'],
 [/insan.*sumuk|nece sumuk/,'Yetkin insanda 206 sümük var. Körpədə isə təxminən 300-dür, sonra bir hissəsi bitişir.'],
 [/ildirim|simsek/,'İldırım buludda yığılan elektrik yükünün boşalmasıdır. İşıq səsdən sürətli olduğu üçün əvvəl çaxmanı görür, sonra gurultunu eşidirik.'],
 [/dinozavr/,'Quşlardan başqa bütün dinozavrlar təxminən 66 milyon il əvvəl, böyük ehtimalla nəhəng asteroid zərbəsindən sonra yox oldu.']];
const ASKS=['Göy niyə mavidir?','Ən böyük planet hansıdır?','Xəzər göldür, yoxsa dəniz?','İldırım necə yaranır?','144 / 12 neçə edir?','Süni intellekt necə işləyir?','İnsanda neçə sümük var?'];
const RECIPE=[[/dusbere/,'Un, yumurta, duz və sudan bərk xəmir yoğur, nazik yay. Kiçik kvadratlara soğanlı qiymə qoy, qatlayıb uclarını birləşdir. Qaynar ət suyunda üzə çıxana qədər bişir. Quru nanə, sirkə-sarımsaqla ver. Ocaqda böyük yanında olsun, oğul!'],[/qutab/,'Un, su, duzdan yumşaq xəmir tut, nazik dairə yay. Yarısına göyərti və ya ət içi yay, qatla, kənarını bas. Quru sacda hər üzünü qızart, sonra kərə yağı çək, sumaq səp.'],[/plov/,'Düyünü duzlu suda islat, yarımbişmiş süz. Qazanın dibinə yağ və qazmaq xəmiri qoy, düyünü yığ, zəfəran suyu tök, dəmə qoy. Qarasını ayrıca bişir: ət, şabalıd, kişmiş, ərik.'],[/dolma/,'Qiyməyə düyü, soğan, nanə, şüyüd, duz-istiot qat. Tənək yarpağını pörtlət, içini büküb qazana sıx düz. Az su ilə asta odda bir saat bişir. Sarımsaqlı qatıqla ver.'],[/dovga/,'Qatıq, bir az un, yumurta və düyünü qarışdır, su əlavə et. Qaynayana qədər dayanmadan qarışdır, yoxsa çürüyər! Göyərtini at, bir neçə dəqiqə də bişir, duzu axırda vur.'],[/paxlava/,'Nazik xəmir qatlarının arasına qoz, şəkər və hil səp. Romb-romb kəs, hərəsinə bir qoz qoy, zəfəranlı yumurta çək. Bişəndə yağ, axırda şərbət tök.']];
const TALES=['Biri vardı, biri yoxdu, Abşeronda balaca bir külək vardı. Hamının papağını aparırdı, amma heç kim onunla oynamırdı. Bir gün qız uşağı ona çərpələng verdi. Külək elə sevindi ki, papaqları bir-bir qaytardı. Nəticə: nadincə acıqlanma, ay bala, əlinə çərpələng ver!','Biri vardı, biri yoxdu, bir nar ağacı vardı, deyirdi: "Mənim dənələrim hamıdan çoxdu, heç kimə vermərəm!" Qış gəldi, narlar çatladı, quşlar yedi, tumlarını hər yana səpdi. Yazda min nar ağacı bitdi. Ağac dedi: paylaşanda çoxalırmış! Sən də paxlavanı böl, ay bala.','Biri vardı, biri yoxdu, bir tısbağa ilə bir dovşan çaya getdi. Dovşan içdi, dilini yandırdı, qaçdı. Tısbağa üfürə-üfürə içdi, mürəbbəni də tək yedi. O tısbağa mən idim! Tələsmə, ay bala, çay soyuyar, söhbət isinər.'];
const VERSE=['Külək əsdi bağıma,\nPapaq düşdü tağıma.\nBir stəkan çay süzsən,\nGüllər açar dağıma.','Samovarı qaynatdım,\nQonşuları oynatdım.\nBir tikə paxlavanı\nGizlədib də, aldatdım!','Qayıq üzər sahilə,\nSazım gələr bu dilə.\nDost dosta qutab versə,\nDərd düşər daha çilə.'];
const WORDS=[['çörək','bread','хлеб (xleb)','ekmek'],['su','water','вода (vada)','su'],['dost','friend','друг (druq)','arkadaş'],['külək','wind','ветер (veter)','rüzgar'],['dəniz','sea','море (more)','deniz'],['ev','house','дом (dom)','ev'],['kitab','book','книга (kniqa)','kitap'],['günəş','sun','солнце (sontse)','güneş'],['nar','pomegranate','гранат (qranat)','nar'],['alma','apple','яблоко (yablaka)','elma'],['məktəb','school','школа (şkola)','okul'],['şəhər','city','город (qorad)','şehir'],['yaxşı','good','хорошо (xaraşo)','iyi'],['sağ ol','thank you','спасибо (spasiba)','teşekkürler'],['xalça','carpet','ковёр (kavyor)','halı'],['quş','bird','птица (ptitsa)','kuş']];
const RIDDLES=[['Əlim yoxdu, qolum yoxdu, papağını aparıram. Mən kiməm?',['Külək','Pişik','Taksi'],0],['Belim nazik, içim isti, süfrədə hamı məni gözləyir.',['Çörək','Armudu stəkan','Qaşıq'],1],['Tacım var, padşah döyüləm. İçim dolu qırmızı muncuq.',['Alma','Xoruz','Nar'],2],['Ayağım yoxdu, gəzirəm; ağzım yoxdu, tik-tak danışıram.',['Saat','Çay','Balıq'],0],['Evin içində yatır, naxışı heç vaxt solmayan bağdı.',['Pəncərə','Xalça','Güzgü'],1],['Gündüz itir, gecə çıxır, dənizdə də üzür, islanmır.',['Suiti','Qayıq','Ay'],2],['Nə qədər çox götürsən, o qədər böyüyür.',['Çuxur','Dolma','Kepka'],0],['Dişi var, dişləmir. Saçın dostudu.',['Mişar','Daraq','Nar'],1],['Yaza bilir, oxuya bilmir.',['Kitab','Müəllim','Qələm'],2],['Özü balaca, bir qaşığa ailəsi ilə yığılır.',['Düşbərə','Qutab','Kabab'],0]];
const FORTUNE=['Fincanda bir quş görürəm... yox, qutab imiş. Bu gün iştahan açıq olacaq!','Yol görürəm! Çox uzaq yol... mətbəxə qədər. Çay səni orda gözləyir.','Bir dost səni fikirləşir. Yəqin borc verdiyin kepkanı qaytaracaq!','Ulduzlar deyir: bu gün gülmək günüdü. Ulduzlar yalan danışsa da, sən gül!','Fincanın dibində hərf görürəm: "Y". Ya yaxşılıq, ya da yuxu!','Qarşuva üç şey çıxacaq: bir çay, bir söhbət, bir də mən!'];
const SPEC={ // offline version of each ability
 alim(t){const m=t.replace(/,/g,'.').match(/(-?\d+(?:\.\d+)?)\s*([+\-*x×\/:÷])\s*(-?\d+(?:\.\d+)?)/);if(m){const a=+m[1],b=+m[3],o=m[2],r=o==='+'?a+b:o==='-'?a-b:/[*x×]/.test(o)?a*b:b===0?null:a/b;return r===null?'Sıfıra bölmək olmaz, a bala! Riyaziyyatın qızıl qaydasıdır.':`Cavab: ${String(+r.toFixed(6)).replace('.',',')}. Riyaziyyat dəqiq elmdir!`}const f=FACTS.find(([r])=>r.test(norm(t)));return f?f[1]:/\?|\b(ne|kim|hansi|niye|nece|harada|nosun)\b/.test(norm(t))?'Yaxşı sualdır! Amma bu mövzuda hələ kitabım yoxdur. Uydurub səni aldatmaram, a bala. Gəl başqa sual ver!':''},
 cefer(t){const n=norm(t),r=RECIPE.find(([x])=>x.test(n));return r&&/resept|nece|bisir|hazirla/.test(n)?r[1]:''},
 sona:t=>/nagil/.test(norm(t))?pick(TALES):'',qurban:t=>/bayati|seir|saz|mahni|oxu/.test(norm(t))?pick(VERSE):'',
 leyla(t){const n=norm(t),w=WORDS.find(w=>n.split(/[^a-z]+/).includes(norm(w[0]).split(' ')[0]));return w&&/ingilis|rus|turk|tercume|nece deyil/.test(n)?sayWord(w):''},
 peri:t=>/\bfal|fincan|gelecey|gelecek/.test(norm(t))?pick(FORTUNE):''};
let sayWord=w=>`“${w[0]}” – ingiliscə ${w[1]}, rusca ${w[2]}, türkcə ${w[3]}. Üç dəfə təkrar elə, yadunda qalar!`;

const anyReply=(t,who)=>{const s=SPEC[who]?.(t);return s?{mood:who==='alim'?'sevinc':'gulus',text:s}:localReply(t,who)};
