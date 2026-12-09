// Sentence transformation, grouped by structure.
// RV.tr(pattern, Vietnamese explanation, level 1-3, [[original, KEY, accepted answers "a|b", fragments every right answer must contain "x|y", topic], ...])
// Contractions don't matter when checking (it's = it is, can't = cannot).

RV.tr("have no choice but to + V","Cấu trúc: S + have/has/had no choice but to + V (nguyên mẫu). Nghĩa: không còn cách nào khác ngoài việc…, bắt buộc phải. Dùng để viết lại câu với must / have to / be forced to.",1,[
["We must accept the offer.","CHOICE","We have no choice but to accept the offer.","no choice but to","succ"],
["The workers were forced to leave the building.","CHOICE","The workers had no choice but to leave the building.","had no choice but to leave","work"],
["I had to tell my parents the truth.","CHOICE","I had no choice but to tell my parents the truth.","had no choice but to tell","feel"],
["She has to sell her car to pay the bills.","CHOICE","She has no choice but to sell her car to pay the bills.","has no choice but to sell","money"],
["Because of the storm, the pilot was forced to land early.","CHOICE","Because of the storm, the pilot had no choice but to land early.","had no choice but to land","travel"],
["Our team must win the last match.","CHOICE","Our team has no choice but to win the last match.","has no choice but to win","succ"]]);

RV.tr("Much to sb's + emotion (noun)","Cấu trúc: Much to + tính từ sở hữu (my/our/his…) + danh từ cảm xúc (surprise, disappointment, delight, relief), + mệnh đề. Nghĩa: khiến ai rất… Đổi tính từ cảm xúc (surprised) thành danh từ (surprise).",1,[
["We were surprised that he won.","MUCH","Much to our surprise, he won.","much to our surprise","feel"],
["She was very disappointed that the trip was cancelled.","MUCH","Much to her disappointment, the trip was cancelled.","much to her disappointment","feel"],
["The children were delighted that it snowed.","MUCH","Much to the children's delight, it snowed.","much to the children's delight","feel"],
["I was relieved that the test was easy.","MUCH","Much to my relief, the test was easy.","much to my relief","work"],
["His parents were annoyed that he came home late.","MUCH","Much to his parents' annoyance, he came home late.","much to his parents' annoyance","feel"],
["The fans were dismayed that the singer cancelled the show.","MUCH","Much to the fans' dismay, the singer cancelled the show.","much to the fans' dismay","media"]]);

RV.tr("Rumour has it that…","Cấu trúc: Rumour has it (that) + mệnh đề. Nghĩa: người ta đồn rằng… Thay cho People say that… / It is rumoured that…",1,[
["People say that the shop is closing.","RUMOUR","Rumour has it that the shop is closing.|Rumour has it the shop is closing.","rumour has it","life"],
["It is rumoured that the singer will retire.","RUMOUR","Rumour has it that the singer will retire.|Rumour has it the singer will retire.","rumour has it","media"],
["People are saying that our teacher is getting married.","RUMOUR","Rumour has it that our teacher is getting married.|Rumour has it our teacher is getting married.","rumour has it","life"],
["There is a rumour that the exam will be easier this year.","RUMOUR","Rumour has it that the exam will be easier this year.|Rumour has it the exam will be easier this year.","rumour has it","work"],
["People say the company lost a lot of money last year.","RUMOUR","Rumour has it that the company lost a lot of money last year.|Rumour has it the company lost a lot of money last year.","rumour has it","money"]]);

RV.tr("It's (high/about) time + S + past simple","Cấu trúc: It's (high/about) time + S + V quá khứ đơn. Nghĩa: đã đến lúc ai đó phải làm gì (hàm ý lẽ ra phải làm rồi). Động từ lùi về quá khứ dù nói về hiện tại.",1,[
["You should start revising now.","HIGH","It's high time you started revising.|It is high time you started revising.|It's high time you started revising now.|It is high time you started revising now.","high time you started","work"],
["The government should do something about pollution.","HIGH","It's high time the government did something about pollution.","high time the government did","env"],
["You ought to tidy your room.","TIME","It's time you tidied your room.|It's high time you tidied your room.|It's about time you tidied your room.","time you tidied","life"],
["We should go home now; it's late.","TIME","It's time we went home; it's late.|It's time we went home now; it's late.|It's high time we went home; it's late.","time we went home","time"],
["Children should go to bed now.","ABOUT","It's about time the children went to bed.|It's about time children went to bed.","about time|went to bed","health"],
["My brother really needs to get a job.","HIGH","It's high time my brother got a job.","high time my brother got a job","work"]]);

RV.tr("too + adj + (for sb) + to V / adj + enough to V","Cấu trúc: so + adj + that + S + can't… → S + be + too + adj + (for sb) + to V. Hoặc: not + adj + enough + to V. Lưu ý: bỏ tân ngữ cuối câu nếu nó trùng với chủ ngữ (The box was too heavy to lift, không có 'it').",1,[
["The box was so heavy that I couldn't lift it.","TOO","The box was too heavy for me to lift.","too heavy for me to lift","life"],
["The coffee is so hot that I can't drink it.","TOO","The coffee is too hot for me to drink.|The coffee is too hot to drink.","too hot","life"],
["He is so young that he can't drive.","ENOUGH","He is not old enough to drive.|He isn't old enough to drive.","not old enough to drive","travel"],
["The water was so cold that we couldn't swim.","TOO","The water was too cold for us to swim.|The water was too cold for us to swim in.|The water was too cold to swim in.","too cold","env"],
["The test was so difficult that nobody could finish it.","TOO","The test was too difficult for anybody to finish.|The test was too difficult for anyone to finish.","too difficult for","work"],
["She isn't tall enough to reach the shelf.","SHORT","She is too short to reach the shelf.","too short to reach","life"]]);

RV.tr("It is said that… / S is said to + V / to have + V3","Cấu trúc bị động kép: People say that S + V → It is said that S + V hoặc S + is said + to V (cùng thời) / to have V3 (việc xảy ra trước). Tương tự với believe, think, report, know.",1,[
["People say that he is very rich.","SAID","He is said to be very rich.","said to be very rich","money"],
["People believe that the castle was built in 1200.","BELIEVED","The castle is believed to have been built in 1200.","believed to have been built","travel"],
["They think the thief escaped through the window.","THOUGHT","The thief is thought to have escaped through the window.","thought to have escaped","life"],
["People know that she speaks five languages.","KNOWN","She is known to speak five languages.|It is known that she speaks five languages.","known","comm"],
["Reporters say the president is ill.","REPORTED","The president is reported to be ill.|It is reported that the president is ill.","reported","media"],
["People say that the old house is haunted.","SAID","The old house is said to be haunted.|It is said that the old house is haunted.","said","life"]]);

RV.tr("suggest + V-ing / suggest (that) + S + (should) + V","Cấu trúc: 'Let's…' / 'Why don't we…' → S + suggested + V-ing. Hoặc S + suggested (that) + S + (should) + V nguyên mẫu. Không dùng 'suggest to V'.",1,[
["\"Let's go to the beach,\" said Lan.","SUGGESTED","Lan suggested going to the beach.|Lan suggested that we go to the beach.|Lan suggested that we should go to the beach.","lan suggested","travel"],
["\"Why don't we order pizza?\" said Tom.","SUGGESTED","Tom suggested ordering pizza.|Tom suggested that we order pizza.|Tom suggested that we should order pizza.","tom suggested","life"],
["\"You should see a doctor,\" my mother said to me.","SUGGESTED","My mother suggested that I see a doctor.|My mother suggested that I should see a doctor.|My mother suggested I see a doctor.|My mother suggested I should see a doctor.","my mother suggested","health"],
["\"How about taking a taxi?\" he said.","SUGGESTED","He suggested taking a taxi.","suggested taking a taxi","travel"],
["\"Let's not tell anyone,\" said Mai.","SUGGESTED","Mai suggested not telling anyone.|Mai suggested that we not tell anyone.|Mai suggested that we should not tell anyone.","mai suggested","comm"]]);

RV.tr("no longer / not … any longer / any more","Cấu trúc: S + used to + V (bây giờ không nữa) → S + no longer + V / S + don't + V + any longer. Nghĩa: không còn… nữa.",1,[
["He used to smoke, but he doesn't now.","LONGER","He no longer smokes.|He doesn't smoke any longer.","longer","health"],
["We don't live in Hue now.","LONGER","We no longer live in Hue.|We don't live in Hue any longer.","longer","life"],
["The shop stopped selling newspapers.","LONGER","The shop no longer sells newspapers.|The shop doesn't sell newspapers any longer.","longer","money"],
["She used to work here, but she doesn't any more.","LONGER","She no longer works here.|She doesn't work here any longer.","longer","work"],
["This model isn't made any more.","LONGER","This model is no longer made.|This model isn't made any longer.","longer","money"]]);

RV.tr("It takes/took + sb + time + to V","Cấu trúc: S + spend + time + V-ing ↔ It + takes/took + sb + thời gian + to V. Nghĩa: ai mất bao lâu để làm gì.",1,[
["I spent two hours doing my homework.","TOOK","It took me two hours to do my homework.","took me two hours to do","work"],
["She spends an hour getting to school every day.","TAKES","It takes her an hour to get to school every day.","takes her an hour to get","travel"],
["They spent three years building the bridge.","TOOK","It took them three years to build the bridge.","took them three years to build","work"],
["How long did you spend writing this essay?","TAKE","How long did it take you to write this essay?","did it take you to write","work"],
["We needed five minutes to find a seat.","TOOK","It took us five minutes to find a seat.","took us five minutes to find","travel"],
["He spent ages choosing a present.","TOOK","It took him ages to choose a present.","took him ages to choose","money"]]);

RV.tr("unless = if … not","Cấu trúc: If + S + don't/doesn't + V… → Unless + S + V (khẳng định)… Nghĩa: trừ khi, nếu không. Mệnh đề sau unless ở dạng khẳng định.",1,[
["If you don't hurry, you'll miss the bus.","UNLESS","Unless you hurry, you'll miss the bus.|Unless you hurry, you will miss the bus.","unless you hurry","travel"],
["If it doesn't rain, we'll play football.","UNLESS","Unless it rains, we'll play football.|Unless it rains, we will play football.","unless it rains","env"],
["You can't go out if you don't finish your homework.","UNLESS","You can't go out unless you finish your homework.","unless you finish","work"],
["If she doesn't study harder, she will fail.","UNLESS","Unless she studies harder, she will fail.","unless she studies harder","succ"],
["I won't come if you don't invite me.","UNLESS","I won't come unless you invite me.|Unless you invite me, I won't come.","unless you invite me","comm"],
["If you don't water the plants, they will die.","UNLESS","Unless you water the plants, they will die.","unless you water","env"]]);

RV.tr("despite / in spite of + N / V-ing","Cấu trúc: Although + S + V → Despite / In spite of + danh từ / V-ing / the fact that + S + V. Lưu ý: không dùng 'despite of'.",1,[
["Although it rained, we went out.","DESPITE","Despite the rain, we went out.|Despite the fact that it rained, we went out.","despite","env"],
["Although he was ill, he went to work.","SPITE","In spite of being ill, he went to work.|In spite of his illness, he went to work.|In spite of the fact that he was ill, he went to work.","in spite of","health"],
["Although she was tired, she finished the race.","DESPITE","Despite being tired, she finished the race.|Despite her tiredness, she finished the race.|Despite the fact that she was tired, she finished the race.","despite","succ"],
["Although the hotel was expensive, we stayed there.","DESPITE","Despite the hotel being expensive, we stayed there.|Despite the fact that the hotel was expensive, we stayed there.|Despite the high price, we stayed at the hotel.","despite","travel"],
["Although he studied hard, he failed the exam.","SPITE","In spite of studying hard, he failed the exam.|In spite of the fact that he studied hard, he failed the exam.","in spite of","succ"],
["Although the traffic was heavy, we arrived on time.","DESPITE","Despite the heavy traffic, we arrived on time.|Despite the fact that the traffic was heavy, we arrived on time.","despite","travel"]]);

RV.tr("This is the first time… ↔ have never … before","Cấu trúc: This is the first time + S + have/has + V3 ↔ S + have/has + never + V3 + before. Hoặc: It's the first time…",1,[
["I have never eaten sushi before.","FIRST","This is the first time I have eaten sushi.|It is the first time I have eaten sushi.","first time i have eaten sushi","travel"],
["This is the first time she has flown.","NEVER","She has never flown before.","never flown before","travel"],
["We have never seen such a big crowd before.","FIRST","This is the first time we have seen such a big crowd.|It is the first time we have seen such a big crowd.","first time we have seen","media"],
["It's the first time he has won a prize.","NEVER","He has never won a prize before.","never won a prize before","succ"],
["I have never visited Ha Long Bay before.","FIRST","This is the first time I have visited Ha Long Bay.|It is the first time I have visited Ha Long Bay.","first time i have visited","travel"]]);

RV.tr("not as/so + adj + as (so sánh không bằng)","Cấu trúc: A + be + adj-er/more adj + than B ↔ B + be + not as/so + adj + as A. Đảo vị trí hai đối tượng khi đổi cấu trúc.",1,[
["My brother is taller than me.","AS","I am not as tall as my brother.|I'm not as tall as my brother.","not as tall as","life"],
["The book is more interesting than the film.","AS","The film is not as interesting as the book.|The film isn't as interesting as the book.","not as interesting as","media"],
["Hanoi is colder than Ho Chi Minh City in winter.","SO","Ho Chi Minh City is not so cold as Hanoi in winter.|In winter, Ho Chi Minh City is not so cold as Hanoi.","not so cold as","env"],
["Trains are faster than buses.","AS","Buses are not as fast as trains.|Buses aren't as fast as trains.","not as fast as","travel"],
["This test was easier than the last one.","AS","The last test was not as easy as this one.|The last one was not as easy as this test.","not as easy as","work"],
["Mai sings better than her sister.","WELL","Mai's sister does not sing as well as her.|Mai's sister doesn't sing as well as Mai.|Mai's sister doesn't sing as well as she does.","sing as well as","media"]]);

RV.tr("so that / in order to / so as to","Cấu trúc: S + V + to V (mục đích) ↔ S + V + so that + S + can/could/will/would + V. Phủ định: so as not to / in order not to.",1,[
["She got up early to catch the first train.","ORDER","She got up early in order to catch the first train.","in order to catch","travel"],
["I wrote it down so that I wouldn't forget it.","AS","I wrote it down so as not to forget it.","so as not to forget","work"],
["He saves money to buy a new laptop.","THAT","He saves money so that he can buy a new laptop.","so that he can buy","money"],
["We left early so that we wouldn't miss the show.","ORDER","We left early in order not to miss the show.","in order not to miss","media"],
["They whispered so that they wouldn't wake the baby.","AS","They whispered so as not to wake the baby.","so as not to wake","life"],
["She studies hard to win a scholarship.","THAT","She studies hard so that she can win a scholarship.|She studies hard so that she will win a scholarship.","so that she","succ"]]);

RV.tr("would rather + V / prefer + V-ing to V-ing","Cấu trúc: S + prefer + V-ing + to + V-ing ↔ S + would rather + V + than + V (nguyên mẫu, không 'to').",1,[
["I prefer walking to driving.","RATHER","I'd rather walk than drive.|I would rather walk than drive.","rather walk than drive","travel"],
["She prefers reading to watching TV.","RATHER","She'd rather read than watch TV.|She would rather read than watch TV.","rather read than watch","media"],
["I'd rather stay at home than go out tonight.","PREFER","I'd prefer to stay at home rather than go out tonight.|I would prefer to stay at home rather than go out tonight.|I prefer staying at home to going out tonight.","prefer","life"],
["We prefer swimming to running.","RATHER","We'd rather swim than run.|We would rather swim than run.","rather swim than run","health"],
["He prefers tea to coffee.","RATHER","He'd rather drink tea than coffee.|He would rather drink tea than coffee.|He'd rather have tea than coffee.|He would rather have tea than coffee.","rather","life"]]);

RV.tr("have difficulty (in) + V-ing / find it + adj + to V","Cấu trúc: S + find it difficult/hard + to V ↔ S + have difficulty/trouble (in) + V-ing. Nghĩa: gặp khó khăn khi làm gì.",1,[
["I find it hard to understand his accent.","DIFFICULTY","I have difficulty understanding his accent.|I have difficulty in understanding his accent.","have difficulty","comm"],
["She found it difficult to make friends at her new school.","DIFFICULTY","She had difficulty making friends at her new school.|She had difficulty in making friends at her new school.","had difficulty","feel"],
["We had trouble finding the hotel.","FOUND","We found it hard to find the hotel.|We found it difficult to find the hotel.","found it","travel"],
["He has difficulty getting up early.","FINDS","He finds it difficult to get up early.|He finds it hard to get up early.","finds it","health"],
["Many students find it hard to concentrate at night.","DIFFICULTY","Many students have difficulty concentrating at night.|Many students have difficulty in concentrating at night.","have difficulty","work"]]);

RV.tr("be worth + V-ing / There's no point (in) + V-ing / It's no use + V-ing","Cấu trúc: It's worth + V-ing = đáng làm. There's no point (in) + V-ing / It's no use + V-ing = làm gì cũng vô ích. Sau các cụm này động từ luôn ở dạng V-ing.",1,[
["You should visit the museum; it's very good.","WORTH","The museum is worth visiting.|The museum is well worth visiting.|It's worth visiting the museum.","worth visiting","travel"],
["It's useless to argue with him.","POINT","There's no point in arguing with him.|There's no point arguing with him.|There is no point in arguing with him.","no point","comm"],
["Crying about it won't help.","USE","It's no use crying about it.|It is no use crying about it.","no use crying","feel"],
["It's not a good idea to buy this phone; it breaks easily.","WORTH","This phone isn't worth buying; it breaks easily.|This phone is not worth buying; it breaks easily.","not worth buying","money"],
["It's pointless to wait for the bus; it's not coming.","POINT","There's no point in waiting for the bus; it's not coming.|There's no point waiting for the bus; it's not coming.","no point","travel"],
["Complaining to the manager is useless.","USE","It's no use complaining to the manager.|It is no use complaining to the manager.","no use complaining","work"]]);

RV.tr("in case + S + V (phòng khi)","Cấu trúc: in case + S + V (hiện tại đơn cho tương lai). Nghĩa: phòng khi, đề phòng. Khác 'if': hành động làm trước để chuẩn bị.",1,[
["Take an umbrella because it may rain.","CASE","Take an umbrella in case it rains.","in case it rains","env"],
["I'll write down my number because you might need it.","CASE","I'll write down my number in case you need it.","in case you need it","comm"],
["Bring some money; you may want to buy something.","CASE","Bring some money in case you want to buy something.","in case you want","money"],
["She saved the file twice because the computer might crash.","CASE","She saved the file twice in case the computer crashed.","in case the computer crashed","media"],
["Leave early because the traffic might be bad.","CASE","Leave early in case the traffic is bad.","in case the traffic is bad","travel"]]);

RV.tr("can't help + V-ing / can't stand + V-ing","Cấu trúc: can't help + V-ing = không thể nhịn được, không kìm được. can't stand / can't bear + V-ing = không chịu nổi.",2,[
["I couldn't stop laughing when I saw his hat.","HELP","I couldn't help laughing when I saw his hat.","could not help laughing","feel"],
["She always eats chocolate; she can't resist it.","HELP","She can't help eating chocolate.","cannot help eating chocolate","health"],
["I hate waiting in long queues.","STAND","I can't stand waiting in long queues.","cannot stand waiting","life"],
["He couldn't stop thinking about the exam.","HELP","He couldn't help thinking about the exam.","could not help thinking","work"],
["My mother hates people talking during films.","BEAR","My mother can't bear people talking during films.","cannot bear people talking","media"]]);

RV.tr("No sooner had + S + V3 + than + S + V2","Cấu trúc đảo ngữ: No sooner + had + S + V3 + than + S + V quá khứ đơn. Nghĩa: vừa mới… thì… Thay cho As soon as… Lưu ý: dùng 'than', không dùng 'when'.",2,[
["As soon as she arrived, it started to rain.","SOONER","No sooner had she arrived than it started to rain.","no sooner had she arrived|than","time"],
["As soon as I sat down, the phone rang.","SOONER","No sooner had I sat down than the phone rang.","no sooner had i sat down|than","life"],
["The film started as soon as we found our seats.","SOONER","No sooner had we found our seats than the film started.","no sooner had we found|than","media"],
["As soon as he left the house, he remembered his keys.","SOONER","No sooner had he left the house than he remembered his keys.","no sooner had he left|than","life"],
["The concert ended and immediately the fans rushed to the stage.","SOONER","No sooner had the concert ended than the fans rushed to the stage.","no sooner had the concert ended|than","media"],
["As soon as the teacher left, the students started talking.","SOONER","No sooner had the teacher left than the students started talking.","no sooner had the teacher left|than","work"]]);

RV.tr("Hardly / Scarcely / Barely had + S + V3 + when + S + V2","Cấu trúc đảo ngữ: Hardly/Scarcely/Barely + had + S + V3 + when + S + V2. Nghĩa: vừa mới… thì… Dùng 'when' (hoặc 'before'), không dùng 'than'.",2,[
["The film had only just started when the power went off.","HARDLY","Hardly had the film started when the power went off.","hardly had the film started|when","time"],
["I had only just closed my eyes when the alarm went off.","SCARCELY","Scarcely had I closed my eyes when the alarm went off.","scarcely had i closed|when","health"],
["We had just reached the station when the train left.","HARDLY","Hardly had we reached the station when the train left.","hardly had we reached|when","travel"],
["She had only just started her speech when someone interrupted.","BARELY","Barely had she started her speech when someone interrupted.","barely had she started|when","comm"],
["They had just got home when it began to pour.","HARDLY","Hardly had they got home when it began to pour.","hardly had they got home|when","env"]]);

RV.tr("Adj/Adv + though/as + S + V (dù… đến đâu)","Cấu trúc: Although + S + be + adj → Adj + though/as + S + be, … Nghĩa: dù… đến mấy. Tính từ đưa lên đầu câu, không có 'so/very'.",2,[
["Although he was tired, he kept working.","THOUGH","Tired though he was, he kept working.","tired though he was","succ"],
["Although the task was difficult, we finished it.","AS","Difficult as the task was, we finished it.","difficult as the task was","work"],
["Although she is young, she is very wise.","THOUGH","Young though she is, she is very wise.","young though she is","feel"],
["Although the hotel was cheap, it was clean.","AS","Cheap as the hotel was, it was clean.","cheap as the hotel was","travel"],
["Although it was late, the streets were busy.","THOUGH","Late though it was, the streets were busy.","late though it was","life"]]);

RV.tr("Had it not been for… / But for… (câu điều kiện loại 3 rút gọn)","Cấu trúc: Without + N, S + would have V3 ↔ Had it not been for + N, S + would have V3 (đảo ngữ loại 3). But for + N cũng tương đương. Loại 2: Were it not for + N, S + would + V.",2,[
["Without your help, I would have failed.","HAD","Had it not been for your help, I would have failed.","had it not been for","succ"],
["If it hadn't been for the rain, we would have won.","BUT","But for the rain, we would have won.","but for the rain","env"],
["Without the map, we would have got lost.","HAD","Had it not been for the map, we would have got lost.","had it not been for the map","travel"],
["If it weren't for my parents, I couldn't study abroad.","WERE","Were it not for my parents, I couldn't study abroad.|Were it not for my parents, I could not study abroad.","were it not for","work"],
["We would have missed the flight without the taxi driver.","HAD","Had it not been for the taxi driver, we would have missed the flight.","had it not been for the taxi driver","travel"],
["Without the doctor's quick action, he would have died.","BUT","But for the doctor's quick action, he would have died.","but for the doctor's quick action","health"]]);

RV.tr("Should + S + V / Were + S + to V / Had + S + V3 (đảo ngữ điều kiện)","Đảo ngữ điều kiện: loại 1: If + S + V → Should + S + V. Loại 2: If + S + were/V2 → Were + S + (to V). Loại 3: If + S + had V3 → Had + S + V3. Bỏ 'if'.",2,[
["If you need anything, call me.","SHOULD","Should you need anything, call me.|Should you need anything, please call me.","should you need","comm"],
["If I were you, I would apologise.","WERE","Were I you, I would apologise.","were i you","feel"],
["If we had known, we would have helped.","HAD","Had we known, we would have helped.","had we known","feel"],
["If the weather is bad, the match will be cancelled.","SHOULD","Should the weather be bad, the match will be cancelled.","should the weather be bad","env"],
["If he had studied harder, he would have passed.","HAD","Had he studied harder, he would have passed.","had he studied harder","succ"],
["If you see Lan, tell her to call me.","SHOULD","Should you see Lan, tell her to call me.","should you see lan","comm"]]);

RV.tr("would rather + S + V2 / had V3 (muốn ai làm/đã không làm)","Cấu trúc: S1 + would rather + S2 + V quá khứ đơn (mong ai làm gì ở hiện tại) / had V3 (tiếc về quá khứ). Thay cho I wish… / I prefer you to…",2,[
["I wish you hadn't told him.","RATHER","I'd rather you hadn't told him.|I would rather you had not told him.","rather you had not told","feel"],
["I'd prefer you to come tomorrow.","RATHER","I'd rather you came tomorrow.|I would rather you came tomorrow.","rather you came","time"],
["My parents don't want me to go out tonight.","RATHER","My parents would rather I didn't go out tonight.|My parents would rather I did not go out tonight.","would rather i did not go out","feel"],
["I wish she hadn't sold the old house.","RATHER","I'd rather she hadn't sold the old house.|I would rather she had not sold the old house.","rather she had not sold","life"],
["The teacher wants us to hand in our work on time.","RATHER","The teacher would rather we handed in our work on time.","would rather we handed in","work"]]);

RV.tr("It's only a matter of time before…","Cấu trúc: It's only a matter of time before + S + V (hiện tại đơn). Nghĩa: sớm muộn gì cũng… Thay cho Sooner or later… / … will certainly happen soon.",2,[
["Sooner or later they will find out.","MATTER","It's only a matter of time before they find out.|It is only a matter of time before they find out.","matter of time before they find out","time"],
["Sooner or later, someone will get hurt.","MATTER","It's only a matter of time before someone gets hurt.","matter of time before someone gets hurt","life"],
["The old bridge will certainly collapse soon.","MATTER","It's only a matter of time before the old bridge collapses.","matter of time before the old bridge collapses","env"],
["Sooner or later she will become famous.","TIME","It's only a matter of time before she becomes famous.","matter of time before she becomes famous","media"],
["Prices will rise again sooner or later.","MATTER","It's only a matter of time before prices rise again.","matter of time before prices rise","money"]]);

RV.tr("Come what may / Whatever happens","Cấu trúc: Come what may, + mệnh đề. Nghĩa: dù có chuyện gì xảy ra. Thay cho Whatever happens / No matter what happens.",2,[
["Whatever happens, I'll support you.","COME","Come what may, I'll support you.|Come what may, I will support you.","come what may","feel"],
["No matter what happens, we'll finish the project.","COME","Come what may, we'll finish the project.|Come what may, we will finish the project.","come what may","work"],
["Whatever happens, she will keep her promise.","MAY","Come what may, she will keep her promise.","come what may","comm"],
["I'll be there on time whatever happens.","COME","Come what may, I'll be there on time.|I'll be there on time, come what may.","come what may","time"],
["No matter what happens, the show must go on.","COME","Come what may, the show must go on.","come what may","media"]]);

RV.tr("It goes without saying that…","Cấu trúc: It goes without saying that + mệnh đề. Nghĩa: hiển nhiên là, khỏi phải nói. Thay cho Obviously / Clearly / Of course.",2,[
["Obviously, health matters more than money.","SAYING","It goes without saying that health matters more than money.","goes without saying that","life"],
["Of course, you must be on time for the exam.","SAYING","It goes without saying that you must be on time for the exam.","goes without saying that","work"],
["Clearly, smoking is bad for you.","GOES","It goes without saying that smoking is bad for you.","goes without saying that","health"],
["Everyone knows that practice makes perfect.","SAYING","It goes without saying that practice makes perfect.","goes without saying that","succ"],
["Obviously, we can't swim when there's a storm.","SAYING","It goes without saying that we can't swim when there's a storm.|It goes without saying that we cannot swim when there is a storm.","goes without saying that","env"]]);

RV.tr("It was not until… that… / Not until… did…","Cấu trúc: S + didn't + V + until + thời điểm/mệnh đề → It was not until + thời điểm/mệnh đề + that + S + V2. Đảo ngữ: Not until + … + did + S + V. Nghĩa: mãi đến khi… mới…",2,[
["I didn't know the truth until yesterday.","UNTIL","It was not until yesterday that I knew the truth.|Not until yesterday did I know the truth.|It wasn't until yesterday that I knew the truth.","until yesterday","comm"],
["She didn't start writing until she was forty.","WAS","It was not until she was forty that she started writing.|It wasn't until she was forty that she started writing.|It was not until she was forty that she began writing.","until she was forty that she","media"],
["We didn't realise our mistake until the end.","UNTIL","Not until the end did we realise our mistake.|It was not until the end that we realised our mistake.|It wasn't until the end that we realised our mistake.","until the end","succ"],
["He didn't learn to swim until he was twelve.","NOT","It was not until he was twelve that he learnt to swim.|It was not until he was twelve that he learned to swim.|Not until he was twelve did he learn to swim.","until he was twelve","health"],
["The rain didn't stop until midnight.","UNTIL","It was not until midnight that the rain stopped.|Not until midnight did the rain stop.|It wasn't until midnight that the rain stopped.","until midnight","env"],
["I only understood the lesson when the teacher explained it again.","UNTIL","It was not until the teacher explained it again that I understood the lesson.|Not until the teacher explained it again did I understand the lesson.|It wasn't until the teacher explained it again that I understood the lesson.","until the teacher explained it again","work"]]);

RV.tr("Only when / Only after / Only by… + trợ động từ + S + V","Đảo ngữ với Only: Only when/after/by/if + … + trợ động từ (did/do/can/will…) + S + V. Phần đảo ngữ nằm ở mệnh đề chính, không phải sau 'only'.",2,[
["I understood the problem only when I read the report.","ONLY","Only when I read the report did I understand the problem.","only when i read the report did i understand","work"],
["You can improve only by practising every day.","ONLY","Only by practising every day can you improve.","only by practising every day can you improve","succ"],
["We went home only after the rain had stopped.","ONLY","Only after the rain had stopped did we go home.","only after the rain had stopped did we go home","env"],
["She realised how much she loved him only when he left.","ONLY","Only when he left did she realise how much she loved him.|Only when he left did she realize how much she loved him.","only when he left did she","feel"],
["You will see results only if you work hard.","ONLY","Only if you work hard will you see results.","only if you work hard will you see","succ"]]);

RV.tr("wish / regret + V-ing / If only","Cấu trúc: S + regret + V-ing / having V3 (hối hận vì đã làm) ↔ S + wish + S + had V3. Hiện tại: S + wish + S + V2 (ước điều trái hiện tại). If only… = giá mà.",2,[
["I'm sorry I didn't study harder.","REGRET","I regret not studying harder.|I regret not having studied harder.","regret not","succ"],
["He regrets selling his old car.","WISHES","He wishes he hadn't sold his old car.|He wishes he had not sold his old car.","wishes he had not sold","money"],
["It's a pity I can't speak French.","WISH","I wish I could speak French.","wish i could speak french","comm"],
["I'm sorry I shouted at you.","REGRET","I regret shouting at you.|I regret having shouted at you.","regret","feel"],
["It's a shame we didn't take more photos.","ONLY","If only we had taken more photos.","if only we had taken","travel"],
["She is sorry that she missed the party.","WISHES","She wishes she hadn't missed the party.|She wishes she had not missed the party.","wishes she had not missed","life"]]);

RV.tr("be on the verge of / be about to / be on the point of + V-ing","Cấu trúc: be on the verge/point of + V-ing = be about to + V: sắp sửa, chuẩn bị (ngay lập tức).",2,[
["The company is about to go bankrupt.","VERGE","The company is on the verge of going bankrupt.|The company is on the verge of bankruptcy.","on the verge of","money"],
["I was just going to call you.","POINT","I was on the point of calling you.","on the point of calling","comm"],
["Many species will soon die out.","VERGE","Many species are on the verge of dying out.|Many species are on the verge of extinction.","on the verge of","env"],
["She was about to cry when he arrived.","VERGE","She was on the verge of tears when he arrived.|She was on the verge of crying when he arrived.","on the verge of","feel"],
["We were about to leave when it started raining.","POINT","We were on the point of leaving when it started raining.","on the point of leaving","time"]]);

RV.tr("take sth for granted / take sth into account","take sth for granted = coi là đương nhiên (không trân trọng). take sth into account / take into account sth = tính đến, xem xét.",2,[
["Many people don't appreciate clean water.","GRANTED","Many people take clean water for granted.","take clean water for granted","env"],
["Children often think their parents' love is automatic.","GRANTED","Children often take their parents' love for granted.","take their parents' love for granted","feel"],
["The teacher considered my illness when marking my test.","ACCOUNT","The teacher took my illness into account when marking my test.","took my illness into account","work"],
["You must consider the cost of transport.","ACCOUNT","You must take the cost of transport into account.|You must take into account the cost of transport.","take","money"],
["Don't assume that your friends will always be there.","GRANTED","Don't take your friends for granted.|Don't take it for granted that your friends will always be there.","for granted","feel"]]);

RV.tr("No matter how / what / who… (dù… đến đâu)","Cấu trúc: However + adj/adv + S + V = No matter how + adj/adv + S + V. Whatever = No matter what. Nghĩa: dù… thế nào đi nữa.",2,[
["However hard I tried, I couldn't open the door.","MATTER","No matter how hard I tried, I couldn't open the door.|No matter how hard I tried, I could not open the door.","no matter how hard i tried","succ"],
["Whatever you say, I won't change my mind.","MATTER","No matter what you say, I won't change my mind.|No matter what you say, I will not change my mind.","no matter what you say","comm"],
["However rich he is, he isn't happy.","MATTER","No matter how rich he is, he isn't happy.|No matter how rich he is, he is not happy.","no matter how rich he is","money"],
["Whoever calls, tell them I'm busy.","MATTER","No matter who calls, tell them I'm busy.","no matter who calls","comm"],
["However persistent my brother was, my parents could not be persuaded.","MATTER","No matter how persistent my brother was, my parents could not be persuaded.","no matter how persistent my brother was","feel"]]);

RV.tr("be bound to / be sure to / be likely to","Cấu trúc: S + be bound to + V = chắc chắn sẽ. It is (very) likely that S + V = S + be likely to + V: có khả năng.",3,[
["It is certain that she will pass the exam.","BOUND","She is bound to pass the exam.","bound to pass","succ"],
["He will certainly be late; he always is.","BOUND","He is bound to be late; he always is.","bound to be late","time"],
["It's likely that prices will rise.","LIKELY","Prices are likely to rise.","likely to rise","money"],
["There will certainly be problems with the new system.","BOUND","There are bound to be problems with the new system.","bound to be problems","work"],
["It is probable that the match will be cancelled.","LIKELY","The match is likely to be cancelled.","likely to be cancelled","env"]]);

RV.tr("Such + be + N + that… (đảo ngữ với such)","Cấu trúc: S + be + so + adj + that… → Such + be + (the/his…) + danh từ + that… Nghĩa: … đến mức mà. Đổi tính từ thành danh từ (loud → the noise, popular → his popularity).",3,[
["The noise was so loud that nobody could sleep.","SUCH","Such was the noise that nobody could sleep.|Such was the noise that no one could sleep.","such was the noise that","life"],
["The storm was so strong that trees fell down.","SUCH","Such was the strength of the storm that trees fell down.","such was the strength of the storm that","env"],
["He was so popular that everyone wanted to meet him.","SUCH","Such was his popularity that everyone wanted to meet him.","such was his popularity that","media"],
["Her anger was so great that she couldn't speak.","SUCH","Such was her anger that she couldn't speak.|Such was her anger that she could not speak.","such was her anger that","feel"],
["The demand was so high that the shop sold out in an hour.","SUCH","Such was the demand that the shop sold out in an hour.","such was the demand that","money"]]);

RV.tr("So + adj/adv + trợ động từ + S + that… (đảo ngữ với so)","Cấu trúc: S + be/V + so + adj/adv + that… → So + adj/adv + be/trợ động từ + S + that… Nghĩa: … đến nỗi mà.",3,[
["The test was so hard that half the class failed.","SO","So hard was the test that half the class failed.","so hard was the test that","work"],
["She spoke so quietly that nobody heard her.","SO","So quietly did she speak that nobody heard her.|So quietly did she speak that no one heard her.","so quietly did she speak that","comm"],
["The film was so boring that we left early.","SO","So boring was the film that we left early.","so boring was the film that","media"],
["He ran so fast that he broke the record.","SO","So fast did he run that he broke the record.","so fast did he run that","succ"],
["The water was so clear that we could see the fish.","SO","So clear was the water that we could see the fish.","so clear was the water that","env"]]);

RV.tr("Little did + S + know/realise… (đâu ngờ rằng)","Đảo ngữ: S + didn't know/realise + mệnh đề → Little did + S + know/realise/think + (that) + mệnh đề. Nghĩa: hoàn toàn không ngờ.",3,[
["He didn't realise he was being watched.","LITTLE","Little did he realise he was being watched.|Little did he realise that he was being watched.|Little did he realize he was being watched.|Little did he realize that he was being watched.|Little did he know he was being watched.|Little did he know that he was being watched.","little did he","feel"],
["She had no idea that her life was about to change.","LITTLE","Little did she know that her life was about to change.|Little did she know her life was about to change.|Little did she realise that her life was about to change.","little did she","life"],
["We didn't think that the small shop would become famous.","LITTLE","Little did we think that the small shop would become famous.|Little did we think the small shop would become famous.|Little did we know that the small shop would become famous.","little did we","money"],
["I didn't know that he was my teacher's son.","LITTLE","Little did I know that he was my teacher's son.|Little did I know he was my teacher's son.","little did i know","comm"],
["They didn't suspect that the money was fake.","LITTLE","Little did they suspect that the money was fake.|Little did they suspect the money was fake.|Little did they know that the money was fake.","little did they","money"]]);

RV.tr("Try as + S + might (dù cố gắng đến mấy)","Cấu trúc: No matter how hard + S + tried, … → Try as + S + might, … Nghĩa: dù cố gắng đến đâu. 'Might' giữ nguyên cho cả quá khứ.",3,[
["No matter how hard I tried, I couldn't open the jar.","MIGHT","Try as I might, I couldn't open the jar.|Try as I might, I could not open the jar.","try as i might","succ"],
["However hard she tried, she couldn't remember his name.","MIGHT","Try as she might, she couldn't remember his name.|Try as she might, she could not remember his name.","try as she might","comm"],
["Although we tried very hard, we couldn't win.","TRY","Try as we might, we couldn't win.|Try as we might, we could not win.","try as we might","succ"],
["No matter how hard he tried, he couldn't sleep.","MIGHT","Try as he might, he couldn't sleep.|Try as he might, he could not sleep.","try as he might","health"],
["However hard they tried, they couldn't find the key.","MIGHT","Try as they might, they couldn't find the key.|Try as they might, they could not find the key.","try as they might","life"]]);

RV.tr("Many a + danh từ số ít + động từ số ít","Cấu trúc: Many + N số nhiều + V số nhiều → Many a + N số ít + V số ít. Nghĩa: nhiều (văn trang trọng).",3,[
["Many students have made this mistake.","MANY","Many a student has made this mistake.","many a student has","work"],
["Many travellers have been lost in this forest.","MANY","Many a traveller has been lost in this forest.","many a traveller has","travel"],
["Many people have dreamed of becoming famous.","MANY","Many a person has dreamed of becoming famous.|Many a person has dreamt of becoming famous.","many a person has","media"],
["Many ships have sunk near these rocks.","MANY","Many a ship has sunk near these rocks.","many a ship has sunk","env"],
["Many parents have worried about their children's screen time.","MANY","Many a parent has worried about their children's screen time.|Many a parent has worried about his or her children's screen time.","many a parent has worried","media"]]);

RV.tr("could not have been + comparative / never + so…","Cấu trúc: It was the + superlative + … → It could not have been + comparative / S + have never + V3 + such/so… Nghĩa: không thể… hơn được nữa.",3,[
["It was the best day of my life.","BETTER","The day could not have been better.|It could not have been a better day.|My day could not have been better.","could not have been","feel"],
["The timing was perfect.","BETTER","The timing could not have been better.","could not have been better","time"],
["It was the worst holiday we have ever had.","WORSE","The holiday could not have been worse.|We could not have had a worse holiday.","could not have","travel"],
["This is the most delicious meal I have ever eaten.","NEVER","I have never eaten such a delicious meal.|I have never eaten a more delicious meal.","never eaten","life"],
["It is the most beautiful beach I have ever seen.","NEVER","I have never seen such a beautiful beach.|I have never seen a more beautiful beach.","never seen","travel"]]);

RV.tr("lest + S + (should) + V (vì sợ rằng)","Cấu trúc: so that + S + wouldn't + V → lest + S + (should) + V nguyên mẫu. Nghĩa: kẻo, vì sợ rằng (rất trang trọng). Không thêm 'not' sau lest.",3,[
["She wrote it down so that she wouldn't forget it.","LEST","She wrote it down lest she forget it.|She wrote it down lest she should forget it.","lest she","comm"],
["He spoke quietly so that he wouldn't wake the baby.","LEST","He spoke quietly lest he wake the baby.|He spoke quietly lest he should wake the baby.","lest he","life"],
["We left early because we were afraid of missing the train.","LEST","We left early lest we miss the train.|We left early lest we should miss the train.","lest we","travel"],
["She checked the door twice in case thieves broke in.","LEST","She checked the door twice lest thieves break in.|She checked the door twice lest thieves should break in.","lest thieves","life"],
["Take notes so that you don't forget the details.","LEST","Take notes lest you forget the details.|Take notes lest you should forget the details.","lest you","work"]]);

RV.tr("Under no circumstances / On no account / In no way + trợ động từ + S + V","Đảo ngữ với cụm phủ định: Under no circumstances / On no account / At no time / In no way + trợ động từ + S + V. Nghĩa: tuyệt đối không, trong mọi trường hợp đều không.",3,[
["You must not open this door in any circumstances.","CIRCUMSTANCES","Under no circumstances must you open this door.|Under no circumstances should you open this door.","under no circumstances","life"],
["Students must never use phones during the exam.","ACCOUNT","On no account must students use phones during the exam.|On no account should students use phones during the exam.","on no account","work"],
["I was never told about the change of plan.","TIME","At no time was I told about the change of plan.","at no time was i told","comm"],
["You should not leave the baby alone for any reason.","ACCOUNT","On no account should you leave the baby alone.|On no account must you leave the baby alone.","on no account","feel"],
["This decision does not affect your grade at all.","WAY","In no way does this decision affect your grade.","in no way does this decision affect","work"]]);

RV.tr("Not only + trợ động từ + S + V, but… also…","Đảo ngữ: S + V + not only… but also… → Not only + trợ động từ + S + V, but + S + also + V. Phần đảo ngữ ở vế 'not only'.",3,[
["She sings well and she also plays the piano.","ONLY","Not only does she sing well, but she also plays the piano.|Not only does she sing well but she also plays the piano.","not only does she sing well","media"],
["He was late and he also forgot his homework.","ONLY","Not only was he late, but he also forgot his homework.|Not only was he late but he also forgot his homework.","not only was he late","work"],
["The hotel was cheap and it was also very clean.","ONLY","Not only was the hotel cheap, but it was also very clean.|Not only was the hotel cheap but it was also very clean.","not only was the hotel cheap","travel"],
["The storm destroyed houses and it also damaged crops.","ONLY","Not only did the storm destroy houses, but it also damaged crops.|Not only did the storm destroy houses but it also damaged crops.","not only did the storm destroy houses","env"],
["She won the race and she also broke the record.","ONLY","Not only did she win the race, but she also broke the record.|Not only did she win the race but she also broke the record.","not only did she win the race","succ"]]);

RV.tr("Were it not for… / If it were not for… (điều kiện loại 2)","Cấu trúc: Without + N, S + would + V (hiện tại) ↔ Were it not for + N / If it were not for + N, S + would + V.",3,[
["Without the internet, our lives would be very different.","WERE","Were it not for the internet, our lives would be very different.","were it not for the internet","media"],
["If it weren't for his help, I would be lost.","WERE","Were it not for his help, I would be lost.","were it not for his help","feel"],
["Without water, nothing could live on Earth.","WERE","Were it not for water, nothing could live on Earth.","were it not for water","env"],
["Without her scholarship, she couldn't afford university.","WERE","Were it not for her scholarship, she couldn't afford university.|Were it not for her scholarship, she could not afford university.","were it not for her scholarship","money"],
["The town would be empty without tourists.","WERE","Were it not for tourists, the town would be empty.|Were it not for the tourists, the town would be empty.","were it not for","travel"]]);

RV.tr("make a point of + V-ing / make sure","make a point of + V-ing: luôn cố ý làm gì vì cho là quan trọng. Thay cho always + V / be careful to + V.",3,[
["She always remembers to thank the bus driver.","POINT","She makes a point of thanking the bus driver.","makes a point of thanking","comm"],
["He always reads the news before work.","POINT","He makes a point of reading the news before work.","makes a point of reading","media"],
["I always try to visit my grandparents every Sunday.","POINT","I make a point of visiting my grandparents every Sunday.","make a point of visiting","life"],
["Our teacher always learns every student's name.","POINT","Our teacher makes a point of learning every student's name.","makes a point of learning","work"],
["My father deliberately turns off all the lights before bed.","POINT","My father makes a point of turning off all the lights before bed.","makes a point of turning off","env"]]);

RV.tr("in the event of + N / in the event that + S + V","Cấu trúc: If there is + N / If + S + V → In the event of + N / In the event that + S + V. Nghĩa: trong trường hợp (văn trang trọng, thông báo).",3,[
["If there is a fire, leave the building immediately.","EVENT","In the event of a fire, leave the building immediately.","in the event of a fire","life"],
["If it rains, the concert will be held indoors.","EVENT","In the event of rain, the concert will be held indoors.|In the event that it rains, the concert will be held indoors.","in the event","env"],
["If the flight is cancelled, you will get a refund.","EVENT","In the event of the flight being cancelled, you will get a refund.|In the event that the flight is cancelled, you will get a refund.|In the event of a cancellation, you will get a refund.","in the event","travel"],
["If there is an emergency, call this number.","EVENT","In the event of an emergency, call this number.","in the event of an emergency","health"],
["If the team wins, there will be a parade.","EVENT","In the event that the team wins, there will be a parade.|In the event of the team winning, there will be a parade.|In the event of a win, there will be a parade.","in the event","succ"]]);

RV.tr("have/get + sth + V3 (nhờ/thuê ai làm)","Cấu trúc truyền khiến bị động: have/get + vật + V3 (by sb). Nghĩa: nhờ/thuê người khác làm gì. Chủ động: have + sb + V / get + sb + to V.",1,[
["A mechanic repaired my bike yesterday.","HAD","I had my bike repaired yesterday.|I had my bike repaired by a mechanic yesterday.","had my bike repaired","life"],
["Someone cuts her hair every month.","HAS","She has her hair cut every month.","has her hair cut","life"],
["The photographer will take our photo tomorrow.","HAVING","We are having our photo taken tomorrow.|We are having our photo taken by the photographer tomorrow.","having our photo taken","media"],
["I asked my brother to fix my computer.","GOT","I got my brother to fix my computer.|I got my computer fixed by my brother.","got","media"],
["They are painting our house this week.","HAVING","We are having our house painted this week.","having our house painted","life"],
["A dentist checked my teeth last week.","HAD","I had my teeth checked last week.|I had my teeth checked by a dentist last week.","had my teeth checked","health"]]);

RV.tr("Câu bị động (passive voice)","Cấu trúc: S + be (chia theo thì) + V3 (+ by O). Giữ nguyên thì của câu gốc; chuyển tân ngữ thành chủ ngữ. Bỏ 'by people/someone'.",1,[
["Someone stole my phone yesterday.","WAS","My phone was stolen yesterday.","was stolen","life"],
["They are building a new school in our village.","BEING","A new school is being built in our village.","is being built","life"],
["People speak English all over the world.","SPOKEN","English is spoken all over the world.","is spoken","comm"],
["The teacher has marked all the tests.","BEEN","All the tests have been marked by the teacher.|All the tests have been marked.","have been marked","work"],
["They will announce the results next week.","BE","The results will be announced next week.","will be announced","work"],
["You must finish the report by Friday.","BE","The report must be finished by Friday.","must be finished","work"]]);

RV.tr("Câu gián tiếp với động từ tường thuật (advise, warn, remind, accuse…)","Cấu trúc: advise/warn/remind/encourage + O + (not) to V; accuse + O + of + V-ing; apologise for + V-ing; deny + V-ing; admit + V-ing. Động từ tường thuật thay cho 'said'.",2,[
["\"You should take a break,\" the doctor said to me.","ADVISED","The doctor advised me to take a break.","advised me to take a break","health"],
["\"Don't touch the wire!\" he said to the children.","WARNED","He warned the children not to touch the wire.","warned the children not to touch","life"],
["\"Remember to lock the door,\" Mum said to me.","REMINDED","Mum reminded me to lock the door.","reminded me to lock","life"],
["\"You stole my pen!\" Nam said to Minh.","ACCUSED","Nam accused Minh of stealing his pen.","accused minh of stealing","comm"],
["\"I'm sorry I'm late,\" she said.","APOLOGISED","She apologised for being late.|She apologised for coming late.","apologised for","comm"],
["\"I didn't break the window,\" said Tom.","DENIED","Tom denied breaking the window.|Tom denied having broken the window.","tom denied","comm"]]);

RV.tr("not… until / the moment / once (thời gian)","The moment / As soon as / Once + S + V, … đều nghĩa 'ngay khi'. Có thể viết lại câu với 'when… immediately'.",1,[
["When he got home, he immediately went to bed.","MOMENT","The moment he got home, he went to bed.","the moment he got home","health"],
["As soon as I saw her, I knew something was wrong.","MOMENT","The moment I saw her, I knew something was wrong.","the moment i saw her","feel"],
["When you finish your work, you can go home.","ONCE","Once you finish your work, you can go home.|Once you have finished your work, you can go home.","once you","work"],
["As soon as the bell rang, the students ran out.","MOMENT","The moment the bell rang, the students ran out.","the moment the bell rang","work"],
["After you have read the book, give it back to me.","ONCE","Once you have read the book, give it back to me.|Once you read the book, give it back to me.","once you","life"]]);

RV.tr("It's + adj + of sb + to V / It's + adj + for sb + to V","It's + adj (kind, nice, rude, careless…) + of sb + to V: nhận xét tính cách. It's + adj (easy, hard, important…) + for sb + to V: nhận xét sự việc.",1,[
["You were kind to help me.","OF","It was kind of you to help me.","kind of you to help me","feel"],
["He was rude to leave without saying goodbye.","OF","It was rude of him to leave without saying goodbye.","rude of him to leave","comm"],
["Learning Chinese is hard for me.","FOR","It is hard for me to learn Chinese.|It's hard for me to learn Chinese.","hard for me to learn chinese","comm"],
["Children must wear helmets; it's important.","FOR","It is important for children to wear helmets.|It's important for children to wear helmets.","important for children to wear helmets","health"],
["She was careless to lose her passport.","OF","It was careless of her to lose her passport.","careless of her to lose","travel"],
["Saving money is not easy for students.","FOR","It is not easy for students to save money.|It isn't easy for students to save money.","easy for students to save money","money"]]);
