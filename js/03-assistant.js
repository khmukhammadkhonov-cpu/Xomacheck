/* Xomacheck · Помощник Xoma: локальный анализ, советы, прогнозы, чат */
/* ===== AI assistant: local analysis, tips and forecasts ===== */
const ME_NAME='Xoma';
const AT={ru:{
hello:'Привет! Это Xoma 👋 Я сделал это приложение и сам посмотрю на твои деньги: где утекает, сколько останется и как отложить больше. Спрашивай что угодно про траты, доходы, накопления и долги — или жми кнопки ниже.',
empty:'Пока мне не на что смотреть 🙂 Добавь несколько трат и доход — и я сразу посчитаю прогноз и подскажу, где сэкономить.',
demo:'Сейчас на экране примеры трат, считаю по ним. Добавь свои — и я переключусь на твои данные.',
q_fc:'📈 Прогноз',q_tips:'💡 Как сэкономить',q_day:'🎯 Лимит на день',q_next:'🔮 Следующий месяц',q_cmp:'⚖ Сравни с прошлым',q_goal:'🏦 Накопить 5 млн',q_trend:'📅 По месяцам',q_sum:'📊 Разбор месяца',q_big:'💸 Крупные траты',q_week:'🗓 Эта неделя',q_inc:'💵 Доходы',q_cush:'🛟 Подушка',q_help:'❓ Что ты умеешь',
fc_title:'<b>Прогноз до конца месяца</b>',fc_spent:'Сейчас {0}-е число, ты уже потратил <b>{1}</b> — это примерно {2} в день.',fc_end:'Если темп сохранится, к концу месяца выйдет около <b>{0}</b>.',fc_vs:'Это на {0}% {1}, чем в среднем за прошлые месяцы ({2}).',more:'больше',less:'меньше',fc_cats:'Куда уйдут деньги к концу месяца:',fc_inc:'Доход за месяц: <b>{0}</b>.',fc_debt:'Ещё платежи по долгам: {0}.',fc_left:'В итоге останется примерно <b>{0}</b> 👍 Советую сразу отложить хотя бы половину.',fc_over:'Не хватит примерно <b>{0}</b> ⚠ Чтобы уложиться, до конца месяца держись в пределах <b>{1}</b> в день.',fc_noinc:'Доход за этот месяц не указан — впиши его зелёным «+», и я посчитаю, сколько останется.',
nx_title:'<b>Прогноз на {0}</b>',nx_exp:'Траты: около <b>{0}</b>',nx_inc:'Доход: около <b>{0}</b>',nx_bal:'Можно отложить: <b>{0}</b> 💰 Это {1}% дохода.',nx_neg:'Минус: <b>{0}</b> — лучше заранее урезать необязательные траты.',nx_basis:'Считал по среднему за последние {0} мес.',nx_basis1:'Данных пока мало, считал по текущему месяцу — со временем прогноз будет точнее.',nx_cats:'Скорее всего больше всего уйдёт на:',
day_ok:'До конца месяца ({0} дн.) можно тратить до <b>{1}</b> в день — так уложишься в доход.',day_save:'Если хочешь отложить 10% дохода ({0}) — держись в пределах <b>{1}</b> в день.',day_now:'Сейчас ты в среднем тратишь {0} в день.',day_over:'Бюджет этого месяца уже превышен на <b>{0}</b>. Пару дней лучше обойтись только самым нужным.',
sum_title:'<b>Разбор: {0}</b>',sum_line:'Потрачено <b>{0}</b>, доход <b>{1}</b>, покупок: {2}.',sum_avg:'Средний чек — {0}, в среднем в день — {1}.',sum_rate:'Ты сохраняешь {0}% дохода.',sum_top:'Куда ушли деньги:',sum_wd:'Самый «дорогой» день недели — <b>{0}</b>.',sum_big:'Самая крупная трата: {0} — {1}.',
tips_title:'<b>Мои советы тебе 💡</b>',
t_over:'Ты идёшь к перерасходу на {0}. Держись в пределах {1} в день до конца месяца — и всё будет ок.',
t_share:'На «{0}» уходит {1}% всех трат. Сократишь на 20% — сэкономишь ~{2} в месяц, а за год это ~{3}.',
t_grow:'Траты на «{0}» выросли на {1}% по сравнению с обычным месяцем (+{2}). Посмотри, что изменилось — часто это пара спонтанных покупок.',
t_small:'{0} мелких покупок в этом месяце дали в сумме {1}. Мелочи незаметно съедают бюджет — попробуй неделю без перекусов и кофе навынос.',
t_fun:'Кафе, покупки и развлечения — {0}% твоих трат. По правилу 50/30/20 на «хотелки» лучше тратить не больше 30%.',
t_save:'Откладывай 10% дохода (~{0}) сразу в день зарплаты, ещё до трат. Так за год соберётся ~{1}.',
t_good:'Ты молодец! Если так продолжится, в конце месяца останется ~{0}. Отложи часть сразу, пока не потратил.',
t_wd:'Больше всего ты тратишь в день недели «{0}». Планируй его заранее: список покупок и лимит.',
t_noinc:'Впиши свой доход — тогда я скажу, сколько можно тратить в день и сколько откладывать.',
t_debt:'Платежи по долгам в этом месяце: {0}. Сначала закрывай долг с самым большим процентом.',
t_cafe:'Готовить дома 2–3 раза в неделю вместо кафе — самый простой способ сэкономить.',
t_24h:'Перед покупкой дороже {0} выжди 24 часа. Половина «очень нужных» вещей потом уже не нужна.',
t_default:'Записывай каждую трату — через месяц я дам точные советы.',
cat_line:'В этом месяце: <b>{0}</b> (покупок: {1}, в среднем {2}).',cat_share:'Это {0}% всех твоих трат.',cat_avg:'Обычно в месяц: {0}.',cat_fc:'Прогноз до конца месяца: {0}.',cat_none:'В этом месяце трат на «{0}» нет.',cat_last:'Последние траты:',cat_cut:'Если урезать на 20%, сэкономишь ~{0} в месяц.',
inc_title:'<b>Доходы</b>',inc_line:'В этом месяце: <b>{0}</b>.',inc_avg:'В среднем за месяц: {0}.',inc_none:'Доход пока не записан. Нажми зелёный «+», чтобы добавить.',inc_by:'По источникам:',inc_next:'На {0} жду доход около <b>{1}</b>.',
cmp_title:'<b>Сравнение с прошлым месяцем</b>',cmp_same:'За первые {0} дн. этого месяца: <b>{1}</b>, за те же дни прошлого: <b>{2}</b>.',cmp_up:'Ты тратишь на {0}% больше 📈',cmp_down:'Ты тратишь на {0}% меньше 📉 Так держать!',cmp_eq:'Примерно одинаково.',cmp_full:'Весь прошлый месяц: {0}.',cmp_cats:'Сильнее всего изменились:',cmp_none:'За прошлый месяц данных нет — сравнить пока не с чем.',
big_title:'<b>Самые крупные траты за месяц</b>',big_share:'Эти {0} покупок — {1}% всех трат.',big_none:'В этом месяце трат пока нет.',
wk_title:'<b>{0}</b>',wk_today:'Сегодня',wk_yday:'Вчера',wk_week:'Эта неделя',wk_sum:'Потрачено <b>{0}</b> (покупок: {1}).',wk_none:'Трат нет 👌',wk_lim:'Твой дневной лимит сейчас — {0}.',
tr_title:'<b>Динамика по месяцам</b>',tr_line:'{0}: траты {1}, доход {2}',tr_avg:'В среднем: траты {0}, доход {1}.',tr_up:'Траты растут — стоит присмотреться.',tr_dn:'Траты снижаются — отличная работа 👏',
goal_title:'<b>Цель: накопить {0}</b>',goal_save:'Сейчас ты в среднем можешь откладывать <b>{0}</b> в месяц.',goal_m:'С таким темпом соберёшь примерно за <b>{0} мес.</b>',goal_plan:'Чтобы успеть за 6 мес., откладывай {0} в месяц (~{1} в день), за 12 мес. — {2} в месяц.',goal_neg:'Сейчас доход почти весь уходит на траты, поэтому копить не из чего. Начни с малого: срежь самую большую категорию на 20% — это ~{0} в месяц.',goal_tip:'Совет: открой отдельный счёт и переводи туда деньги в день зарплаты.',goal_nonum:'Напиши сумму цели, например: «хочу накопить 5 млн» — и я посчитаю срок и план.',
af_title:'<b>Хватит ли на покупку {0}?</b>',af_yes:'Да ✅ К концу месяца у тебя останется ~{0}, после покупки будет ~{1}.',af_tight:'Хватит, но впритык ⚠ После покупки останется всего ~{0}. Лучше подождать или поискать дешевле.',af_no:'Сейчас не хватает ~{0} ❌',af_wait:'Если откладывать {0} в месяц, соберёшь примерно за {1} мес.',af_noinc:'Впиши доход — тогда я скажу, хватит ли.',af_nonum:'Напиши цену, например: «хватит ли на телефон за 3 млн?»',af_tip:'Не бери в кредит то, что можно накопить за пару месяцев — переплата съест всю выгоду.',
dbt_title:'<b>Твои долги</b>',dbt_line:'{0}: осталось {1}{2}',dbt_mon:', в этом месяце внести {0}',dbt_total:'Всего осталось: <b>{0}</b>.',dbt_none:'Долгов нет 🎉 Так и держи.',dbt_tip:'Сначала гаси долг с самым высоким процентом, по остальным — минимальные платежи.',
cu_title:'<b>Подушка безопасности</b>',cu_line:'Это запас на 3–6 месяцев жизни, если вдруг пропадёт доход.',cu_need:'Для тебя это <b>{0}</b> – <b>{1}</b> (твои траты ~{2} в месяц).',cu_time:'Если откладывать {0} в месяц, минимальную подушку соберёшь за ~{1} мес.',cu_tip:'Держи её отдельно от карты, на которую тратишь.',
inv_title:'<b>Про вложения</b>',inv_1:'Сначала собери подушку безопасности на 3–6 месяцев трат.',inv_2:'Потом закрой дорогие долги — их процент почти всегда выше дохода от вложений.',inv_3:'Дальше можно рассматривать вклады в банке и другие варианты, но никогда не вкладывай последние деньги.',inv_d:'Я не финансовый консультант — это общие правила. Для конкретных решений спроси специалиста.',
rate_title:'<b>Сколько ты сохраняешь</b>',rate_line:'В этом месяце ожидаю: доход {0}, траты {1} — это <b>{2}%</b> дохода в запас.',rate_good:'Отлично! 20% и больше — хороший уровень.',rate_mid:'Неплохо, но целься в 20%.',rate_bad:'Пока почти ничего не остаётся. Начни хотя бы с 5–10%.',
help:'<b>Что я умею</b><ul><li>Прогноз трат и остатка до конца месяца и на следующий месяц</li><li>Советы, где сэкономить</li><li>Лимит трат на день</li><li>Сравнение с прошлым месяцем и динамика по месяцам</li><li>Траты по категориям: «сколько на кафе?», «транспорт»</li><li>Сегодня, вчера, эта неделя, крупные траты</li><li>Накопления: «хочу накопить 5 млн»</li><li>Покупки: «хватит ли на телефон за 3 млн?»</li><li>Долги, подушка безопасности, вложения, процент сбережений</li></ul>',
thanks:'Всегда пожалуйста 🙌 Если что — я тут.',
unk:'Не совсем понял вопрос 🤔 Попробуй так: «прогноз», «как сэкономить», «сколько на кафе», «сравни с прошлым месяцем», «хочу накопить 5 млн», «хватит ли на телефон за 3 млн». Или нажми «Что ты умеешь».',
ph:'Спроси про свои деньги…',title:'✨ Xoma-помощник',card:'Xoma-помощник',cardsub:'Xoma подскажет, как сэкономить, и спрогнозирует траты',send:'Отправить',you:'Вы',
mo:'мес.'
},uz:{
hello:"Salom! Bu Xoma 👋 Bu ilovani men yaratdim va pullaringizni o'zim ko'rib chiqaman: qayerga ketyapti, qancha qoladi va qanday ko'proq jamg'arish mumkin. Xarajat, daromad, jamg'arma va qarzlar haqida xohlagan savolni bering — yoki pastdagi tugmalarni bosing.",
empty:"Hozircha ko'radigan narsa yo'q 🙂 Bir nechta xarajat va daromad qo'shing — darhol prognoz qilib, qayerda tejash mumkinligini aytaman.",
demo:"Hozir ekranda namunaviy xarajatlar, shular bo'yicha hisoblayapman. O'zingiznikini qo'shing — men sizning ma'lumotlaringizga o'taman.",
q_fc:'📈 Prognoz',q_tips:'💡 Qanday tejash',q_day:'🎯 Kunlik limit',q_next:'🔮 Keyingi oy',q_cmp:"⚖ O'tgan oy bilan",q_goal:"🏦 5 mln jamg'arish",q_trend:"📅 Oylar bo'yicha",q_sum:'📊 Oy tahlili',q_big:'💸 Katta xarajatlar',q_week:'🗓 Shu hafta',q_inc:'💵 Daromadlar',q_cush:'🛟 Zaxira',q_help:'❓ Nima qila olasan',
fc_title:'<b>Oy oxirigacha prognoz</b>',fc_spent:"Bugun {0}-sana, siz allaqachon <b>{1}</b> sarfladingiz — kuniga taxminan {2}.",fc_end:"Shu sur'atda oy oxirida taxminan <b>{0}</b> bo'ladi.",fc_vs:"Bu o'tgan oylar o'rtachasidan ({2}) {0}% {1}.",more:"ko'p",less:'kam',fc_cats:'Oy oxirigacha pul qayerga ketadi:',fc_inc:'Oylik daromad: <b>{0}</b>.',fc_debt:"Yana qarz to'lovlari: {0}.",fc_left:'Natijada taxminan <b>{0}</b> qoladi 👍 Kamida yarmini darhol chetga qo\'ying.',fc_over:"Taxminan <b>{0}</b> yetmaydi ⚠ Sig'ish uchun oy oxirigacha kuniga <b>{1}</b> dan oshirmang.",fc_noinc:"Bu oy daromadi kiritilmagan — yashil «+» bilan kiriting, qancha qolishini hisoblab beraman.",
nx_title:'<b>{0} uchun prognoz</b>',nx_exp:'Xarajatlar: taxminan <b>{0}</b>',nx_inc:'Daromad: taxminan <b>{0}</b>',nx_bal:"Jamg'arish mumkin: <b>{0}</b> 💰 Bu daromadning {1}% i.",nx_neg:'Minus: <b>{0}</b> — keraksiz xarajatlarni oldindan qisqartiring.',nx_basis:"Oxirgi {0} oy o'rtachasi bo'yicha hisobladim.",nx_basis1:"Ma'lumot hozircha kam, joriy oy bo'yicha hisobladim — vaqt o'tib prognoz aniqroq bo'ladi.",nx_cats:"Eng ko'p ketishi mumkin:",
day_ok:"Oy oxirigacha ({0} kun) kuniga <b>{1}</b> gacha sarflash mumkin — shunda daromadga sig'asiz.",day_save:"Daromadning 10% ini ({0}) jamg'armoqchi bo'lsangiz — kuniga <b>{1}</b> dan oshirmang.",day_now:"Hozir kuniga o'rtacha {0} sarflayapsiz.",day_over:"Bu oy byudjeti <b>{0}</b> ga oshib ketdi. Bir necha kun faqat eng keraklisini oling.",
sum_title:'<b>Tahlil: {0}</b>',sum_line:'Sarflandi <b>{0}</b>, daromad <b>{1}</b>, xaridlar: {2}.',sum_avg:"O'rtacha chek — {0}, kuniga o'rtacha — {1}.",sum_rate:"Daromadning {0}% ini saqlab qolyapsiz.",sum_top:'Pul qayerga ketdi:',sum_wd:"Eng «qimmat» hafta kuni — <b>{0}</b>.",sum_big:'Eng katta xarajat: {0} — {1}.',
tips_title:'<b>Sizga maslahatlarim 💡</b>',
t_over:"Oy oxirida {0} ortiqcha sarf bo'lishi mumkin. Oy oxirigacha kuniga {1} dan oshirmang — hammasi joyida bo'ladi.",
t_share:"«{0}» ga barcha xarajatlarning {1}% i ketyapti. 20% ga qisqartirsangiz, oyiga ~{2}, yiliga esa ~{3} tejaysiz.",
t_grow:"«{0}» xarajatlari odatdagi oyga nisbatan {1}% ga oshdi (+{2}). Nima o'zgarganini ko'ring — ko'pincha bu bir-ikki o'ylanmagan xarid.",
t_small:"Bu oy {0} ta mayda xarid jami {1} bo'ldi. Mayda narsalar byudjetni bilintirmay yeydi — bir hafta gazak va olib ketiladigan qahvasiz yashab ko'ring.",
t_fun:"Kafe, xaridlar va ko'ngilochar — xarajatlaringizning {0}% i. 50/30/20 qoidasiga ko'ra «xohishlar» ga 30% dan ko'p sarflamagan ma'qul.",
t_save:"Daromadning 10% ini (~{0}) maosh kuni, sarflashdan oldin chetga qo'ying. Bir yilda ~{1} yig'iladi.",
t_good:"Barakalla! Shunday davom etsa, oy oxirida ~{0} qoladi. Sarflab yubormasdan bir qismini darhol jamg'aring.",
t_wd:"Eng ko'p sarf «{0}» kuni bo'ladi. Bu kunni oldindan rejalang: xaridlar ro'yxati va limit.",
t_noinc:"Daromadingizni kiriting — shunda kuniga qancha sarflash va qancha jamg'arish mumkinligini aytaman.",
t_debt:"Bu oy qarz to'lovlari: {0}. Avval foizi eng yuqori qarzni yoping.",
t_cafe:"Haftada 2–3 marta kafe o'rniga uyda ovqat qilish — tejashning eng oson yo'li.",
t_24h:"{0} dan qimmat xariddan oldin 24 soat kuting. «Juda kerakli» narsalarning yarmi keyin kerak bo'lmay qoladi.",
t_default:"Har bir xarajatni yozib boring — bir oydan keyin aniq maslahatlar beraman.",
cat_line:"Bu oy: <b>{0}</b> (xaridlar: {1}, o'rtacha {2}).",cat_share:'Bu barcha xarajatlaringizning {0}% i.',cat_avg:'Odatda oyiga: {0}.',cat_fc:'Oy oxirigacha prognoz: {0}.',cat_none:"Bu oy «{0}» ga xarajat yo'q.",cat_last:'Oxirgi xarajatlar:',cat_cut:"20% ga qisqartirsangiz, oyiga ~{0} tejaysiz.",
inc_title:'<b>Daromadlar</b>',inc_line:'Bu oy: <b>{0}</b>.',inc_avg:"Oyiga o'rtacha: {0}.",inc_none:"Daromad hali yozilmagan. Qo'shish uchun yashil «+» ni bosing.",inc_by:"Manbalar bo'yicha:",inc_next:"{0} oyida taxminan <b>{1}</b> kutyapman.",
cmp_title:"<b>O'tgan oy bilan solishtirish</b>",cmp_same:"Bu oyning birinchi {0} kunida: <b>{1}</b>, o'tgan oyning shu kunlarida: <b>{2}</b>.",cmp_up:"{0}% ko'proq sarflayapsiz 📈",cmp_down:'{0}% kamroq sarflayapsiz 📉 Barakalla!',cmp_eq:'Taxminan bir xil.',cmp_full:"O'tgan oy jami: {0}.",cmp_cats:"Eng ko'p o'zgarganlar:",cmp_none:"O'tgan oy bo'yicha ma'lumot yo'q — hozircha solishtirib bo'lmaydi.",
big_title:'<b>Oyning eng katta xarajatlari</b>',big_share:'Bu {0} ta xarid — barcha xarajatlarning {1}% i.',big_none:"Bu oy hali xarajat yo'q.",
wk_title:'<b>{0}</b>',wk_today:'Bugun',wk_yday:'Kecha',wk_week:'Shu hafta',wk_sum:'Sarflandi <b>{0}</b> (xaridlar: {1}).',wk_none:"Xarajat yo'q 👌",wk_lim:'Hozirgi kunlik limitingiz — {0}.',
tr_title:"<b>Oylar bo'yicha o'zgarish</b>",tr_line:'{0}: xarajat {1}, daromad {2}',tr_avg:"O'rtacha: xarajat {0}, daromad {1}.",tr_up:"Xarajatlar o'syapti — e'tibor bering.",tr_dn:'Xarajatlar kamayyapti — zo\'r natija 👏',
goal_title:"<b>Maqsad: {0} jamg'arish</b>",goal_save:"Hozir oyiga o'rtacha <b>{0}</b> jamg'arishingiz mumkin.",goal_m:"Shu sur'atda taxminan <b>{0} oyda</b> yig'asiz.",goal_plan:"6 oyda ulgurish uchun oyiga {0} (~kuniga {1}), 12 oyda — oyiga {2} chetga qo'ying.",goal_neg:"Hozir daromad deyarli to'liq sarflanyapti, jamg'arishga hech narsa qolmayapti. Kichikdan boshlang: eng katta kategoriyani 20% ga qisqartiring — bu oyiga ~{0}.",goal_tip:"Maslahat: alohida hisob oching va maosh kuni pulni o'sha yerga o'tkazing.",goal_nonum:"Maqsad summasini yozing, masalan: «5 mln jamg'armoqchiman» — muddat va rejani hisoblab beraman.",
af_title:'<b>{0} ga yetadimi?</b>',af_yes:'Ha ✅ Oy oxirida ~{0} qoladi, xariddan keyin ~{1} bo\'ladi.',af_tight:"Yetadi, lekin zo'rg'a ⚠ Xariddan keyin atigi ~{0} qoladi. Kutish yoki arzonroq izlash yaxshiroq.",af_no:'Hozir ~{0} yetmaydi ❌',af_wait:"Oyiga {0} jamg'arsangiz, taxminan {1} oyda yig'asiz.",af_noinc:'Daromadni kiriting — shunda yetish-yetmasligini aytaman.',af_nonum:"Narxini yozing, masalan: «3 mln lik telefonga yetadimi?»",af_tip:"Bir-ikki oyda yig'ish mumkin bo'lgan narsani kreditga olmang — ortiqcha to'lov butun foydani yeydi.",
dbt_title:'<b>Qarzlaringiz</b>',dbt_line:'{0}: qoldi {1}{2}',dbt_mon:", bu oy {0} to'lash kerak",dbt_total:'Jami qoldi: <b>{0}</b>.',dbt_none:"Qarz yo'q 🎉 Shunday davom eting.",dbt_tip:"Avval foizi eng yuqori qarzni yoping, qolganlariga minimal to'lov qiling.",
cu_title:'<b>Moliyaviy zaxira</b>',cu_line:"Bu daromad to'satdan to'xtasa, 3–6 oy yashash uchun zaxira.",cu_need:"Siz uchun bu <b>{0}</b> – <b>{1}</b> (xarajatlaringiz oyiga ~{2}).",cu_time:"Oyiga {0} jamg'arsangiz, minimal zaxirani ~{1} oyda yig'asiz.",cu_tip:'Uni sarflaydigan kartangizdan alohida saqlang.',
inv_title:'<b>Investitsiya haqida</b>',inv_1:"Avval 3–6 oylik xarajatga teng zaxira yig'ing.",inv_2:"Keyin qimmat qarzlarni yoping — ularning foizi deyarli har doim investitsiya daromadidan yuqori.",inv_3:"Shundan keyin bank omonatlari va boshqa variantlarni ko'rib chiqish mumkin, lekin hech qachon oxirgi pulni tikmang.",inv_d:"Men moliyaviy maslahatchi emasman — bu umumiy qoidalar. Aniq qarorlar uchun mutaxassisdan so'rang.",
rate_title:"<b>Qancha jamg'aryapsiz</b>",rate_line:"Bu oy kutilmoqda: daromad {0}, xarajat {1} — daromadning <b>{2}%</b> i zaxiraga.",rate_good:"Zo'r! 20% va undan ko'p — yaxshi daraja.",rate_mid:"Yomon emas, lekin 20% ni maqsad qiling.",rate_bad:"Hozircha deyarli hech narsa qolmayapti. Hech bo'lmasa 5–10% dan boshlang.",
help:"<b>Men nima qila olaman</b><ul><li>Oy oxirigacha va keyingi oy uchun xarajat va qoldiq prognozi</li><li>Qayerda tejash bo'yicha maslahatlar</li><li>Kunlik xarajat limiti</li><li>O'tgan oy bilan solishtirish va oylar bo'yicha o'zgarish</li><li>Kategoriyalar: «kafega qancha?», «transport»</li><li>Bugun, kecha, shu hafta, katta xarajatlar</li><li>Jamg'arma: «5 mln jamg'armoqchiman»</li><li>Xaridlar: «3 mln lik telefonga yetadimi?»</li><li>Qarzlar, zaxira, investitsiya, jamg'arish foizi</li></ul>",
thanks:"Arzimaydi 🙌 Kerak bo'lsa — shu yerdaman.",
unk:"Savolni to'liq tushunmadim 🤔 Masalan shunday so'rang: «prognoz», «qanday tejash», «kafega qancha», «o'tgan oy bilan solishtir», «5 mln jamg'armoqchiman», «3 mln lik telefonga yetadimi». Yoki «Nima qila olasan» ni bosing.",
ph:"Pulingiz haqida so'rang…",title:'✨ Xoma-yordamchi',card:'Xoma-yordamchi',cardsub:"Xoma tejashni o'rgatadi va xarajatlarni bashorat qiladi",send:'Yuborish',you:'Siz',
mo:'oy'
},en:{
hello:"Hi! It's Xoma 👋 I built this app, and I'll look at your money myself: where it leaks, how much will be left, and how to save more. Ask me anything about spending, income, savings and debts — or tap the buttons below.",
empty:"There's nothing to look at yet 🙂 Add a few expenses and your income, and I'll forecast right away and show where to save.",
demo:"The screen shows sample expenses, so I'm using those. Add your own and I'll switch to your data.",
q_fc:'📈 Forecast',q_tips:'💡 How to save',q_day:'🎯 Daily limit',q_next:'🔮 Next month',q_cmp:'⚖ Vs last month',q_goal:'🏦 Save 5 mln',q_trend:'📅 By month',q_sum:'📊 Month review',q_big:'💸 Big expenses',q_week:'🗓 This week',q_inc:'💵 Income',q_cush:'🛟 Safety net',q_help:'❓ What can you do',
fc_title:'<b>Forecast to month end</b>',fc_spent:"It's day {0} and you've already spent <b>{1}</b> — about {2} a day.",fc_end:"At this pace you'll reach about <b>{0}</b> by month end.",fc_vs:"That's {0}% {1} than your average of past months ({2}).",more:'more',less:'less',fc_cats:'Where the money will go by month end:',fc_inc:'Monthly income: <b>{0}</b>.',fc_debt:'Plus debt payments: {0}.',fc_left:'About <b>{0}</b> will be left 👍 I suggest saving at least half right away.',fc_over:"You'll be short about <b>{0}</b> ⚠ To make it, keep to <b>{1}</b> a day until month end.",fc_noinc:"This month's income isn't set — add it with the green «+» and I'll work out what's left.",
nx_title:'<b>Forecast for {0}</b>',nx_exp:'Expenses: about <b>{0}</b>',nx_inc:'Income: about <b>{0}</b>',nx_bal:'You can save: <b>{0}</b> 💰 That is {1}% of income.',nx_neg:'Shortfall: <b>{0}</b> — cut optional spending early.',nx_basis:'Based on the average of the last {0} months.',nx_basis1:'Not much data yet, so I used this month — the forecast gets sharper over time.',nx_cats:'Most likely the biggest items:',
day_ok:'Until month end ({0} days) you can spend up to <b>{1}</b> a day and stay within income.',day_save:'To save 10% of income ({0}) — keep to <b>{1}</b> a day.',day_now:"Right now you spend {0} a day on average.",day_over:"This month's budget is already over by <b>{0}</b>. Stick to essentials for a few days.",
sum_title:'<b>Review: {0}</b>',sum_line:'Spent <b>{0}</b>, income <b>{1}</b>, purchases: {2}.',sum_avg:'Average purchase — {0}, per day — {1}.',sum_rate:"You're keeping {0}% of income.",sum_top:'Where the money went:',sum_wd:'Most expensive weekday — <b>{0}</b>.',sum_big:'Biggest expense: {0} — {1}.',
tips_title:'<b>My tips for you 💡</b>',
t_over:"You're heading for an overspend of {0}. Keep to {1} a day until month end and you'll be fine.",
t_share:'«{0}» takes {1}% of all spending. Cut it by 20% and save ~{2} a month — ~{3} a year.',
t_grow:'Spending on «{0}» is up {1}% on a usual month (+{2}). Check what changed — often it is a couple of impulse buys.',
t_small:'{0} small purchases this month added up to {1}. Little things quietly eat the budget — try a week without snacks and takeaway coffee.',
t_fun:'Cafes, shopping and fun are {0}% of your spending. The 50/30/20 rule suggests keeping wants under 30%.',
t_save:'Put 10% of income (~{0}) aside on payday, before spending. That adds up to ~{1} in a year.',
t_good:"Well done! If it holds, ~{0} will be left at month end. Save part of it now, before it's spent.",
t_wd:'You spend the most on {0}. Plan that day ahead: a shopping list and a limit.',
t_noinc:"Add your income and I'll tell you how much to spend per day and how much to save.",
t_debt:'Debt payments this month: {0}. Pay off the highest-interest debt first.',
t_cafe:'Cooking at home 2–3 times a week instead of eating out is the easiest way to save.',
t_24h:"Before any purchase over {0}, wait 24 hours. Half of the 'must-haves' won't be needed later.",
t_default:"Log every expense — in a month I'll have precise tips.",
cat_line:'This month: <b>{0}</b> ({1} purchases, {2} on average).',cat_share:"That's {0}% of all your spending.",cat_avg:'Usually per month: {0}.',cat_fc:'Forecast to month end: {0}.',cat_none:'No «{0}» expenses this month.',cat_last:'Latest expenses:',cat_cut:'Cutting it by 20% saves ~{0} a month.',
inc_title:'<b>Income</b>',inc_line:'This month: <b>{0}</b>.',inc_avg:'Monthly average: {0}.',inc_none:'No income logged yet. Tap the green «+» to add it.',inc_by:'By source:',inc_next:'In {0} I expect about <b>{1}</b>.',
cmp_title:'<b>Compared with last month</b>',cmp_same:'First {0} days of this month: <b>{1}</b>, same days last month: <b>{2}</b>.',cmp_up:"You're spending {0}% more 📈",cmp_down:"You're spending {0}% less 📉 Keep it up!",cmp_eq:'About the same.',cmp_full:'All of last month: {0}.',cmp_cats:'Biggest changes:',cmp_none:'No data for last month yet — nothing to compare with.',
big_title:"<b>This month's biggest expenses</b>",big_share:'These {0} purchases are {1}% of all spending.',big_none:'No expenses this month yet.',
wk_title:'<b>{0}</b>',wk_today:'Today',wk_yday:'Yesterday',wk_week:'This week',wk_sum:'Spent <b>{0}</b> ({1} purchases).',wk_none:'No expenses 👌',wk_lim:'Your daily limit now is {0}.',
tr_title:'<b>Month by month</b>',tr_line:'{0}: spent {1}, income {2}',tr_avg:'Average: spent {0}, income {1}.',tr_up:'Spending is rising — worth a closer look.',tr_dn:'Spending is going down — great job 👏',
goal_title:'<b>Goal: save {0}</b>',goal_save:'Right now you can save about <b>{0}</b> a month.',goal_m:"At this pace you'll get there in about <b>{0} months</b>.",goal_plan:'To make it in 6 months, save {0} a month (~{1} a day); in 12 months — {2} a month.',goal_neg:'Right now almost all income goes on spending, so there is nothing to save. Start small: cut your biggest category by 20% — that is ~{0} a month.',goal_tip:'Tip: open a separate account and move money there on payday.',goal_nonum:"Tell me the target, e.g. 'I want to save 5 mln' — and I'll work out the time and plan.",
af_title:'<b>Can I afford {0}?</b>',af_yes:"Yes ✅ About {0} will be left at month end, ~{1} after the purchase.",af_tight:"Yes, but it's tight ⚠ Only ~{0} will be left after it. Better wait or look for cheaper.",af_no:"You're short ~{0} right now ❌",af_wait:"Saving {0} a month, you'll have it in about {1} months.",af_noinc:"Add your income and I'll tell you.",af_nonum:"Tell me the price, e.g. 'can I afford a phone for 3 mln?'",af_tip:"Don't take a loan for something you can save up for in a couple of months — interest eats the benefit.",
dbt_title:'<b>Your debts</b>',dbt_line:'{0}: {1} left{2}',dbt_mon:', pay {0} this month',dbt_total:'Total left: <b>{0}</b>.',dbt_none:'No debts 🎉 Keep it that way.',dbt_tip:'Pay off the highest-interest debt first, minimum payments on the rest.',
cu_title:'<b>Safety net</b>',cu_line:'This is 3–6 months of living costs in case income suddenly stops.',cu_need:'For you that is <b>{0}</b> – <b>{1}</b> (you spend ~{2} a month).',cu_time:"Saving {0} a month, you'll build the minimum in ~{1} months.",cu_tip:"Keep it separate from the card you spend from.",
inv_title:'<b>About investing</b>',inv_1:'First build a safety net of 3–6 months of expenses.',inv_2:'Then pay off expensive debts — their interest is almost always higher than investment returns.',inv_3:'After that you can look at bank deposits and other options, but never invest your last money.',inv_d:"I'm not a financial advisor — these are general rules. Ask a specialist for specific decisions.",
rate_title:'<b>How much you save</b>',rate_line:'Expected this month: income {0}, spending {1} — <b>{2}%</b> of income saved.',rate_good:'Great! 20% or more is a strong level.',rate_mid:'Not bad, but aim for 20%.',rate_bad:'Almost nothing is left for now. Start with at least 5–10%.',
help:"<b>What I can do</b><ul><li>Forecast spending and what's left to month end and for next month</li><li>Tips on where to save</li><li>Daily spending limit</li><li>Comparison with last month and month-by-month trends</li><li>Categories: 'how much on cafes?', 'transport'</li><li>Today, yesterday, this week, big expenses</li><li>Savings goals: 'I want to save 5 mln'</li><li>Purchases: 'can I afford a phone for 3 mln?'</li><li>Debts, safety net, investing, savings rate</li></ul>",
thanks:"You're welcome 🙌 I'm here if you need me.",
unk:"I didn't quite get that 🤔 Try: 'forecast', 'how to save', 'how much on cafes', 'compare with last month', 'I want to save 5 mln', 'can I afford a phone for 3 mln'. Or tap 'What can you do'.",
ph:'Ask about your money…',title:'✨ Xoma assistant',card:'Xoma assistant',cardsub:'Xoma shows where to save and forecasts your spending',send:'Send',you:'You',
mo:'mo.'
}};
const AX=AT[L]||AT.ru;
const at=(k,...a)=>(AX[k]||AT.ru[k]||'').replace(/\{(\d)\}/g,(_,i)=>a[i]);
const r0=v=>rub(Math.round(v));
const avg=a=>a.length?a.reduce((x,y)=>x+y,0)/a.length:0;
const pct=(a,b)=>b>0?Math.round(a/b*100):0;
const ul=a=>'<ul>'+a.map(x=>'<li>'+x+'</li>').join('')+'</ul>';
const mName=mi=>{const m=((mi%12)+12)%12,y=Math.floor(mi/12);return MON[m]+(y!==new Date().getFullYear()?' '+y:'')};
const mLow=mi=>L==='en'?mName(mi):mName(mi).toLowerCase();
const cn=c=>(CAT[c]||CAT.other).n;
function aiStats(){
  const now=new Date(),cm=mIdx(now),d=now.getDate(),D=new Date(now.getFullYear(),now.getMonth()+1,0).getDate(),left=D-d;
  const own=items.filter(i=>!i.demo),isDemo=!own.length&&items.length>0,arr=own.length?own:items;
  const inM=(i,mi)=>mIdx(parse(i.date))===mi;
  const mSp=mi=>arr.filter(i=>inM(i,mi)).reduce((a,i)=>a+i.amt,0),mIn=mi=>incs.filter(i=>inM(i,mi)).reduce((a,i)=>a+i.amt,0);
  const cur=arr.filter(i=>inM(i,cm)),spent=cur.reduce((a,i)=>a+i.amt,0);
  const prevM=[];for(let k=1;k<=6&&prevM.length<3;k++){const s=mSp(cm-k);if(s>0)prevM.push({mi:cm-k,s})}
  const histAvg=avg(prevM.map(p=>p.s));
  const incCur=mIn(cm);
  const incPrev=[];for(let k=1;k<=6&&incPrev.length<3;k++){const s=mIn(cm-k);if(s>0)incPrev.push(s)}
  const incAvg=avg(incPrev),fcInc=Math.max(incCur,incAvg);
  const planned=debts.reduce((a,x)=>a+planFor(x,cm),0);
  const catCur={},catHist={},catN={};
  for(const i of cur){catCur[i.cat]=(catCur[i.cat]||0)+i.amt;catN[i.cat]=(catN[i.cat]||0)+1}
  for(const p of prevM)for(const i of arr)if(inM(i,p.mi))catHist[i.cat]=(catHist[i.cat]||0)+i.amt/prevM.length;
  const FIX={home:1,phone:1,debt:1};
  const catFc=c=>{const v=catCur[c]||0,H=catHist[c]||0;if(FIX[c])return Math.max(v,H);const h=H/30.4,r=H>0?(d>=10?.6*v/d+.4*h:.3*v/d+.7*h):v/d;return v+r*left};
  const fcCats=[...new Set([...Object.keys(catCur),...Object.keys(catHist)])];
  const fcExp=fcCats.reduce((a,c)=>a+catFc(c),0);
  const wd=[0,0,0,0,0,0,0],lim=Date.now()-90*864e5;for(const i of arr){const t=parse(i.date);if(t.getTime()>=lim)wd[t.getDay()]+=i.amt}
  const bal=fcInc-fcExp-planned;
  const pastSave=[];for(let k=1;k<=6;k++){const s=mSp(cm-k),n=mIn(cm-k);if(s>0&&n>0)pastSave.push(n-s)}
  const mSave=pastSave.length?avg([...pastSave,...(fcInc>0?[bal]:[])]):(fcInc>0?bal:0);
  const free=fcInc-spent-planned;
  return {now,cm,d,D,left,arr,cur,spent,prevM,histAvg,fcExp,fcCats,incCur,incAvg,incPrev,fcInc,planned,catCur,catHist,catN,catFc,wd,isDemo,own,inM,mSp,mIn,bal,mSave,free};
}
function aiForecast(S){
  const o=[at('fc_title'),at('fc_spent',S.d,r0(S.spent),r0(S.spent/S.d)),at('fc_end',r0(S.fcExp))];
  if(S.histAvg>0){const p=Math.round((S.fcExp/S.histAvg-1)*100);if(Math.abs(p)>=5)o.push(at('fc_vs',Math.abs(p),p>0?at('more'):at('less'),r0(S.histAvg)))}
  const top=S.fcCats.map(c=>[c,S.catFc(c)]).filter(x=>x[1]>0).sort((a,b)=>b[1]-a[1]).slice(0,5);
  if(top.length)o.push(at('fc_cats')+ul(top.map(([c,v])=>cn(c)+' — <b>'+r0(v)+'</b>'+((S.catCur[c]||0)<v-1?' <span style="opacity:.7">('+r0(S.catCur[c]||0)+' →)</span>':''))));
  if(S.fcInc>0){o.push(at('fc_inc',r0(S.fcInc)));if(S.planned>0)o.push(at('fc_debt',r0(S.planned)));
    if(S.bal>=0)o.push(at('fc_left',r0(S.bal)));else o.push(at('fc_over',r0(-S.bal),r0(Math.max(0,S.free)/(S.left+1))))}
  else o.push(at('fc_noinc'));
  return o.join('<br>');
}
function nextData(S){
  const base=S.prevM.length?(S.prevM.reduce((a,p)=>a+p.s,0)+S.fcExp)/(S.prevM.length+1):S.fcExp;
  const inc=S.incPrev.length?avg([...S.incPrev,...(S.incCur>0?[S.incCur]:[])]):S.incCur;
  const debt=debts.reduce((a,x)=>a+planFor(x,S.cm+1),0);
  return {base,inc,debt};
}
function aiNext(S){
  const {base,inc,debt}=nextData(S);
  const o=[at('nx_title',mLow(S.cm+1)),at('nx_exp',r0(base))];
  const cats=S.fcCats.map(c=>[c,S.prevM.length?((S.catHist[c]||0)*S.prevM.length+S.catFc(c))/(S.prevM.length+1):S.catFc(c)]).filter(x=>x[1]>0).sort((a,b)=>b[1]-a[1]).slice(0,4);
  if(inc>0){o.push(at('nx_inc',r0(inc)));if(debt>0)o.push(at('fc_debt',r0(debt)));const b=inc-base-debt;o.push(b>=0?at('nx_bal',r0(b),pct(b,inc)):at('nx_neg',r0(-b)))}else o.push(at('t_noinc'));
  if(cats.length)o.push(at('nx_cats')+ul(cats.map(([c,v])=>cn(c)+' — '+r0(v))));
  o.push(S.prevM.length?at('nx_basis',S.prevM.length+1):at('nx_basis1'));
  return o.join('<br>');
}
function aiDay(S){
  if(!(S.fcInc>0))return at('t_noinc');
  const days=S.left+1;
  if(S.free<=0)return at('day_over',r0(-S.free));
  const o=[at('day_ok',days,r0(S.free/days))];const sv=S.fcInc*.1;if(S.free-sv>0)o.push(at('day_save',r0(sv),r0((S.free-sv)/days)));
  if(S.spent>0)o.push(at('day_now',r0(S.spent/S.d)));
  return o.join('<br>');
}
function aiSum(S){
  const n=S.cur.length;
  const o=[at('sum_title',mName(S.cm)),at('sum_line',r0(S.spent),S.incCur>0?r0(S.incCur):'—',n)];
  if(n)o.push(at('sum_avg',r0(S.spent/n),r0(S.spent/S.d)));
  if(S.fcInc>0)o.push(at('sum_rate',Math.max(0,pct(S.bal,S.fcInc))));
  const cs=Object.entries(S.catCur).sort((a,b)=>b[1]-a[1]).slice(0,5);
  if(cs.length)o.push(at('sum_top')+ul(cs.map(([c,v])=>cn(c)+' — <b>'+r0(v)+'</b> ('+pct(v,S.spent)+'%)')));
  const big=S.cur.slice().sort((a,b)=>b.amt-a.amt)[0];if(big)o.push(at('sum_big',esc(big.note||cn(big.cat)),r0(big.amt)));
  const tot=S.wd.reduce((a,b)=>a+b,0);if(tot>0&&S.arr.length>=8){const i=S.wd.indexOf(Math.max(...S.wd));o.push(at('sum_wd',WD[i]))}
  return o.join('<br>');
}
function aiTips(S,max){
  const t=[],sum=S.spent;
  if(!(S.fcInc>0))t.push(at('t_noinc'));
  else if(S.bal<0)t.push(at('t_over',r0(-S.bal),r0(Math.max(0,S.free)/(S.left+1))));
  else if(S.bal>S.fcInc*.1)t.push(at('t_good',r0(S.bal)));
  if(sum>0){
    const cs=Object.entries(S.catCur).filter(([c])=>c!=='debt'&&c!=='home').sort((a,b)=>b[1]-a[1]);
    if(cs[0]&&cs[0][1]/sum>=.25){const m=S.catFc(cs[0][0])*.2;t.push(at('t_share',cn(cs[0][0]),pct(cs[0][1],sum),r0(m),r0(m*12)))}
    for(const [c] of Object.entries(S.catCur)){const h=S.catHist[c]||0;if(h>0){const f=S.catFc(c);if(f>h*1.25&&f-h>sum*.05){t.push(at('t_grow',cn(c),Math.round((f/h-1)*100),r0(f-h)));break}}}
    const fun=['cafe','shop','fun'].reduce((a,c)=>a+(S.catCur[c]||0),0);if(fun/sum>.35)t.push(at('t_fun',pct(fun,sum)));
    const am=S.cur.map(i=>i.amt).sort((a,b)=>a-b),thr=am[Math.floor(am.length/3)]||0,sm=S.cur.filter(i=>i.amt<=thr);
    if(sm.length>=6){const s=sm.reduce((a,i)=>a+i.amt,0);if(s/sum>.08)t.push(at('t_small',sm.length,r0(s)))}
    if((S.catCur.cafe||0)/sum>.12)t.push(at('t_cafe'));
  }
  if(S.planned>0)t.push(at('t_debt',r0(S.planned)));
  const tot=S.wd.reduce((a,b)=>a+b,0);if(tot>0&&S.arr.length>=10){const mx=Math.max(...S.wd);if(mx/tot>.25)t.push(at('t_wd',WD[S.wd.indexOf(mx)]))}
  if(S.fcInc>0){t.push(at('t_save',r0(S.fcInc*.1),r0(S.fcInc*1.2)));t.push(at('t_24h',r0(S.fcInc*.1)))}
  if(!t.length)t.push(at('t_default'));
  return at('tips_title')+ul(t.slice(0,max||8));
}
function aiInc(S){
  if(!(S.incCur>0)&&!S.incPrev.length)return at('inc_none');
  const o=[at('inc_title'),at('inc_line',r0(S.incCur))];
  const by={};for(const i of incs)if(S.inM(i,S.cm))by[i.t]=(by[i.t]||0)+i.amt;
  const bl=Object.entries(by).sort((a,b)=>b[1]-a[1]);if(bl.length>1)o.push(at('inc_by')+ul(bl.map(([t,v])=>(IT[t]||IT.other).n+' — '+r0(v))));
  if(S.incPrev.length)o.push(at('inc_avg',r0(avg(S.incPrev))));
  const {inc}=nextData(S);if(inc>0)o.push(at('inc_next',mLow(S.cm+1),r0(inc)));
  if(S.fcInc>0)o.push(at('rate_line',r0(S.fcInc),r0(S.fcExp+S.planned),Math.max(0,pct(S.bal,S.fcInc))));
  return o.join('<br>');
}
function aiCat(S,c){
  const v=S.catCur[c]||0,o=['<b>'+cn(c)+'</b>'];
  if(!v)o.push(at('cat_none',cn(c)));else{const n=S.catN[c]||1;o.push(at('cat_line',r0(v),n,r0(v/n)));o.push(at('cat_share',pct(v,S.spent)));o.push(at('cat_fc',r0(S.catFc(c))))}
  if(S.catHist[c])o.push(at('cat_avg',r0(S.catHist[c])));
  const last=S.arr.filter(i=>i.cat===c).sort((a,b)=>b.date.localeCompare(a.date)).slice(0,4);
  if(last.length)o.push(at('cat_last')+ul(last.map(i=>{const t=parse(i.date);return t.getDate()+' '+MONG[t.getMonth()]+(i.note?' — '+esc(i.note):'')+' — '+r0(i.amt)})));
  if(v>0&&c!=='home'&&c!=='debt')o.push(at('cat_cut',r0(S.catFc(c)*.2)));
  return o.join('<br>');
}
function aiCmp(S){
  const pm=S.cm-1,pAll=S.mSp(pm);
  if(!(pAll>0))return at('cmp_none');
  const pSame=S.arr.filter(i=>S.inM(i,pm)&&parse(i.date).getDate()<=S.d).reduce((a,i)=>a+i.amt,0);
  const o=[at('cmp_title'),at('cmp_same',S.d,r0(S.spent),r0(pSame))];
  if(pSame>0){const p=Math.round((S.spent/pSame-1)*100);o.push(Math.abs(p)<5?at('cmp_eq'):p>0?at('cmp_up',p):at('cmp_down',-p))}
  o.push(at('cmp_full',r0(pAll)));
  const pc={};for(const i of S.arr)if(S.inM(i,pm)&&parse(i.date).getDate()<=S.d)pc[i.cat]=(pc[i.cat]||0)+i.amt;
  const ch=[...new Set([...Object.keys(pc),...Object.keys(S.catCur)])].map(c=>[c,(S.catCur[c]||0)-(pc[c]||0)]).filter(x=>Math.abs(x[1])>0).sort((a,b)=>Math.abs(b[1])-Math.abs(a[1])).slice(0,4);
  if(ch.length)o.push(at('cmp_cats')+ul(ch.map(([c,v])=>cn(c)+' '+(v>0?'+':'−')+r0(Math.abs(v)))));
  return o.join('<br>');
}
function aiBig(S){
  const b=S.cur.slice().sort((a,c)=>c.amt-a.amt).slice(0,5);if(!b.length)return at('big_none');
  const s=b.reduce((a,i)=>a+i.amt,0);
  return at('big_title')+ul(b.map(i=>{const t=parse(i.date);return '<b>'+r0(i.amt)+'</b> — '+(i.note?esc(i.note)+' ('+cn(i.cat)+', ':cn(i.cat)+' (')+t.getDate()+' '+MONG[t.getMonth()]+')'}))+at('big_share',b.length,pct(s,S.spent));
}
function aiPeriod(S,kind){
  const now=S.now,t0=new Date(now.getFullYear(),now.getMonth(),now.getDate());let from=t0,to=t0,title=at('wk_today');
  if(kind==='y'){from=to=new Date(t0.getTime()-864e5);title=at('wk_yday')}
  if(kind==='w'){const k=(t0.getDay()+6)%7;from=new Date(t0.getFullYear(),t0.getMonth(),t0.getDate()-k);title=at('wk_week')}
  const l=S.arr.filter(i=>{const d=parse(i.date);return d>=from&&d<=to}).sort((a,b)=>b.amt-a.amt);
  const o=[at('wk_title',title)];
  if(!l.length)o.push(at('wk_none'));else{o.push(at('wk_sum',r0(l.reduce((a,i)=>a+i.amt,0)),l.length));o.push(ul(l.slice(0,6).map(i=>esc(i.note||cn(i.cat))+' — '+r0(i.amt))))}
  if(S.fcInc>0&&S.free>0)o.push(at('wk_lim',r0(S.free/(S.left+1))));
  return o.join('<br>');
}
function aiTrend(S){
  const rows=[];for(let k=5;k>=0;k--){const mi=S.cm-k,s=S.mSp(mi),n=S.mIn(mi);if(s>0||n>0)rows.push([mi,s,n])}
  if(!rows.length)return at('empty');
  const o=[at('tr_title')+ul(rows.map(([mi,s,n])=>at('tr_line',mName(mi),'<b>'+r0(s)+'</b>',n>0?r0(n):'—')))];
  const done=rows.filter(r=>r[0]<S.cm);if(done.length){const ii=done.filter(r=>r[2]>0);o.push(at('tr_avg',r0(avg(done.map(r=>r[1]))),ii.length?r0(avg(ii.map(r=>r[2]))):'—'))}
  if(done.length>=2){const a=done[done.length-1][1],b=done[0][1];if(a>b*1.1)o.push(at('tr_up'));else if(a<b*.9)o.push(at('tr_dn'))}
  return o.join('<br>');
}
function aiGoal(S,x){
  if(!x)return at('goal_nonum');
  const o=[at('goal_title',r0(x))];
  if(!(S.fcInc>0))return o.concat(at('t_noinc')).join('<br>');
  if(S.mSave>0){o.push(at('goal_save',r0(S.mSave)));o.push(at('goal_m',Math.max(1,Math.ceil(x/S.mSave))))}
  else{const cs=Object.entries(S.catCur).filter(([c])=>c!=='home'&&c!=='debt').sort((a,b)=>b[1]-a[1]);o.push(at('goal_neg',r0(cs[0]?S.catFc(cs[0][0])*.2:S.fcExp*.1)))}
  o.push(at('goal_plan',r0(x/6),r0(x/6/30.4),r0(x/12)));o.push(at('goal_tip'));
  return o.join('<br>');
}
function aiAfford(S,x){
  if(!x)return at('af_nonum');
  const o=[at('af_title',r0(x))];
  if(!(S.fcInc>0))return o.concat(at('af_noinc')).join('<br>');
  const f=S.bal;
  if(f-x>=S.fcInc*.1)o.push(at('af_yes',r0(f),r0(f-x)));
  else if(f-x>=0)o.push(at('af_tight',r0(f-x)));
  else{o.push(at('af_no',r0(x-Math.max(0,f))));if(S.mSave>0)o.push(at('af_wait',r0(S.mSave),Math.ceil((x-Math.max(0,f))/S.mSave)))}
  o.push(at('af_tip'));
  return o.join('<br>');
}
function aiDebt(){
  const act=debts.filter(x=>dInfo(x).left>0);if(!act.length)return at('dbt_none');
  const tot=act.reduce((a,x)=>a+dInfo(x).left,0);
  return at('dbt_title')+ul(act.map(x=>{const i=dInfo(x);return at('dbt_line',esc(x.name),r0(i.left),i.need>0?at('dbt_mon',r0(i.need)):'')}))+at('dbt_total',r0(tot))+'<br>'+at('dbt_tip');
}
function aiCush(S){
  const m=S.histAvg>0?S.histAvg:S.fcExp;if(!(m>0))return at('empty');
  const o=[at('cu_title'),at('cu_line'),at('cu_need',r0(m*3),r0(m*6),r0(m))];
  if(S.mSave>0)o.push(at('cu_time',r0(S.mSave),Math.ceil(m*3/S.mSave)));
  o.push(at('cu_tip'));return o.join('<br>');
}
function aiRate(S){
  if(!(S.fcInc>0))return at('t_noinc');
  const p=Math.max(0,pct(S.bal,S.fcInc));
  return [at('rate_title'),at('rate_line',r0(S.fcInc),r0(S.fcExp+S.planned),p),p>=20?at('rate_good'):p>=8?at('rate_mid'):at('rate_bad')].join('<br>');
}
function aiNum(s){
  const m=s.replace(/(\d)[\s\u00a0](?=\d{3}\b)/g,'$1').match(/(\d+(?:[.,]\d+)?)\s*(млрд|mlrd|billion|bn|млн|mln|million|mio|m\b|тыс|ming|k\b|к(?![а-яё])|thousand)?/i);
  if(!m)return 0;let v=parseFloat(m[1].replace(',','.'));const u=(m[2]||'').toLowerCase();
  if(/млрд|mlrd|billion|bn/.test(u))v*=1e9;else if(/млн|mln|million|mio|^m$/.test(u))v*=1e6;else if(/тыс|ming|^k$|^к$|thousand/.test(u))v*=1e3;
  return v;
}
const SYN={food:/еда|еду|продукт|ovqat|oziq|food|grocer/,cafe:/кафе|ресторан|kafe|restoran|cafe|restaurant/,trans:/транспорт|такси|метро|бензин|taksi|transport|benzin|taxi|fuel/,home:/коммунал|квартир|аренд|kommunal|ijara|rent|utilit/,shop:/покупк|магазин|одежд|xarid|kiyim|shopping|clothes/,health:/здоров|аптек|врач|лекарств|salomat|dorixona|shifokor|health|pharm|doctor/,fun:/развлеч|кино|игр|ko'ngil|kino|o'yin|entertain|movie|games/,phone:/связь|телефон за|мобильн|интернет|aloqa|internet|phone bill/};
function aiAnswer(q){
  const S=aiStats(),s=q.toLowerCase().trim();
  if(/что (ты )?умеешь|помощ|help|nima qila|yordam|что можешь|возможност/.test(s))return at('help');
  if(/спасиб|благодар|rahmat|thank|thx/.test(s))return at('thanks');
  if(/^(привет|здравств|салом|salom|assalom|hello|hi|hey)(?=[\s!,.?)]|$)/.test(s)&&s.length<25)return at('hello');
  if(!S.arr.length&&!incs.length)return at('empty');
  const x=aiNum(s);
  if(/подушк|резерв|запас|emergency|safety net|zaxira/.test(s))return aiCush(S);
  if(/инвест|вклад|депозит|акци|invest|deposit|stock|omonat|aksiya/.test(s))return [at('inv_title'),ul([at('inv_1'),at('inv_2'),at('inv_3')]),at('inv_d')].join('');
  if(/накоп|копить|скопить|отложить на|цель|мечт|goal|save up|saving for|want to save|save \d|хочу отложить|jamg'ar|yig'moq|maqsad/.test(s))return aiGoal(S,x);
  if(/купить|куплю|покупка за|позволить|хватит|хватает|потян|afford|can i buy|sotib ol|yetadimi|yetarmi/.test(s))return aiAfford(S,x);
  if(cards.length&&/карт|баланс|karta|balans|card|balance/.test(s))return ct('cardsQ')+ul(cards.map(c=>esc(c.name)+(c.last4?' ·'+esc(c.last4):'')+' — <b>'+r0(cardBal(c))+'</b>'))+'<b>'+r0(cards.reduce((a,c)=>a+cardBal(c),0))+'</b>';
  if(/долг|кредит|займ|qarz|kredit|debt|loan/.test(s))return aiDebt();
  if(/сравн|прошл|прошед|compar|last month|vs |o'tgan|solishtir/.test(s))return aiCmp(S);
  if(/динамик|тренд|по месяц|истори|за полгода|trend|history|by month|oylar bo'yicha|dinamika/.test(s))return aiTrend(S);
  if(/крупн|больш[иа][ех] трат|самые дорог|biggest|largest|big expens|eng katta|yirik|katta xarajat/.test(s))return aiBig(S);
  if(/сегодня|bugun|today/.test(s))return aiPeriod(S,'t');
  if(/вчера|kecha|yesterday/.test(s))return aiPeriod(S,'y');
  if(/недел|hafta|week/.test(s))return aiPeriod(S,'w');
  if(/процент|норма сбереж|сколько (я )?сохран|savings rate|how much (do )?i save|foiz/.test(s))return aiRate(S);
  if(/след|next|keyingi|будущ|kelasi/.test(s))return aiNext(S);
  for(const c in SYN)if(SYN[c].test(s))return aiCat(S,c);
  for(const c of CATS)if(c.n&&c.n.length>=4&&s.includes(c.n.toLowerCase().slice(0,Math.max(4,c.n.length-2))))return aiCat(S,c.id);
  if(/прогноз|forecast|predict|prognoz|bashorat|сколько будет|сколько останется|останется|qoladi|left over/.test(s))return aiForecast(S);
  if(/совет|эконом|сократ|меньше тратить|tip|save|saving|spend less|tejash|tejay|maslahat|kamroq/.test(s))return aiTips(S);
  if(/куда (уход|ушл|идут|трач)|where.*money|qayerga ket/.test(s))return aiSum(S);
  if(/в день|на день|лимит|daily|a day|per day|limit|kuniga|kunlik/.test(s))return aiDay(S);
  if(/доход|зарплат|заработ|income|salary|earn|daromad|maosh/.test(s))return aiInc(S);
  if(/разбор|итог|анализ|месяц|потрат|куда уход|summary|review|month|spent|where.*money|tahlil|oy|sarf/.test(s))return aiSum(S);
  return at('unk');
}
function aiMsg(html,me){const c=$('achat'),w=document.createElement('div');w.className=me?'urow':'arow';
  if(me)w.innerHTML='<div class="um">'+html+'</div>';
  else w.innerHTML='<img class="aav" src="avatar.webp" alt="" width="34" height="34"><div class="am"><span class="an">'+ME_NAME+'</span>'+html+'</div>';
  c.appendChild(w);c.scrollTop=c.scrollHeight;return w.querySelector('.am,.um')}
function aiAsk(q,label){aiMsg(esc(label||q),true);const ty=aiMsg('<span class="typ"><i></i><i></i><i></i></span>');
  setTimeout(()=>{let a;try{a=aiAnswer(q)}catch(e){a=at('unk')}ty.innerHTML='<span class="an">'+ME_NAME+'</span>'+a;$('achat').scrollTop=$('achat').scrollHeight},600+Math.random()*500)}
const AQ=[['q_fc','прогноз'],['q_tips','совет'],['q_day','лимит'],['q_cmp','сравни'],['q_next','следующий'],['q_goal','накопить 5 млн'],['q_trend','динамика'],['q_sum','разбор'],['q_big','крупные'],['q_week','неделя'],['q_inc','доход'],['q_cush','подушка'],['q_help','что умеешь']];
$('aq').innerHTML=AQ.map(([k,q])=>'<button type="button" data-q="'+q+'">'+at(k)+'</button>').join('');
$('at').textContent=at('title');$('ain').placeholder=at('ph');$('asend').setAttribute('aria-label',at('send'));
$('aicard').innerHTML='<img class="aiic" src="avatar.webp" alt="" width="44" height="44"><span class="ait"><b>'+at('card')+'</b>'+at('cardsub')+'</span><span aria-hidden="true">›</span>';
function openAI(){$('ascrim').classList.add('on');if(!$('achat').children.length){const S=aiStats();aiMsg(at('hello'));
  if(!S.arr.length&&!incs.length)aiMsg(at('empty'));else{if(S.isDemo)aiMsg(at('demo'));aiMsg(aiTips(S,3))}}}
$('aicard').addEventListener('click',openAI);
$('aclose').addEventListener('click',()=>$('ascrim').classList.remove('on'));
$('ascrim').addEventListener('click',e=>{if(e.target===$('ascrim'))$('ascrim').classList.remove('on')});
$('aq').addEventListener('click',e=>{const b=e.target.closest('[data-q]');if(b)aiAsk(b.dataset.q,b.textContent)});
$('aform').addEventListener('submit',e=>{e.preventDefault();const q=$('ain').value.trim();if(!q)return;$('ain').value='';aiAsk(q)});
document.addEventListener('keydown',e=>{if(e.key==='Escape')$('ascrim').classList.remove('on')});
