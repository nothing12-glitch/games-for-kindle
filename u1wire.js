var fs=require('fs');
function rd(p){return fs.readFileSync(p,'utf8');}
function wr(p,s){fs.writeFileSync(p,s);}
function must(cond,msg){if(!cond)throw new Error('ANCHOR MISS: '+msg);}

// 1) modern/index.html cards + GAMES x6
var mi=rd('modern/index.html');
var anchor='<a href="rps.html" onclick="track(\'rps\')" class="game-card"><div class="title" id="rps-t">Rock Paper Scissors</div><div class="desc" id="rps-d">Beat the computer</div></a>';
must(mi.indexOf(anchor)>-1,'modern cards');
mi=mi.replace(anchor,anchor+'\n<a href="blackjack.html" onclick="track(\'blackjack\')" class="game-card"><div class="title" id="blackjack-t">Blackjack 21</div><div class="desc" id="blackjack-d">Beat the dealer to 21</div></a>\n<a href="anagram.html" onclick="track(\'anagram\')" class="game-card"><div class="title" id="anagram-t">Anagram</div><div class="desc" id="anagram-d">Unscramble the word</div></a>');
var games=[
['rps:["Rock Paper Scissors","Beat the computer"],','blackjack:["Blackjack 21","Beat the dealer to 21"],anagram:["Anagram","Unscramble the word"],'],
['rps:["Камінь-Ножиці-Папір","Обіграй комп\'ютер"],','blackjack:["Блекджек 21","Обіграй дилера"],anagram:["Анаграма","Складіть слово"],'],
['rps:["Schere Stein Papier","Schlage den Computer"],','blackjack:["Blackjack 21","Schlage den Dealer"],anagram:["Anagramm","Wort entwirren"],'],
['rps:["Papier Kamień Nożyce","Pokonaj komputer"],','blackjack:["Blackjack 21","Pokonaj krupiera"],anagram:["Anagram","Ułóż słowo"],'],
['rps:["Piedra Papel Tijera","Vence a la computadora"],','blackjack:["Blackjack 21","Vence a la banca"],anagram:["Anagrama","Ordena la palabra"],'],
['rps:["Sasso Carta Forbici","Batti il computer"],','blackjack:["Blackjack 21","Batti il banco"],anagram:["Anagramma","Rimescola la parola"],']];
games.forEach(function(g){must(mi.indexOf(g[0])>-1,'mi '+g[0].slice(0,20));mi=mi.replace(g[0],g[0]+g[1]);});
wr('modern/index.html',mi);

// 2) root allGames
var ri=rd('index.html');
var ra='{url:"modern/rps.html",name:{en:"Rock Paper Scissors",uk:"Камінь-Ножиці-Папір",de:"Schere Stein Papier",pl:"Papier Kamień Nożyce",es:"Piedra Papel Tijera",it:"Sasso Carta Forbici"}},';
must(ri.indexOf(ra)>-1,'root allGames');
ri=ri.replace(ra,ra+'\n{url:"modern/blackjack.html",name:{en:"Blackjack 21",uk:"Блекджек 21",de:"Blackjack 21",pl:"Blackjack 21",es:"Blackjack 21",it:"Blackjack 21"}},\n{url:"modern/anagram.html",name:{en:"Anagram",uk:"Анаграма",de:"Anagramm",pl:"Anagram",es:"Anagrama",it:"Anagramma"}},');
wr('index.html',ri);

// 3) records KEYS + games + names x6
var rc=rd('records.html');
must(rc.indexOf("rps:'stats_rps_wins'}")>-1,'records KEYS');
rc=rc.replace("rps:'stats_rps_wins'}}","rps:'stats_rps_wins',blackjack:'stats_bj_wins',anagram:'best_anagram'}}");
var recs=[
['rps:"Rock-Paper-Scissors (wins)"}','rps:"Rock-Paper-Scissors (wins)",blackjack:"Blackjack (wins)",anagram:"Anagram (best streak)"}'],
['q_lodge:"The Mountain Lodge"}}','q_lodge:"The Mountain Lodge",blackjack:"Blackjack 21",anagram:"Anagram"}}'],
['rps:"Камінь-Ножиці-Папір (перемог)"}','rps:"Камінь-Ножиці-Папір (перемог)",blackjack:"Блекджек (перемог)",anagram:"Анаграма (найкраща серія)"}'],
['q_lodge:"Хата на перевалі"}}','q_lodge:"Хата на перевалі",blackjack:"Блекджек 21",anagram:"Анаграма"}}'],
['rps:"Schere Stein Papier (Siege)"}','rps:"Schere Stein Papier (Siege)",blackjack:"Blackjack (Siege)",anagram:"Anagramm (Beste Serie)"}'],
['q_lodge:"Die Berghütte"}}','q_lodge:"Die Berghütte",blackjack:"Blackjack 21",anagram:"Anagramm"}}'],
['rps:"Papier Kamień Nożyce (wygrane)"}','rps:"Papier Kamień Nożyce (wygrane)",blackjack:"Blackjack (wygrane)",anagram:"Anagram (najlepsza seria)"}'],
['q_lodge:"Chata na przełęczy"}}','q_lodge:"Chata na przełęczy",blackjack:"Blackjack 21",anagram:"Anagram"}}'],
['rps:"Piedra Papel Tijera (victorias)"}','rps:"Piedra Papel Tijera (victorias)",blackjack:"Blackjack (victorias)",anagram:"Anagrama (mejor racha)"}'],
['q_lodge:"El refugio de montaña"}}','q_lodge:"El refugio de montaña",blackjack:"Blackjack 21",anagram:"Anagrama"}}'],
['rps:"Sasso Carta Forbici (vittorie)"}','rps:"Sasso Carta Forbici (vittorie)",blackjack:"Blackjack (vittorie)",anagram:"Anagramma (serie migliore)"}'],
['q_lodge:"Il rifugio di montagna"}}','q_lodge:"Il rifugio di montagna",blackjack:"Blackjack 21",anagram:"Anagramma"}}']];
recs.forEach(function(g){var i=rc.indexOf(g[0]);must(i>-1,'rec '+g[0].slice(0,30));rc=rc.slice(0,i)+g[1]+rc.slice(i+g[0].length);});
wr('records.html',rc);

// 4) stats labels x6 + conds + render list
var st=rd('stats.html');
var ach=[
['a25:["Riddle seeker","Revealed 5+ answers in the Book of Riddles"]','a25:["Riddle seeker","Revealed 5+ answers in the Book of Riddles"],a26:["Card sharp","Won 3+ rounds of Blackjack"],a27:["Word weaver","Got a 3+ anagram streak"]'],
['a25:["Шукач відгадок","Відкрили 5+ відповідей у Книзі загадок"]','a25:["Шукач відгадок","Відкрили 5+ відповідей у Книзі загадок"],a26:["Картяр","3+ перемоги в Блекджеку"],a27:["Ткач слів","Серія 3+ в Анаграмі"]'],
['a25:["Rätseljäger","5+ Antworten im Rätselbuch gelüftet"]','a25:["Rätseljäger","5+ Antworten im Rätselbuch gelüftet"],a26:["Kartenfuchs","3+ Blackjack-Runden gewonnen"],a27:["Wortjongleur","3er-Serie im Anagramm"]'],
['a25:["Poszukiwacz zagadek","Odsłonięto 5+ odpowiedzi w Księdze zagadek"]','a25:["Poszukiwacz zagadek","Odsłonięto 5+ odpowiedzi w Księdze zagadek"],a26:["Gracz kartowy","3+ zwycięstwa w Blackjacku"],a27:["Tkacz słów","Seria 3+ w Anagramie"]'],
['a25:["Buscador de acertijos","Revelaste 5+ respuestas del Libro de acertijos"]','a25:["Buscador de acertijos","Revelaste 5+ respuestas del Libro de acertijos"],a26:["Astuto de cartas","3+ victorias de Blackjack"],a27:["Tejedor de palabras","Racha de 3+ en Anagrama"]'],
['a25:["Cacciatore di indovinelli","Rivelate 5+ risposte nel Libro degli indovinelli"]','a25:["Cacciatore di indovinelli","Rivelate 5+ risposte nel Libro degli indovinelli"],a26:["Asso di carte","3+ vittorie a Blackjack"],a27:["Intrecciatore di parole","Serie di 3+ in Anagramma"]']];
ach.forEach(function(g){var i=st.indexOf(g[0]);must(i>-1,'st '+g[0].slice(0,25));st=st.slice(0,i)+g[1]+st.slice(i+g[0].length);});
must(st.indexOf("a25:num('riddles_revealed')>=5}")>-1,'conds');
st=st.replace("a25:num('riddles_revealed')>=5}","a25:num('riddles_revealed')>=5,a26:num('stats_bj_wins')>=3,a27:num('best_anagram')>=3}");
must(st.indexOf("'a24','a25']")>-1,'render list');
st=st.replace("'a24','a25']","'a24','a25','a26','a27']");
wr('stats.html',st);

// 5) sw CORE + version
var sw=rd('sw.js');
must(sw.indexOf("'modern/hanoi.html','modern/rps.html',")>-1,'sw CORE');
sw=sw.replace("'modern/hanoi.html','modern/rps.html',","'modern/hanoi.html','modern/rps.html','modern/blackjack.html','modern/anagram.html',");
sw=sw.replace('kindle-games-v4.8','kindle-games-v4.9');
wr('sw.js',sw);
console.log('WIRING OK');
