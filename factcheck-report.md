# Проверка фактов: сводный отчёт

Дата: 2026-12-01. Проверено 34 вида и общие файлы событий по открытым источникам (NOAA, МСОП, DOC NZ, COSEWIC, WCS, статьи). Ниже три отчёта подряд: A (усатые и глубоководные), B (дельфины и общие события), C (свиньи, речные, региональные и межвидовые файлы). Условные знаки: ✔ подтверждено, ✎ исправлено, ~ смягчено, ? спорно или не найдено.

После проверки координатор применил отложенные правки (14 событий в чужих файлах) и предложенные поправки параметров видов: срок жизни гренландского кита (100–200), северного бутылконоса (35–50), клюворыла Бэрда (самки 45–58, самцы 50–84), зрелость белухи (самки 6, самцы 9), описания регионов (Св. Лаврентий, Балтика, Шотландия) и предел года рождения байцзи (не позже 2002).

---

# Часть A

## Отчёт A: проверка фактологии (15 видов)

Сессия A, 01.12.2026. Виды: humpback, blue_whale, fin_whale, gray_whale, bowhead, right_whale, rices_whale, southern_right, minke, sei_whale, sperm_whale, pygmy_sperm, cuviers_beaked, bairds_beaked, northern_bottlenose.

**Итог.** Прочитаны все 15 файлов `incoming/claims/`. Поиском проверено около 25 ключевых утверждений. Утверждения, помеченные «знание», — общеизвестные и подтверждающей ссылки в поиске не получали. Исправлено 42 фрагмента текста в `data/events/<вид>.json` и `data/en/events/<вид>.json` (структура выборов и исходов, ids, weights, effects не менялись). В `minke.json` у `mk_whaling` снят `years.max: 2018`. Добавлено 47 новых событий в `facts-a.json` (ru и en). 14 правок относятся к событиям, которые лежат в запрещённых мне файлах: они готовы в `incoming/factcheck/deferred-patches-a.md`. `node tools/check-content.mjs` проходит, `node tools/check-translations.mjs en` показывает 594 из 594.

Вердикты: **ок** (подтверждено), **испр.** (неточно, исправлено), **смягч.** (не подтверждается, убрана цифра или деталь), **спорно** (источники расходятся, формулировка осторожная), **отлож.** (правка готова, но событие в чужом файле).

## humpback

| Событие | Утверждение | Вердикт | Источник | Что изменено |
|---|---|---|---|---|
| hb_migration | миграция «до 8000 км», «каждый год маршрут заново» | смягч. (маршрут: верность местам кормёжки и размножения) | знание; рекорд 13 046 км: [LiveScience](https://www.livescience.com/animals/humpback-whales/male-humpback-whale-crossed-3-oceans-for-sex-inadvertently-breaking-distance-record-for-species) | «у некоторых до восьми тысяч и больше, вы решаете, каким путём» |
| hb_heat_run | «десять самцов» | смягч. | знание (число групп вариативно) | «несколько самцов» |
| hb_silver_bank | «тёплая мель посреди Атлантики», «тысячи горбатых» | испр. (банка у Доминиканской Республики; числа в источниках старые) | [Silver Bank](https://en.wikipedia.org/wiki/Silver_Bank), [PopSci](https://www.popsci.com/environment/humpback-whale-breeding-ground-video/) | **отлож.** (regions.json): «в Атлантике у берегов Доминиканской Республики, множество горбатых» |
| hb_east_australia_song | «проходит год, самцы со всего океана», «тысячи горл» | испр. (юг Тихого океана, за 1–2 года) | знание (Garland et al. 2011) | **отлож.** (regions.json) |
| hb_orca_seal | горбачи отнимают тюленя у косаток | ок | знание (Pitman et al. 2017, Антарктический п-ов) | — |
| hb_bubble_net | пузырьковая сеть, сельдь | ок | знание | — |
| hb_crab_pot | запутывание в ловушках краба | ок | справочник species/01 | — |
| hb_capelin_newfoundland | мойва нерестится у пляжей в июне–июле | ок | знание | — |
| sci_watlington_song | Бермуды, инженер ВМС, запись вышла на пластинке | ок | знание (Watlington/Payne, 1970) | — |
| hb_hawaii_winter, hb_alaska_glacier, hb_antarctic_ice, hb_song_*, hb_female_escort, hb_feeding_return | общие описания поведения | ок / повествование | знание | — |

## blue_whale

| Событие | Утверждение | Вердикт | Источник | Что изменено |
|---|---|---|---|---|
| bw_calf_growth | рождение ~7 м, +90 кг/сут, «к концу лета втрое больше» | испр. (рост к отлучению до ~13–16 м, то есть вдвое с небольшим) | [Britannica](https://www.britannica.com/animal/blue-whale), [Aquarium of the Pacific](https://aquariumofpacific.org/onlinelearningcenter/species/blue_whale) | «за несколько месяцев более чем вдвое длиннее» |
| bw_krill | 4 т криля в сутки, глубина ~200 м | ок | знание, [NOAA](https://www.fisheries.noaa.gov/species/blue-whale) | — |
| bw_ship_noise | «за тысячу км → едва за сто», «на всех частотах» | смягч. (числа нигде не подтверждены; шум судов низкочастотный) | знание | убраны цифры, «на низких частотах, там же, где поёте вы» |
| bw_sri_lanka_road | «самая оживлённая дорога планеты» | испр. («одна из самых») | знание | **отлож.** (regions.json) |
| bw_fin_whale | гибрид синего и финвала, белое пятно справа | ок | знание (гибриды у Исландии) | — |
| bw_chiloe | залив у Чилоэ, кормёжка синих китов | ок | знание | — |
| bw_m_song, bw_m_lower | самцы поют ночью на кормёжке, днём в миграции; тон песен снижается десятилетиями | ок (с оговоркой: механизм не ясен) | знание (Oleson 2007, McDonald 2009) | — |
| bw_orca_pod | косатки нападают на телят | ок | знание | — |

## fin_whale

| Событие | Утверждение | Вердикт | Источник | Что изменено |
|---|---|---|---|---|
| fw_race | «самая быстрая вещь в океане», 30+ км/ч | смягч. (кратковременный рывок, не «самая быстрая») | [NOAA fin whale](https://www.fisheries.noaa.gov/species/fin-whale), знание | «короткими рывками», «одно из самых быстрых существ» |
| fw_whaler | «уходите на километр вниз» | испр. (финвал ныряет обычно до 100–200 м, макс. порядка 470–600 м) | [Croll et al. 2001](https://montereybay.noaa.gov/research/techreports/trcroll2001a.html) | «на сотни метров» |
| fw_med_ferries | «море, где никогда не бывает штормов» | испр. (шторма в Средиземном море бывают) | знание; угроза судов: [Frontiers 2022](https://www.frontiersin.org/articles/10.3389/fmars.2022.867287) | убрана фраза; «паромы и скоростные суда» |
| fw_lunge | бросок на правый бок, белая правая челюсть | ок | знание (Goldbogen) | — |
| fw_20hz, fw_m_song | импульсы 20 Гц, поют самцы, слышны далеко | ок | знание (Croll 2002) | — |
| fw_blue_hybrid | гибрид с синим китом | ок | знание | — |

## gray_whale

| Событие | Утверждение | Вердикт | Источник | Что изменено |
|---|---|---|---|---|
| gw_lagoon_birth | «матери со всего Тихого океана» | испр. (только восточная популяция) | знание | «матери, прошедшие тысячи километров» |
| gw_first_migration | «самый длинный путь на свете для млекопитающего, больше 8000 км» | смягч. (рекорд за западной самкой Варварой; восточные ~8–10 тыс. км в одну сторону) | [NatGeo](https://www.nationalgeographic.com/animals/article/150414-gray-whale-pacific-migration-endangered-ocean-animal-science) | «один из самых длинных путей… около восьми тысяч километров» |
| gw_western_birth | «около двухсот на весь мир», «вдоль берега Японии и Кореи» | спорно/испр. (оценки 130–290, места рождения телят неизвестны) | [MMC](https://mmc.gov/priority-topics/species-of-concern/western-north-pacific-gray-whales), NatGeo | **отлож.** (regions.json): «всего несколько сотен», «где рождаются телята, неизвестно» |
| gw_varvara | западная самка уходит в Мексику | ок (22 тыс. км туда-обратно) | NatGeo | — |
| gw_mud_feeding | правша, ус справа короче, бокоплавы | ок | знание | — |
| gw_orca_gauntlet | Монтерей, косатки, келп-укрытие | ок | знание (Barrett-Lennard 2011) | — |
| sci_pachico | Пачико, Сан-Игнасио, 1972, «морские дьяволы» | ок | знание | — |
| gw_thin_year | голод, лёд, малокормные годы | ок | species/01 (событие 2019–2023) | — |
| gw_sakhalin_feeding, gw_rig | платформы, сейсморазведка у Сахалина | ок | species/01 | — |

## bowhead

| Событие | Утверждение | Вердикт | Источник | Что изменено |
|---|---|---|---|---|
| bh_ice_birth | «жир толще вашего роста» | испр. (жир до ~50 см, телёнок ~4 м) | species/01 (50 см) | «слой жира в несколько десятков сантиметров» |
| bh_break_ice | лёд «с ладонь», пробивает лбом | ок (до ~60 см) | species/01 | — |
| bh_improvised_song | у вас нет одной песни; вариант «повторить ту, что пели в молодости» | испр. (песни между годами не повторяются) | [Stafford 2018, PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC5938564) | text, label и исход выбора 2: «подхватить мотив соседа» (ids и effects те же) |
| bh_m_song | 184 песни, «с октября по апрель» | ок, но уточнено (три зимы, Шпицберген; поют, судя по всему, самцы) | Stafford 2018 | **отлож.** (male-a.json) |
| bh_m_midwinter | пик в декабре–январе; «дуэт» | ок (пик подтверждён) / смягч. (дуэты не документированы) | Stafford 2018 | **отлож.** (male-a.json): «подхватываете мотив соседа» |
| bh_stone_point | каменный наконечник в жире | ок | [ADN/Alaska Science Forum](https://www.gi.alaska.edu/alaska-science-forum/bowhead-whales-may-be-worlds-oldest-mammals), [NZ Herald](https://nzherald.co.nz/world/weapon-dates-whale-up-to-130-years/P3Q4S4JLSBLXEJXR5JONC7JHUQ) | — |
| bh_hunters | охотники «поют» | смягч. (убрано обобщение) | — | «тихо переговариваются» |
| bh_whaling_memory | «раньше судна с парусами» | испр. (формулировка нелогична) | знание | «до того, как сюда пришли промысловые суда» |
| bh_orca_arrival | косатки чаще из-за таяния льда | ок | знание (Higdon, Matthews) | — |
| bh_svalbard_empty | тысячи китов, сейчас пусто | ок | знание | — |
| bh_copepods | пластины уса до 4 м | ок | знание | — |
| bh_century | возраст 100+ | ок (до ~200 лет) | ADN | — |

## right_whale

| Событие | Утверждение | Вердикт | Источник | Что изменено |
|---|---|---|---|---|
| rw_slow_calving | «раньше каждые 3 года, теперь 6–7» | испр. (3–4 года; среднее выросло с 4,0 до 9,2 лет в 2009–2021) | [Frontiers 2022](https://www.frontiersin.org/journals/marine-science/articles/10.3389/fmars.2022.880910/pdf) | «три-четыре года… шесть лет и больше» |
| rw_counting | «несколько сотен» | ок (384 в 2024) | [NOAA TM](https://repository.library.noaa.gov/view/noaa/72014) | — |
| sci_right_catalog | «каталог с 1980, более двух миллионов фото» | смягч. (1980 подтверждено; число фото нигде не найдено) | [NEAq](https://www.neaq.org/conservation-and-research/anderson-cabot-center-for-ocean-life/identifying-right-whales/) | **отлож.** (scientists.json): «некоторых знают уже десятилетиями» |
| rw_skim | залив Св. Лаврентия: «никто не ловил омаров» | испр. (там есть снасти; киты ушли туда недавно) | знание | «место, куда в последние годы идёт часть китов» |
| rw_ship_lane | «самые оживлённые суда» | смягч. | — | «оживлённые судоходные пути» |
| rw_callosities | «фотографируют сверху» | смягч. (фото с лодки и с воздуха) | — | «фотографируют вашу голову» |
| rw_m_group | самые крупные семенники | ок | знание | — |
| rw_speed_limit | 10 узлов с 2008 | ок | знание | — |
| rw_ropes | канаты ловушек для омаров | ок | NOAA | — |

## rices_whale

| Событие | Утверждение | Вердикт | Источник | Что изменено |
|---|---|---|---|---|
| rc_night_dive | «ночью» глубокие нырки у дна | испр. (днём у дна ~200 м, ночью у поверхности) | [Kok et al. 2023, Sci Rep](https://www.nature.com/articles/s41598-023-35049-z), [NOAA](https://www.fisheries.noaa.gov/southeast/endangered-species-conservation/trophic-interactions-and-habitat-requirements-rices) | text переписан «днём…, к ночи поднимается» (id сохранён) |
| rc_count, rc_fifty, rc_m_search | «около 50» | ок (оценка NOAA 51, CV 0,5) | [NOAA 2022](https://www.fisheries.noaa.gov/s3/2023-08/Rices-Whale-Northern-Gulf-of-Mexico-2022.pdf) | rc_fifty: **отлож.** (more-situations-3.json): «почти все живут в одном уголке северо-востока залива» |
| rc_shelf_break | полоса 100–400 м | ок | NOAA resources | — |
| rc_long_moan | длинный стон с понижением | ок | знание (Rice et al. 2014) | — |
| rc_everglades | заход во Флориду | ок (2019 выброс в Эверглейдс) | NOAA | — |
| rc_oil_slick | нефть Deepwater Horizon | ок | species/01 | — |
| rc_airguns, rc_tanker, rc_hurricane | сейсморазведка, суда, ураганы | ок | знание | — |

## southern_right

| Событие | Утверждение | Вердикт | Источник | Что изменено |
|---|---|---|---|---|
| sr_gulls_calf, sr_mother_gulls | чайки клюют китов у Вальдеса с 1970-х | ок | знание (Thomas 1988) | — |
| sr_sail | поднимают хвост «парусом» | ок | species/01 | — |
| sr_whalers | «правильный кит»; охота до 1935 | ок | знание | — |
| sr_interval | интервал 3 года | ок | знание | — |
| sr_bight_nursery | Большой Австралийский залив, мало хищников | ок | знание | — |
| sr_male_group | группа самцов вокруг самки | ок | знание | — |

Правок текста по этому виду нет.

## minke

| Событие | Утверждение | Вердикт | Источник | Что изменено |
|---|---|---|---|---|
| mk_whaling | годы 1950–2018 | испр. (охота в Норвегии, Исландии, Японии продолжается) | species/01 | `years.max` снят (было 2018) |
| mk_male_ice | «ориентируетесь на звук и запах» | испр. (обоняние у усатых слабое) | знание | «на звук» |
| mk_ice_edge | антарктический малый у кромки, ловушка льда | ок | знание (Ainley) | — |
| mk_female_year | беременность ~10 мес., почти каждый год | ок | species/01 | — |
| mk_curious | любопытны, подходят к лодкам | ок | знание | — |
| mk_female_dive | «оставить детёныша и сходить за рыбой» | спорно (повествование, у усатых не документировано) | — | не менял (вымысел о чувствах) |

## sei_whale

| Событие | Утверждение | Вердикт | Источник | Что изменено |
|---|---|---|---|---|
| sv_whalers | запрет в Тихом океане 1975, в Антарктике 1979 | ок | [NOAA sei](https://www.fisheries.noaa.gov/species/sei-whale), [IWC](https://iwc.int/sei-whale) | — |
| sv_fast | ~20 узлов | ок (NOAA ~25 миль/ч) | NOAA | — |
| sv_skim | скиминг и заглатывание копепод | ок | знание | — |
| sv_wander, sv_female_season | нерегулярные появления, одиночки | ок | знание | — |

Правок текста по этому виду нет.

## sperm_whale

| Событие | Утверждение | Вердикт | Источник | Что изменено |
|---|---|---|---|---|
| sw_giant_squid | «присоски размером с блюдце» | испр. (присоски 2–5 см) | [Roper 1982](https://repository.si.edu/bitstream/handle/10088/11334/iz_roper_1982.pdf), [Smithsonian](https://ocean.si.edu/node/108265) | «присоски с зубчатыми кольцами» |
| sw_med_nets | сородичи «рвут нити зубами» | не подтверждается | знание | **отлож.** (regions.json): сородичи держатся рядом, кит выпутывается сам |
| sw_azores_lookouts | «дымовой сигнал», 1830–1984 | смягч./спорно (сигналы подтверждены, дым и начальная дата 1830 нет; промысел с вышек с 1867 по одному источнику, последняя добыча ~1987) | [NatGeo](https://www.nationalgeographic.com/adventure/article/130613-azores-whalers-culture-history-marine-science) | **отлож.** (regions.json): «подают сигнал»; **годы min 1830 рекомендую пересмотреть** (не менял) |
| sw_dominica_clan | «все щёлкают на один лад, свои паузы» | смягч. (клан один, различия в привычках семей) | знание | **отлож.** (regions.json) |
| sw_ambergris | «глотали клювы, не переваривались» | спорно (механизм образования гипотеза) | знание | «считается, что…» |
| sw_north_old_male | «через несколько океанов», «доживать» | смягч. | знание | «идёте месяцами», «старые самцы уходят в высокие широты» |
| sw_clan | кода «1+1+3» в Карибском клане | ок | species/02 | — |
| sw_orca_circle | розетка головами внутрь | ок | species/02 | — |
| sw_babysitter, sw_bachelors, sw_male_leaves | няни, холостяцкие группы, уход самцов | ок | species/02 | — |
| sci_dominica_codas | с 2005 года проект в Доминике | ок | знание | — |
| sw_azores_boats | лодки до 1980-х | ок (1984, последние случаи ~1987) | NatGeo | — |
| sw_first_dive | 300 м и до километра | ок | знание | — |

## pygmy_sperm

| Событие | Утверждение | Вердикт | Источник | Что изменено |
|---|---|---|---|---|
| pk_squid_dive | щелчки, «которых не слышат ни акулы, ни косатки» | смягч. (гипотеза; щелчки ~125–130 кГц) | [Madsen et al. 2005, цитаты](https://repository.library.noaa.gov/view/noaa/17947/noaa_17947_DS1.pdf) | «как предполагают учёные, не слышат косатки» |
| pk_false_gill | «мать объясняла, что это хитрость» | смягч. (гипотеза) | знание | «предполагают, что это хитрость» |
| pk_ink | мешок с красно-бурой жидкостью | ок | species/02 | — |
| pk_plastic_bag | пластик в желудках | ок | знание | — |
| pk_dwarf | карликовый кашалот меньше, та же метка | ок | species/02 | — |
| pk_nursing_year | лактация ~год «наверняка не знает никто» | ок (осторожно) | — | — |
| pk_warm_current | выбросы у Гольфстрима | ок | знание | — |

## cuviers_beaked

| Событие | Утверждение | Вердикт | Источник | Что изменено |
|---|---|---|---|---|
| cb_birth | «шесть-семь существ» в группе | испр. (обычно 2–4, редко до ~7) | знание, species/02 | «небольшая группа: несколько существ» |
| cb_record_dive | ~3 км, больше 2 часов, «гигантский кальмар» | ок (2992 м; 137,5 мин) / смягч. кальмар | [Science News](https://www.sciencenews.org/article/cuviers-beaked-whale-longest-record-dive), [Guinness](https://www.guinnessworldrecords.com/world-records/341455-longest-dive-by-a-mammal) | «крупный кальмар» |
| cb_satellite_tag | «почти 3 км и 3,5 часа» в одном нырке | испр. (два разных рекорда: 2992 м и 222 мин) | Science News | «одни уходят почти на три километра, другие остаются больше трёх с половиной часов» |
| cb_orca_hunt | «нет ни спинного плавника» | испр. (плавник есть) | знание | «нет ни скорости, ни численности»; «через час-другой» |
| cb_giant_squid | «на двух километрах… гигантский кальмар», круглые следы присосок | смягч. (в рационе точно не гигантский кальмар; следы бывают от зубов и акул) | знание | «крупный кальмар», «царапины от щупалец» |
| cb_sonar_canary | гидролокатор, выбросы | ок (Канары 2002, Багамы 2000) | species/02 | — |
| cb_silent_ascent | тихий подъём из-за косаток | ок (гипотеза Tyack 2011, оговорено) | знание | — |
| cb_male_scars, cb_m_tusk | два зуба на конце челюсти у самцов, шрамы | ок | знание | — |

## bairds_beaked

| Событие | Утверждение | Вердикт | Источник | Что изменено |
|---|---|---|---|---|
| bb_dive | обычно 11–30 мин, рекорд больше 80 мин | ок (81,7 мин) | [NOAA](https://www.fisheries.noaa.gov/species/bairds-beaked-whale) | — |
| bb_hunt | «нескольких… десятки» (противоречие) | испр. (квота ~58–76 в год) | [NAMMCO Japan](https://nammco.no/wp-content/uploads/2025/02/npr-japan-2023_small-cetaceans.pdf) | «несколько десятков вашего вида добывают каждый год» |
| bb_big_female | самки ~11 м, крупнее самцов | ок (11,2–11,3 vs 10,3–10,4) | NOAA, ADF&G | — |
| bb_female_calf | беременность больше года | ок | знание | — |
| bb_male_scars | драки зубами, шрамы | ок | знание | — |

## northern_bottlenose

| Событие | Утверждение | Вердикт | Источник | Что изменено |
|---|---|---|---|---|
| nb_gully | «в шестидесятые почти девяносто» | ок (87 в 1962–67) | [COSEWIC 2002](https://www.canada.ca/en/environment-climate-change/services/species-risk-public-registry/cosewic-assessments-status-reports/northern-bottlenose-whale-scotian-shelf-2002.html) | — |
| nb_whalers | промысел с середины XIX века до 1973 | ок | знание | — |
| nb_curious | «самые любопытные из китов» | смягч. | — | «очень любопытны» |
| nb_dive | глубже километра, больше часа | ок (макс. ~1450 м, ~70 мин) | знание (Hooker & Baird 1999) | — |
| nb_birth, nb_female_wait | «китята у поверхности в кругу сверстников» | не подтверждается (нянь-поведение у бутылконосов не описано) | — | «члены стаи», «под присмотром стаи» |
| nb_female_pod, nb_male_alone | «самцы бродят в одиночку» | смягч. (бывают небольшими группами) | знание | «чаще держатся отдельно», «один или с парой сородичей» |

## Предложения по параметрам видов и регионов (применяет координатор)

1. `bowhead`: lifespan `{"any":[100,180]}` занижает верхнюю границу: возраст до ~200 лет (одна оценка ~211). Предлагаю `[100,200]` (или оставить 180 из-за игровой длительности).
2. `northern_bottlenose`: lifespan `[30,37]` не имеет источника (максимум не найден); максимальный известный возраст как минимум 37, предлагаю `[35,50]` с пометкой «предварительно».
3. `bairds_beaked`: самцы доживают до 84, самки обычно до 54–58. Если у вида есть разбивка по полу, лучше `{"female":[45,58],"male":[50,84]}`.
4. `rices_whale`: lifespan `[40,60]` не подтверждён ничем (вид описан в 2021). Оставить, но считать предварительным.
5. `gray_whale`, регион `western`: «крошечная западная популяция» верно. В описании других мест писать «несколько сотен», не «около двухсот» (оценки 130–290).
6. `fin_whale`, регион `med`: описание «тёплое море, где живёт отдельная небольшая популяция» верно, но стоит добавить «заповедник Пеллагос с 2002» и угрозу «суда».
7. `sperm_whale`, регион `atlantic`: добавлен вопрос о годах `sw_azores_lookouts` (1830–1984): начало 1830 не подтверждено, подтверждено только «с 1867» по одному источнику; решение за вами.
8. `minke`: `mk_whaling` теперь без верхней границы лет. Если нужен конец, ставьте 2025+ (охота идёт).
9. `bw_krill_crash` и др. общие: проверки не требуют.

## Отложенные правки (события в файлах вне моего списка)

Полный текст ru/en: `incoming/factcheck/deferred-patches-a.md`. Идентификаторы: hb_silver_bank, hb_east_australia_song (regions.json); bw_sri_lanka_road (regions.json); gw_western_birth (regions.json); bh_m_song, bh_m_midwinter (male-a.json); sci_right_catalog (scientists.json); rc_fifty (more-situations-3.json); sw_med_nets, sw_azores_lookouts, sw_dominica_clan (regions.json).

## Добавленные события (facts-a.json, 47 шт., префикс `fc_`)

- humpback: fc_hb_zanzibar, fc_hb_lobtail, fc_hb_whisper
- blue_whale: fc_bw_52hz, fc_bw_1966, fc_bw_heart
- fin_whale: fc_fw_elephant, fc_fw_iceland, fc_fw_pelagos
- gray_whale: fc_gw_scammon, fc_gw_atlantic, fc_gw_dieoff
- bowhead: fc_bh_roys, fc_bh_census, fc_bh_genes
- right_whale: fc_rw_basque, fc_rw_2017, fc_rw_1935
- rices_whale: fc_rc_species, fc_rc_night, fc_rc_plastic, fc_rc_dwh
- southern_right: fc_sr_aucklands, fc_sr_crier, fc_sr_payne
- minke: fc_mk_bioduck, fc_mk_jarpa, fc_mk_norway
- sei_whale: fc_sv_penas, fc_sv_norway, fc_sv_japan
- sperm_whale: fc_sw_essex, fc_sw_ceti, fc_sw_sleep, fc_sw_loud
- pygmy_sperm: fc_pk_nbhf, fc_pk_calm, fc_pk_split
- cuviers_beaked: fc_cb_bahamas, fc_cb_canary_ban, fc_cb_record, fc_cb_fossil
- bairds_beaked: fc_bb_wada, fc_bb_age
- northern_bottlenose: fc_nb_mpa, fc_nb_loyal, fc_nb_research

Источники для новых событий: Silver Bank и ветвь «Занзибар» (LiveScience выше); lobtail feeding (Allen et al. 2013, знание); шёпот матери и телёнка (Videsen et al. 2017, знание); 52 Гц (знание, Watkins/WHOI); 1966 запрет охоты на синих (знание); сердце (Goldbogen et al. 2019, знание); Элефант ([Herr et al. 2022](https://www.nature.com:443/articles/s41598-022-13798-7.pdf)); Исландия 2006, Пеллагос 2002, Скаммон 1857, Атлантический серый 2010, UME 2019–2023, «Супериор» 1848, перепись у Барроу, генетика гренландского кита (знание, без отдельной проверки); [Pettis 2022](https://www.frontiersin.org/journals/marine-science/articles/10.3389/fmars.2022.880910/pdf) и [NOAA TM](https://repository.library.noaa.gov/view/noaa/72014) для NARW; Kok 2023 для Райса; Окленд, Херманус, Пейн/Вальдес, bio-duck 2014, JARPA/ICJ 2014, Норвегия 1993, Essex 1820, CETI 2024, сон кашалотов, Багамы 2000, Канарский мораторий 2004, череп Кювье 1804, Вада, возраст 84 ([NOAA Baird](https://www.fisheries.noaa.gov/species/bairds-beaked-whale)), Гулли ([Dal.ca](https://www.dal.ca/news/media/media-releases/2025/07/29/media_opportunity__endangered_northern_bottlenose_whale_population_grew_significantly_after_the_gully_submarine_canyon_off_nova_scotia_declared_a_protected_area__shifting_their_greatest_threats_away_from_their_habitat.html)), Sei Penas 2015 (Häussermann 2017), Япония 2019 ([IWC](https://iwc.int/sei-whale)): знание плюс частичная проверка поиском. Для событий, помеченных «знание», прошу при вычитке выборочно перепроверить: fc_gw_scammon (1857), fc_cb_canary_ban (2004), fc_sr_aucklands («около двух тысяч»), fc_sr_crier (1992), fc_mk_bioduck (2014), fc_bb_wada (несколько веков), fc_rc_dwh (формулировка осторожная, без чисел).

## Что не доведено

- Не искал отдельно: часть «общеизвестных» утверждений (пометка «знание»), поведение в чисто повествовательных исходах.
- События вне моих файлов (14 правок выше) не применены.
- `sw_azores_lookouts` начало 1830: не подтверждено.

---

# Часть B

## Отчёт о проверке фактов, часть B

Виды: orca, bottlenose, pilot_whale, rissos, common_dolphin, commersons, spinner, false_killer, dusky, hectors, irrawaddy. Общие файлы: shared.json, common.json. Справочник: `species/03-дельфиновые.md` (поправлен).

Вердикты: ✔ подтверждено, ✎ неточно (исправлено), ~ смягчено / переписано нейтрально, ? спорно (оставлено осторожно), ◇ повествование (чувства, мотивы), не утверждение о мире.

Правки сделаны в `data/events/<файл>.json` и синхронно в `data/en/events/<файл>.json`. Число выборов и исходов, id, weights, effects не менялись (единственное изменение `when`: `ir_protected.years.min` 1994 → 2005).

## Важное: события в чужих файлах (правка отложена)

Часть событий моих видов лежит в файлах, которые править запрещено (`regions.json`, `scientists.json`, `more-situations.json`, `male-b.json`). Готовые правки (ru + en) собраны в скрипт **`incoming/factcheck/apply-b-external.mjs`** (запуск: `cd D:\claude\whalelife\app; node ..\incoming\factcheck\apply-b-external.mjs`, точечная замена с проверкой, что старая строка встречается ровно один раз; другие файлы он не трогает). Затрагивает 8 событий:

| id | файл | что меняется |
|---|---|---|
| or_ecotype_norway | regions | «тюлени на льдинах у берега» → «тюлени у берега» (у Норвегии льдин нет) |
| or_ecotype_iberia | regions | «около сорока на весь мир» → «три-четыре десятка во всей группе пролива» (это размер иберийской группы, а не мировая численность) |
| bn_moray_porpoise | regions | «самые крупные в мире» → «одни из самых крупных»; «старшие самцы объясняют игрой» → причина неясна даже наблюдателям |
| cm_kerguelen_remote | regions | «нет людей» → «почти нет людей» (на Кергелене есть научная станция) |
| sci_orca_census | scientists | «насчитали семьдесят одного» → «около семидесяти» (CWR и NOAA датируют цифру 71 то 1976, то 1974; EPA даёт 68) |
| cd_biscay_winter | more-situations | «Сардины и анчоусы» → «Мелкая рыба» (парные тралы там берут хека, сибаса и др.) |
| cm_newborn_size | more-situations | 70 см / 5 кг, «меньше большой рыбы» → «около 65 см, несколько кг» (источники: 55–65, 65–75 см; 4,5–7 кг) |
| cm_m_surf | male-b | «самкам это нравится» (мотив не подтверждён) → вид вообще любит прибой |

## Источники (то, что дал поиск)

- Южные резиденты, перепись: https://www.whaleresearch.com/history ; https://www.pugetsoundinfo.wa.gov/Indicator/Detail/32 ; https://www.mmc.gov/priority-topics/species-of-concern/southern-resident-killer-whale/
- Tahlequah: https://en.wikipedia.org/wiki/Tahlequah_(orca) ; https://www.nationalgeographic.com/animals/article/orca-mourning-calf-killer-whale-northwest-news
- Фарерский загон: https://www.wikipedia.org/wiki/Grindadrap ; https://www.nationalgeographic.com/culture/article/140911-faroe-island-pilot-whale-hunt-animals-ocean-science
- Гринды, менопауза: https://link.springer.com/10.1038/s41598-018-31047-8 ; https://pmc.ncbi.nlm.nih.gov/articles/PMC10636734/ ; https://pmc.ncbi.nlm.nih.gov/articles/PMC2429943
- Тасмания 2020: https://www.goodmorningamerica.com/news/story/400-whales-dead-mass-stranding-off-coast-australia-73196108 ; https://en.wikipedia.org/wiki/Cetacean_strandings_in_Tasmania
- Коммерсон: https://seaworld.org/animals/facts/mammals/commersons-dolphin/ ; https://animaldiversity.org/accounts/Cephalorhynchus_commersonii ; https://hal.archives-ouvertes.fr/hal-02197020 (Кергелен, рацион)
- Свисты афалин Сарасоты: https://www.frontiersin.org/articles/10.3389/fmars.2022.923046/pdf ; https://www.whoi.edu/oceanus/feature/whistle-chirp-squeak-what-does-it-mean-dolphin/ ; https://www.nationalgeographic.com/animals/article/florida-dolphin-whistles-language-communication
- Лагуна: https://www.pbs.org/wgbh/nova/article/dolphin-cooperative-hunting-humans-brazil ; https://pmc.ncbi.nlm.nih.gov/articles/PMC9963516
- Мори-Ферт: https://www.seawatchfoundation.org.uk/dolphin-attacks-on-moray-firth-harbour-porpoises/ ; https://www.discovermagazine.com/planet-earth/killer-dolphins
- Гектор / Мауи: https://www.doc.govt.nz/nature/habitats/marine/other-marine-protection/banks-peninsula/ ; https://www.doc.govt.nz/mauisestimate ; https://www.mpi.govt.nz/consultations/hectors-and-maui-dolphins-threat-management-plan-review ; https://www.doc.govt.nz/toxoplasmosis-dolphins
- Иравади: https://newsroom.wcs.org/News-Releases/articleType/ArticleView/articleId/11641/Myanmar-Establishes-New-Protected-Area-For-Critically-Endangered-Irrawaddy-Dolphin.aspx ; https://news.mongabay.com/2018/10/myanmar-expands-protected-area-for-rare-irrawaddy-dolphin/ ; https://www.worldwildlife.org/news/press-releases/numbers-of-critically-endangered-mekong-river-dolphin-stable/ ; https://news.mongabay.com/2022/04/death-of-last-river-dolphin-in-laos-rings-alarm-bells-for-mekong-population/ ; https://news.mongabay.com/2020/12/dolphins-face-growing-pressure-as-development-eats-into-borneos-interior
- Малая косатка: https://www.fisheries.noaa.gov/feature-story/endangered-population-false-killer-whales-main-hawaiian-islands-declining ; https://oceana.org/?p=16023 ; https://arxiv.org/pdf/1606.04519v2
- Вертун, Гавайи: https://www.fisheries.noaa.gov/feature-story/new-regulation-protects-hawaiian-spinner-dolphins-against-disturbance
- Тёмный дельфин: https://www.doc.govt.nz/nature/native-animals/marine-mammals/dolphins/dusky-dolphin/ ; https://www.frontiersin.org/articles/10.3389/fmars.2020.534507 (Перу)
- Косатки: Иберия https://en.wikipedia.org/wiki/Iberian_orca_attacks ; PCB https://www.nature.com/articles/srep18573 ; https://hwdt.org/news/2017/lulu-pcbs ; Тип D https://www.fisheries.noaa.gov/feature-story/scientists-find-mystery-killer-whales-cape-horn-chile ; Пенн-Ков https://www.whaleresearch.com/post/captured-sold-to-the-highest-bidder
- Белобочка: https://eia-international.org/blog/french-court-decision-will-save-thousands-of-common-dolphins-from-dying-in-fishing-nets/ ; https://www.ices.dk/news-and-events/news-archive/news/Pages/DolphinBycatch.aspx ; ETP: https://www.frontiersin.org/articles/10.3389/fmars.2021.754755 ; Средиземное море: https://www.oceancare.org/en/stories_and_news/iucn-med-sea-whales-dolphins/
- Риссо: https://www.fisheries.noaa.gov/species/rissos-dolphin ; https://www.mcsuk.org/ocean-learning/wildlife-a-z/rissos-dolphin/ ; Тайдзи https://www.dolphinproject.org/blog/rissos-targeted-in-taiji-hunts/

## ORCA

| Событие | Утверждение | Вердикт | Источник | Что изменено |
|---|---|---|---|---|
| or_ecotype | резиденты едят королевского лосося; Bigg's охотятся на млекопитающих молча; offshore едят акул с сточенными зубами | ✔ | известная литература по экотипам | «до самых дёсен» → «почти до дёсен» |
| or_ecotype_norway | карусельная охота на сельдь с ударом хвоста | ✔ | — | |
| or_ecotype_norway | «тюлени на льдинах у берега» | ✎ | в Норвегии нет льда у берега | внешний файл (скрипт) |
| or_ecotype_antarctic, or_wave_wash, or_type_c | волновая атака на льдинах (тип B), клыкач в море Росса (тип C), пятно над глазом | ✔ | литература по типам A–D | |
| or_ecotype_iberia | «около сорока на весь мир» | ✎ | https://en.wikipedia.org/wiki/Iberian_orca_attacks (39 особей в 2011, <50, CR); справочник: ~30–40 | три-четыре десятка во всей группе пролива (внешний файл) |
| or_tuna_gibraltar | синий тунец идёт через пролив, паромы, сети | ✔ | там же | |
| or_gibraltar | иберийские косатки ломают рули парусных яхт, c 2020 | ✔ (причина неизвестна) | там же | `when` в патче: 2020+, iberia |
| or_ecotype_patagonia, or_valdes_beach | охота у линии прибоя на детёнышей морских львов/слонов, учат годами | ✔; смерть на берегу | известная литература | гибель при охоте оставлена как повествование |
| or_carry_calf | 17 дней, больше тысячи километров | ✎ (занижено) | https://en.wikipedia.org/wiki/Tahlequah_(orca) (~1000 миль) | «около тысячи шестисот километров» |
| or_hunt_calf | серый кит с телёнком (регионы pnw и antarctic) | ✎ (в Антарктике серых китов нет) | — | «крупный кит с телёнком» |
| or_mother_dies_m | «самцы редко живут долго после потери» | ~ | Foster et al. 2012 (риск смерти у самцов 30+ резко растёт в первый год) | переписано на «риск резко растёт» |
| or_menopause | менопауза, бабушка | ✔ | — | |
| or_menopause (исход) | «внуки крупнее, чем должны» | ✎ | выгода бабушек: выживаемость внуков (Nattrass 2019) | «внукам с вами легче выжить» |
| or_sperm_circle | круг «маргаритка» у кашалотов, косатки нападают на самок с телятами | ✔; смерть от хвоста ◇ (документальных случаев гибели косаток нет) | — | оставлено как риск |
| or_shark_offshore | голубая акула, жёсткая шкура, зубы стираются, печень | ✔ (акулы), ? (печень у offshore не документирована; поедание печени известно для белых акул) | — | оставлено |
| or_boats_pnw | годы 1985+, лодки мешают слуху | ✔ | NOAA/MMC | |
| sci_orca_census | с 1976, «71» | ? (CWR: 1976 и 71; NOAA: 71 в 1974; EPA: 68) | https://www.whaleresearch.com/history | «около семидесяти» (внешний файл) |
| or_chinook_missing | нехватка чавычи, поход на юг | ✔ (южные резиденты ходят к Колумбии и Сакраменто) | MMC | |
| or_gibraltar/or_hunt_seal/or_dialect/or_pod/or_salmon_run/or_mother_dies_f | поведение, диалекты | ✔ / ◇ | — | |

## BOTTLENOSE

| Событие | Утверждение | Вердикт | Источник | Что изменено |
|---|---|---|---|---|
| bn_name_whistle | мать «поёт имя»; имя похоже на материнское и «всегда узнают как её дитя» | ✎ | подписные свисты теленок вырабатывает сам, они отличаются от материнского (Sayigh) | переписаны текст и исход (свист «перекликается», но свой) |
| bn_sponging | губка, самки, от матери к дочери | ✔ (Шарк-Бей; во Флориде и Бразилии этого нет) | справочник | оставлено; регион в `species.json` нет (см. предложения) |
| bn_alliance | союзы пар/троек | ✔ | — | |
| bn_fishermen | Лагуна: мулет, круглые сети, сигнал нырком | ✔ | https://www.pbs.org/wgbh/nova/article/dolphin-cooperative-hunting-humans-brazil | |
| bn_mud_ring | «кольцо из ила» (Флорида-Кис) | ✔ | справочник | |
| bn_bow_wave, bn_morbillivirus, bn_captors, bn_med_ferries, bn_elder_pod | носовая волна, эпидемии, отлов, паромы | ✔ | — | |
| bn_moray_porpoise | «самые крупные в мире»; «старшие самцы объясняют игрой» | ✎ / ~ | https://www.seawatchfoundation.org.uk/... («самые северные», крупнейшими не названы), причина неизвестна | «одни из самых крупных», причина неясна (внешний файл) |
| bn_shared_whistle | «не меньше двадцати типов» в Сарасоте | ✔ | https://www.whoi.edu/oceanus/feature/whistle-chirp-squeak-what-does-it-mean-dolphin/ (20–22) | |
| bn_calf_whistle | мать повышает свист рядом с детёнышем | ✔ | Sayigh et al. 2023 (PNAS), справочник | |

## PILOT_WHALE

| Событие | Утверждение | Вердикт | Источник | Что изменено |
|---|---|---|---|---|
| pw_birth, pw_stay_in_pod, pw_m_outside, pw_m_return | стаи 40+ (20–100+), самцы остаются в родной стае и спариваются с чужими | ✔ | справочник, Amos 1993 | |
| pw_squid_night | «ночью кальмары поднимаются, а вы идёте вниз» | ✎ (ночью гринды охотятся на глубине меньше) | — | «идёте за кальмарами»; в исходе «идёте вниз» заменено |
| pw_stranding | вожак ведёт стаю к берегу, спасатели с водой | ✔ / ? (причина массовых выбросов не доказана) | https://en.wikipedia.org/wiki/Cetacean_strandings_in_Tasmania | |
| pw_grind | люди бьют по воде металлическими шестами | ✎ | https://www.wikipedia.org/wiki/Grindadrap (камни на верёвках, лодки) | «бросают в воду камни на верёвках» |
| pw_orca_attack | кольцо матерей с телятами | ✔ (защитное построение документировано у ряда китообразных) | — | |
| pw_late_calf | гринды рожают почти до конца жизни | ✔ для длинноплавниковой | https://link.springer.com/10.1038/s41598-018-31047-8 (плодовитость падает, но не нулевая) | |
| pw_old_leader_f | «больше не рожаете» | ✎ (противоречило pw_late_calf) | то же | «детей рождается всё меньше» |
| pw_leader_dies | вожак — старая самка | ? (роль матриарха у гринд не доказана) | — | оставлено |
| pw_helping, pw_dolphin_mix | помощь больному, смешанные стаи | ✔ / ◇ | — | |

## RISSOS

| Событие | Утверждение | Вердикт | Источник | Что изменено |
|---|---|---|---|---|
| rd_scars, rd_whiter, rd_jaw_fight, rd_birth | шрамы от зубов собратьев, светлеют с возрастом, телята тёмные | ✔ | https://www.fisheries.noaa.gov/species/rissos-dolphin ; https://www.mcsuk.org/ocean-learning/wildlife-a-z/rissos-dolphin/ | |
| rd_squid_duel | шрамы от кальмаров | ✔ (часть шрамов; основная доля от сородичей) | там же | оставлено |
| rd_squid_night, rd_group_sleep | ночная охота на кальмаров, половина мозга спит | ✔ / ? (сон по половине мозга у Риссо напрямую не показан) | — | оставлено |
| rd_trawl, rd_pilot_friends, rd_bow_ride | сети, смешанные группы с гриндами, носовая волна | ✔ / ◇ | — | |

## COMMON_DOLPHIN

| Событие | Утверждение | Вердикт | Источник | Что изменено |
|---|---|---|---|---|
| cd_birth, cd_megapod | стаи в сотни и тысячи | ✔ (Калифорния, Тихий океан); для Ирландии/Биская преувеличение ? | справочник | оставлено |
| cd_tuna_net | кошельковый невод с тунцом (ETP), перелёт через поплавки | ✔ | https://www.frontiersin.org/articles/10.3389/fmars.2021.754755 (в среднем 347 тыс. в год 1959–72) | |
| cd_med_empty | «стаи по сотне, теперь едва ли десяток» | ~ | EN Средиземного моря с 2003 | «большие стаи… редко больше десятка» |
| cd_mix_species | «в два раза эффективнее» | ✎ (числа нет) | — | «заметно легче» |
| cd_echelon | поток матери, «эшелон» | ✔ | Noren 2008 | |
| cd_biscay_winter | парные тралы, погибшие на берегах Франции | ✔; «сардины и анчоусы» ? | https://www.ices.dk/news-and-events/news-archive/news/Pages/DolphinBycatch.aspx | внешний файл |
| cd_shark, cd_leaping, cd_race, cd_m_pod, cd_m_race | акулы, прыжки, скорость, самцы | ✔ / ◇ | — | |

## COMMERSONS

| Событие | Утверждение | Вердикт | Источник | Что изменено |
|---|---|---|---|---|
| cm_birth | малыш «чёрно-белый» | ✎ | https://seaworld.org/animals/facts/mammals/commersons-dolphin/ (рождаются серыми, белеют за 4–6 мес.) | «серы» |
| cm_penguins | охота вместе с пингвинами, пингвины «делятся уловом» | ~ (взаимодействия не подтверждены, есть пересечение рациона) | https://worldspecies.org/relations/dietoverlap/828765/833991 | переписано: общая рыба, пингвины не замечают |
| cm_orca_coast | «косатки не решаются в прибой» | ~ (патагонские косатки заходят на мелководье) | — | «косаткам тесно и неудобно» |
| cm_kerguelen_remote | «нет людей» | ✎ | станция Port-aux-Français | внешний файл |
| cm_kerguelen_icefish | ледяная рыба на Кергелене | ✔ | https://hal.archives-ouvertes.fr/hal-02197020 | |
| cm_newborn_size | 70 см, 5 кг, «меньше большой рыбы» | ✎ | SeaWorld 55–65 см, 4,5–5,5 кг; Naturalis 65–75 | внешний файл |
| cm_m_surf | самкам нравится прибой | ~ (мотив не подтверждён) | — | внешний файл |
| cm_surf, cm_panda, cm_trawl, cm_gillnet, cm_patagonia_menu, cm_cold, cm_sea_lion | прибой, «панда», прилов, рацион | ✔ / ◇ | — | |
| cm_kelp | игра с водорослью | ◇ (поведение не подтверждено) | — | оставлено |

## SPINNER

| Событие | Утверждение | Вердикт | Источник | Что изменено |
|---|---|---|---|---|
| sp_spin | «до четырёх оборотов», «слышно на километры» | ✎ / ? (справочник: до 7 оборотов; расстояние не подтверждено) | — | «несколько оборотов», «далеко» |
| sp_rest, sp_night, sp_tourists | отдых днём в бухтах 4–5 ч, ночная охота | ✔ | https://www.fisheries.noaa.gov/feature-story/new-regulation-protects-hawaiian-spinner-dolphins-against-disturbance | |
| sp_tuna | ETP, желтопёрый тунец, кошельковый невод 1959–1990 | ✔ | Frontiers 2021 | |
| sp_female_*, sp_male_* | поведение размножения | ◇ | — | |

## FALSE_KILLER

| Событие | Утверждение | Вердикт | Источник | Что изменено |
|---|---|---|---|---|
| fk_share | делятся добычей (махи-махи) | ✔ | https://oceana.org/?p=16023 | |
| fk_longline | «одна из главных опасностей» | ~ (причина упадка не установлена, прилов в основном у пелагической популяции) | https://www.mmc.gov/priority-topics/species-of-concern/main-hawaiian-islands-insular-population-of-false-killer-whales/ | «известная опасность» |
| fk_insular | ~140 особей, убывает | ✔ (139 в 2022, −3,5% в год с 2013) | https://www.fisheries.noaa.gov/feature-story/endangered-population-false-killer-whales-main-hawaiian-islands-declining | |
| fk_elder | «60 с лишним лет» | ~ (до 62–63 самки, 57–58 самцы) | oceana, Baird | «шестидесяти лет и чуть больше» |
| fk_male_pod | самцы чаще остаются в семье | ? | — | «судя по всему, остаются» |
| fk_male_hunt | тунец, махи-махи, мелкий дельфин | ✔ | NOAA | |
| fk_birth, fk_female_*, | семья, бабушки | ✔ (пострепродуктивная фаза) | https://arxiv.org/pdf/1606.04519v2 | |

## DUSKY

| Событие | Утверждение | Вердикт | Источник | Что изменено |
|---|---|---|---|---|
| dd_night | Кайкура, ночной слой в каньоне | ✔ | https://www.doc.govt.nz/nature/native-animals/marine-mammals/dolphins/dusky-dolphin/ | |
| dd_anchovy | Патагония, шар анчоуса, прыжки как зов | ✔ / ? (функция прыжков спорна) | та же + диссертация | |
| dd_acrobat | прыжки «видимо, помогают звать» | ✔ (осторожно уже написано) | DOC | |
| dd_orcas | «косатки не заходят на мелководье» | ~ | Te Ara (косатки на дусках) | «не лезут в самое мелкое место» |
| dd_peru_net | жаберные сети, анчоус, сети плохо отражают звук | ✔ | https://www.frontiersin.org/articles/10.3389/fmars.2020.534507 | |
| dd_male_herd | «потом спят в мелкой воде» | ~ | — | «отдыхают бок о бок» |
| dd_male_show, dd_female_calf | выбор партнёра по прыжкам | ◇ | — | |

## HECTORS

| Событие | Утверждение | Вердикт | Источник | Что изменено |
|---|---|---|---|---|
| ht_birth | детёныш «чуть больше метра» | ✎ (новорожд. меньше метра; точные цифры в поиске не нашёл) | — | «меньше метра» |
| ht_banks | «с 1988 года первое в мире убежище» | ✎ | https://www.doc.govt.nz/nature/habitats/marine/other-marine-protection/banks-peninsula/ («первое в НЗ») | «первое морское убежище для морских млекопитающих в НЗ» |
| ht_gillnet | годы 1960–, гибель в сетях | ✔ | DOC: сети главная угроза | |
| ht_maui | «около полусотни» | ✔ (54, 2020–21; 48–66) | https://www.doc.govt.nz/mauisestimate | |
| ht_small | не больше 1,5 м, «убежище от косаток» | ✔ / ~ | — | «мельче и спокойнее» |
| ht_male_play, ht_male_coast | прибой привлекает самок, самцы охраняют участок | ~ | — | смягчено |
| ht_female_calf, ht_female_bay | редкие роды, лодки | ✔ / ◇ | — | |

## IRRAWADDY

| Событие | Утверждение | Вердикт | Источник | Что изменено |
|---|---|---|---|---|
| ir_cooperate | рыбак зовёт дельфинов, сеть, рыба вырывается | ✔ | https://newsroom.wcs.org/... | «стучит по борту» вместо «бьёт веслом» |
| ir_spit | выплёвывание воды сбивает рыбу в клубок | ? | — | «возможно» |
| ir_gillnet | жаберные сети главная опасность | ✔ | WCS | |
| ir_protected | «около 70 км, с 1994 года» | ✎ | WCS/Mongabay (Dec. 2005, 74 км; 2018: ещё 100 км) | «семидесяти четырёх», «с 2005»; `years.min` 1994 → 2005 |
| ir_mekong | «около сотни на всю реку» | ✎ | https://www.worldwildlife.org/... (89 в 2020) | «меньше ста» |
| ir_male_boat | «подбрасывает рыбу» | ~ | — | «ныряют и бьют хвостами» |
| ir_birth, ir_female_*, ir_male_pool | внешность, угроза сетей, редеющая популяция | ✔ / ◇ | — | |

## SHARED / COMMON

| Событие | Утверждение | Вердикт | Что изменено |
|---|---|---|---|
| sh_first_breath | роды хвостом вперёд, мать подталкивает | ✔ | |
| sh_milk | «много раз в час» | ✎ (у усатых реже) | «много раз в день» |
| sh_noise | пневмопушки, каждые несколько секунд | ✔ (импульс раз в ~10 с) | |
| sh_plastic, sh_oil, sh_red_tide | пластик, нефть, красный прилив | ✔ | |
| sh_sonar | «пузырьки пронзают суставы» | ? (газовые пузыри от гидролокатора — гипотеза) | «в крови будто закипают пузырьки» |
| sh_stranded_relative, sh_old_friend | помощь сородичу, узнавание через годы | ✔ (в неволе до 20 лет) | |
| sh_whale_fall_found | падаль кита кормит сообщество | ✔ | |
| sh_dolphins_ride | дельфины на носовой волне кита | ✔ | |
| sh_calf_year | «слеп к миру» | ✎ (телята зрячие) | «ещё ничего не знает о мире» |
| sh_last_journey | возвращение к месту рождения перед смертью | ◇ (документальных подтверждений нет) | оставлено как легенда, цель — повествовательная |
| sh_mating_*, sh_neighbors | «поют» | ◇ (поют усатые и кашалоты; зубатые свистят) | оставлено: события общие |
| common.json (6 событий) | погода, течения, звёзды | ◇ без утверждений о мире | без изменений |

## Предложения по параметрам видов (я `species*.json` не трогал)

1. `bottlenose.regions.scotland.desc`: «самые крупные в мире афалины» → «одни из самых крупных афалин в мире» (подтверждения «самые» нет).
2. `bottlenose`: событие `bn_sponging` не привязано к региону, а губкой пользуются только в Шарк-Бей (Австралия). Либо добавить регион `shark_bay`, либо привязать событие к такому региону и поставить `bn_sponging.when.regions`.
3. `common_dolphin.regions.med.desc` («Когда-то здесь были огромные стаи, теперь их всё меньше») ✔; можно дописать «Альборанское море ещё держится».
4. `false_killer`: добавить регион Гавайев-insular можно через флаг; значения `lifespan [50,63]` ✔ (сейчас максимум совпадает с самками).
5. `commersons.lifespan [15,25]` и `maturity 5` без возражений; `commersons` в справочнике статус «DD (2008)», вероятно, устарел (проверить на сайте МСОП).
6. `hectors.regions.north_island.desc`: «осталось около полусотни» ✔ (54, 2020–21).
7. `irrawaddy.regions.mekong`: можно дописать «меньше сотни»; `mahakam` ~80 особей.
8. `ir_protected.when.years.min` я поменял на 2005 (в `event-patches.json` этого события нет).
9. `or_ecotype`/`or_hunt_calf` в `event-patches.json` ограничены регионами (pnw, antarctic), текст теперь нейтрален для обоих.

## Добавленные события (`facts-b.json`, 31 событие, переводы 31/31)

| id | вид / регион | факт |
|---|---|---|
| fc_or_granny | orca, pnw, 1976–2016 | J2 «Бабушка», самая старая особь, >100 лет по оценкам |
| fc_or_penn_cove | orca, pnw, 1965–1975 | отлов косаток для океанариумов (Пенн-Ков, 1970) |
| fc_or_pcb | orca, iberia, 1985+ | ПХБ в жире косаток Гибралтара |
| fc_or_type_d | orca, antarctic/patagonia, 2019+ | тип D, образец у живых впервые в 2019 |
| fc_bn_whistle_20y | bottlenose | узнавание свиста через 20 лет |
| fc_bn_sarasota | bottlenose, florida, 1970+ | обследования афалин Сарасоты с 1970 |
| fc_bn_laguna | bottlenose, brazil | 86% улова при слаженном нырке, +13% выживаемости |
| fc_pw_tasmania | pilot_whale, southern, 2020+ | выброс 470 гринд, ~110 спасено |
| fc_pw_mercury | pilot_whale, faroe, 2000+ | ртуть и ПХБ в гриндах, советы врачей |
| fc_rd_teeth | rissos | зубы только на нижней челюсти |
| fc_rd_taiji | rissos, japan, 1970+ | загон дельфинов Риссо в Тайдзи |
| fc_rd_catalina | rissos, california | ночная охота на кальмаров, датчики |
| fc_cd_biscay_ban | common_dolphin, ireland, 2024+ | зимний запрет лова в Бискайском заливе |
| fc_cd_etp | common_dolphin, california, 1990+ | «dolphin-safe», отступление судна с опусканием края сети |
| fc_cd_alboran | common_dolphin, med, 1990+ | Альборанский оплот, статус EN с 2003 |
| fc_cm_colour | commersons, calf | телята серые, белеют за несколько месяцев |
| fc_cm_upside_down | commersons | кувыркание брюхом вверх (✔ поведение, причина неизвестна) |
| fc_cm_kerguelen_isolated | commersons, kerguelen | отдельный подвид, ~9000 км до Патагонии |
| fc_sp_rule2021 | spinner, hawaii, 2021+ | правило 50 ярдов |
| fc_sp_chase | spinner, etp, 1959–1990 | погоня вертолётом и катерами, невод |
| fc_fk_postrep | false_killer, female, elder | пострепродуктивная фаза |
| fc_fk_weak_hooks | false_killer, hawaii, 2012+ | «слабые» крючки, ESA 2012 |
| fc_fk_sperm | false_killer, pacific | нападения на кашалотов |
| fc_dd_peru_ban | dusky, peru, 1990+ | запрет охоты 1996, наживка на акул |
| fc_dd_wursig | dusky, patagonia, 1975+ | наблюдения за прыжками с берега (теодолит) |
| fc_ht_toxo | hectors, 2000+ | токсоплазмоз, 7 из 28 вскрытых |
| fc_ht_2020 | hectors, south_island, 2020+ | расширение запретов сетей с 1.10.2020 |
| fc_ht_range | hectors, south_island | малый ареал, слабый обмен между группами |
| fc_ir_mahakam | irrawaddy, mahakam, 1990+ | песут, ~80 особей, баржи и сети |
| fc_ir_electro | irrawaddy, ayeyarwady, 2000+ | электролов |
| fc_ir_laos | irrawaddy, mekong, 2022+ | в лаосском омуте умер последний дельфин |

Ограничения: для спиннера и тёмного дельфина новых событий два (сильных проверенных фактов на третье не набралось); у малой косатки фраза «в Галапагосах нападение на кашалотов» опирается на общие справочные источники, оригинал Palacios & Mate 1996 мне открыть не удалось. Для fc_or_type_d, fc_cm_upside_down, fc_rd_teeth, fc_ht_range и fc_cm_kerguelen_isolated подтверждения в поиске частичные (см. выше): детали взяты из обзорных источников и справочника.

## Проверки

`node tools/check-content.mjs`: все жизни завершаются (1552 сочетания). `node tools/check-translations.mjs en`: 594 из 594 событий переведено, facts-b 31/31.

---

# Часть C

## Отчёт о проверке фактов, часть C

Виды: beluga, narwhal, harbour_porpoise, vaquita, boto, baiji, dalls_porpoise, ganges_dolphin. Межвидовые файлы: era-events, scientists, family-echoes, ocean (регионы, more-situations*, male-* для моих видов проверены внутри видовых выгрузок: так их разложил `extract-claims`; отдельных `_regions.md` и т. п. нет).

Вердикты: ✔ подтверждено, ✎ неточно, исправлено, ~ смягчено/нейтрально, ? спорно. Поисковые запросы шли в основном через WebSearch; «источник» ниже: что именно дал поиск (NOAA, DFO, EIA, IUCN CSG, Sea Shepherd, Frontiers и др.).

## Источники (по порядку использования)
- Вакита, счёты 2023–2025: https://iucn-csg.org/wp-content/uploads/2024/12/Reporte-Crucero-Vaquita-2024-Ingles-Final.pdf ; https://seashepherd.org/2024/06/11/2024-vaquita-survey/ ; https://iucn-csg.org/wp-content/uploads/2025/11/Report-vaquita-acoustic-and-visual-survey-2025-EN-Nov-11-clean-FINAL.pdf
- Длина новорождённой вакиты 70–78 см: https://aquariumofpacific.org/onlinelearningcenter/species/vaquita ; https://www.mmc.gov/priority-topics/species-of-concern/vaquita/
- VaquitaCPR 2017: https://www.mmc.gov/priority-topics/species-of-concern/vaquita/ ; https://news.mongabay.com/2017/11/vaquitacpr-ends-capture-program-in-gulf-of-california-after-vaquita-dies-in-captivity/
- Бетонные блоки с крюками (с 2022): https://mexiconewsdaily.com/news/navy-plan-protect-vaquita-risk ; https://news.mongabay.com/2024/05/fishers-decry-underhanded-new-initiative-to-protect-mexicos-vaquita/
- Балтика, SAMBAH 497 (80–1091), PBR 0,7: https://indicators.helcom.fi/wp-content/uploads/2023/04/Abundance-of-harbour-porpoise_Final_April_2023.pdf ; https://www.ices.dk/advice/Advice-activities/2024_%20attachements/DGMARE_request_Support_for_Action_Plan_and_HPBaltic.pdf
- Глубины ныряния морской свиньи (410 м, среднее максимальное 248 у меченых в Гренландии; 132 м в датских водах): https://journal.iwc.int/index.php/jcrm/article/view/668 ; https://mmru.ubc.ca/?p=37561
- Серые тюлени как хищники свиней: https://pmc.ncbi.nlm.nih.gov/articles/PMC4262184 ; https://research.wur.nl/en/publications/porpoises-from-predators-to-prey
- Узкополосные высокочастотные щелчки и косатки: https://www.frontiersin.org/articles/10.3389/fphys.2013.00052/full ; https://www.ncbi.nlm.nih.gov/pmc/articles/PMC3665716/
- Шум забивки свай, порог 160 дБ на 750 м (Германия, с 2008): https://tethys.pnnl.gov/publications/effects-noise-mitigated-offshore-pile-driving-harbour-porpoise-abundance-german-bight
- Белуха, залив Кука: https://www.fisheries.noaa.gov/media-release/noaa-releases-new-population-estimate-endangered-cook-inlet-beluga-whales ; https://www.mmc.gov/priority-topics/species-of-concern/cook-inlet-beluga-whale/
- Зрелость белух: https://www.canada.ca/en/environment-climate-change/services/species-risk-public-registry/cosewic-assessments-status-reports/beluga-whale/chapter-7.html ; https://animaldiversity.org/accounts/Delphinapterus_leucas
- Белуга, Сагеней и Сент-Лоуренс: https://www.canada.ca/en/environment-climate-change/services/species-risk-public-registry/recovery-strategies/beluga-whale-st-lawrence-estuary-population/chapter-2.html ; DFO https://waves-vagues.dfo-mpo.gc.ca/library-bibliotheque/41309352.pdf
- Белуха в Темзе (2018) и Сене (2022): https://en.wikipedia.org/wiki/Benny_the_Beluga_Whale ; https://www.npr.org/2022/08/10/1116688738/a-stranded-whale-is-removed-from-the-seine-river-and-will-be-moved-to-saltwater
- Нарвал, чувствительный бивень: https://news.harvard.edu/gazette/story/2014/03/secrets-of-the-narwhal-tusk/ (есть возражения Laidre)
- Нарвал, удар бивнем по рыбе, дрон 2016/2017: https://www.canada.ca/en/fisheries-oceans/news/2017/05/canadian_scientificfootageconfirmsuseofnarwhaltusk.html
- Свинья Далла, охота в Японии: https://eia-international.org/report/stop-the-dalls-disaster/ ; https://www.fisheries.noaa.gov/species/dalls-porpoise
- Дрифтерный прилов, резолюция ООН 46/215: https://www.refworld.org/node/5831 ; https://www.fao.org/4/T0502E/T0502E02.htm
- Помеси свиньи Далла и обыкновенной: https://cascadiaresearch.org/wp-content/uploads/2004/08/WillisetalCJZ2004.pdf
- Байцзи: Ци-Ци и экспедиция 2006: https://www.nature.com/news/2006/061211/full/news061211-13.html ; https://english.cas.cn/newsroom/archive/news_archive/nu2002/201502/t20150215_136283.shtml ; перепись 1997–99: https://pmc.ncbi.nlm.nih.gov/articles/PMC2391192
- Боуто, Тефе 2023: https://www.npr.org/2023/10/03/1203173296/dolphins-found-dead-brazil-amazon ; мораторий на пиракатингу: https://iucn-csg.org/amazon-dolphins-as-fish-bait-brazil-introduces-a-moratorium-on-piracatinga-fishing/ ; https://news.mongabay.com/2023/10/fishing-ban-extension-raises-hopes-for-iconic-amazon-pink-river-dolphin/
- Гангский дельфин: заказник Викрамшила (7.08.1991): https://betastate.bihar.gov.in/vikramshila ; Проект «Дельфин» и статус 2009: https://www.drishtiias.com/daily-updates/daily-news-analysis/project-dolphin ; жир как приманка: https://wti.org.in/wp-content/uploads/2022/02/bait-and-watch.pdf

## Белуха (beluga)

| Событие | Утверждение | Вердикт | Что изменено |
|---|---|---|---|
| bg_m_pod (male-c) | самцы созревают «лет в одиннадцать» | ✎ источники: 7–9 (ADW/COSEWIC 6–7, SeaWorld 8–9; у отдельных популяций выше); 11 не подтверждается | убрана цифра в RU и EN |
| bg_saguenay | «Осенью… идёте к фьорду»; раньше заходили за Квебек | ✎ в Сагеней белухи в основном летом; исторический ареал доходил выше Квебека ✔ | «Летом», формулировка про прошлое смягчена |
| bg_cook_inlet | «несколько сотен» | ✔ с 1998 года (279 в 2018, 331 в 2021–22; 1979: ~1300) | патч: годы min 1990 → 1998 |
| bg_captors | отлов для неволи 1960–2005 | ✎ отлов в России (Охотское море, «китовая тюрьма» 2018–19) продолжался | патч: max 2005 → 2019 |
| bg_harness | упряжь, 2019 | ✔ Hvaldimir, 2019 | — |
| bg_estuary_traffic, bg_polluted_estuary | самая южная популяция, загрязнение | ✔ | — |
| bg_moult, bg_canary, bg_face | линька в устьях, «морские канарейки», мимика мелона, кольца пузырей | ✔ | — |
| bg_narwhal | гибрид белухи и нарвала | ✔ (один череп, Гренландия, 1990), «детёныш» художественный | — |
| bg_ice_trap, bg_orca_arctic, bg_bristol_salmon, bg_white_sea_solovki, bg_lost_river, bg_m_late | ледовый плен, косатки при таянии льда, лосось, Соловки, пресная вода | ✔ в общих чертах; «кожа слезает кусками» в пресной воде оставлена как правдоподобное | — |
| era_aquarium_nets (для белухи) | отлов для аквариумов 1960–2000 | ✎ см. выше | years max 2000 → 2019 в era-events.json |

## Нарвал (narwhal)

| Событие | Утверждение | Вердикт | Что изменено |
|---|---|---|---|
| nw_deep_dive | палтус на 1,5 км | ✔ (рекорды ~1500–1800 м) | — |
| nw_tusk_senses | бивень ощущает солёность, температуру, давление | ? гипотеза Nweeia 2014, критика Laidre | добавлено «возможно» |
| nw_hunters | охота «тысячи лет» | ~ не подтверждено в таком виде | «много веков» |
| nw_old_tusk | «сетка трещин и мха» | ~ мох не подтверждён | «трещин и царапин» |
| nw_east_greenland_remote | «лёд почти весь год, посёлков нет на сотни км, почти никто не посещает» | ✎ есть Ittoqqortoormiut и Tasiilaq | смягчено |
| nw_orca_ice, nw_polar_bear, nw_icebreaker, nw_greenland_kayaks, nw_tusk_fencing, nw_female_lead, nw_beluga | косатки, медведи у трещин, судоходство, каяки, дуэли бивней, самки без бивня | ✔ | — |

## Обыкновенная морская свинья (harbour_porpoise)

| Событие | Утверждение | Вердикт | Что изменено |
|---|---|---|---|
| hp_baltic, hp_baltic_few (regions) | «почти пресное море» | ✎ Балтика солоноватая | «солоноватое» (RU+EN) |
| hp_baltic, hp_baltic_hear | «несколько сотен», PBR | ✔ 497 (80–1091); допустимая гибель 0,7 в год | «меньше чем одной особи в год» |
| hp_seals | тюлени нападают «не для еды, а потому что могут» | ✎ серые тюлени — один из главных хищников у берегов Нидерландов, добычу съедают не всегда | формулировка исправлена |
| hp_deep_herring | «регулярно ныряют на 200 м, иногда глубже 400» | ✎ 410 м у двух меченых самок в Гренландии, в датских водах 132 м | «ныряют и на 200 м, отдельные меченые до 400» |
| hp_gillnet | сети «на ночь, утром снимаются» | ~ сроки разные | «на несколько часов или сутки» |
| hp_summer_calf | рождение май–июль, молоко 8–12 мес., рыба с ~5 мес. | ✔ (UBC MMRU; NOAA) | — |
| hp_annual_calf, hp_sperm_race, hp_m_small, hp_m_season | ежегодные роды, соревнование сперматозоидов, самцы мельче самок | ✔ | — |
| hp_pingers, hp_wind_farm | пингеры, забивка свай | ✔ (пингеры с 1990-х, ЕС с 2005; ветропарки 2000-е); патчи 1995 и 2005 разумны | — |
| hp_boats_shy, hp_tide_race, hp_north_sea_trawl, hp_cold_winter, hp_always_hungry, hp_birth | поведение | ✔ | — |

## Вакита (vaquita)

| Событие | Утверждение | Вердикт | Что изменено |
|---|---|---|---|
| vq_birth | «чуть больше метра» | ✎ новорождённые 70–78 см | «около семидесяти пяти сантиметров» |
| vq_totoaba_net | «по ночам… лодки без огней»; легальный и нелегальный лов | ✎ с 1935 года лов тотоабы был и легальным (запрет с 1975) | убраны «ночью/без огней», «очень большие деньги» |
| vq_navy_patrol, vq_ban | флот, запрет 2015 | ✔ | — |
| vq_hope | детёныш при учёных | ✔ телята фиксировались 2017–2018 и 2023; годы 2018 оставлены | — |
| vq_cpod | C-POD с 2011, кражи | ✔ | — |
| vq_refuge_edge | запретная зона 2017 | ✔ (убежище 2005, Zero Tolerance Area 2015–17) | — |
| vq_few_calves | 2023: телята, потом нет | ✔ 2023 телята, 2024 ни одного новорождённого | — |
| vq_survey, vq_dolphins, vq_ghost_net | съёмка 1985+, афалины, брошенные сети | ✔/~ (афалины: нет данных о совместных играх, оставлено как художественное) | — |

## Боуто (boto)

| Событие | Утверждение | Вердикт | Что изменено |
|---|---|---|---|
| bo_birth, bo_flood, bo_varied_menu | серые телята розовеют; подъём воды ~10 м; >50 видов рыб, крабы, черепахи | ✔ | — |
| bo_encantado | легенда об энкантадо | ✔ | — |
| bo_piracatinga | охота ради приманки; патч min 2000 | ✔ (мораторий 2015, продлён 2020, 2023 без срока) | — |
| bo_mercury, bo_dam | ртуть, плотины (патчи 1980/1990) | ✔ | — |
| bo_tourists | прикорм у пирса | ✔; «забываете, как ловить сами» ~ | смягчено |
| bo_male_display, bo_caiman, bo_tucuxi | ветки в пасти, чёрный кайман, тукуши | ✔ | — |

## Байцзи (baiji)

| Событие | Утверждение | Вердикт | Что изменено |
|---|---|---|---|
| bj_goddess | рис в воду; принцесса | ~ рис не подтверждается; принцесса в версиях легенды разная | убран рис, «девушкой» |
| bj_lake | озёра Дунтин и Поян, «совсем нет барж» | ✎ в озёрах байцзи не видели с 1970-х | «почти нет барж»; патч: years max 1980 |
| bj_dam | плотина, патч min 1970 | ✎ Гэчжоуба перекрыла реку в 1981 | патч: min 1981 |
| bj_survey | шесть недель, две лодки; патч min 1997 | ✎ это экспедиция 2006 года (шесть недель, ноябрь–декабрь) | патч: min 2006 |
| bj_ships, bj_hooks, bj_electric, bj_silence, bj_distant_call_*, bj_finless_neighbour, bj_birth | суда, «катящийся крючок», электролов, соседняя гладкая свинья | ✔ (электролов — 40% гибели 1990-х) | — |

## Свинья Далла (dalls_porpoise)

| Событие | Утверждение | Вердикт | Что изменено |
|---|---|---|---|
| dp_rooster | «30 узлов, ничто не быстрее вас» | ? популярная оценка (~55 км/ч) | «считается… почти никто не быстрее» |
| dp_harpoon | «тысячи в год — самая большая охота на китообразных в мире» | ? EIA и др.: самая большая прямая охота; квоты 12–13 тыс., факт сильно ниже (в 2016 около тысячи) | «одна из самых крупных» |
| dp_net | «несколько десятков в год» | ✎ сегодня десятки, в годы дрифтерного лова (1981–87) сотни и тысячи | формулировка расширена |
| dp_orcas, dp_bow, dp_birth, dp_female_*, dp_male_* | косатки, носовая волна, пятно | ✔ | — |

## Гангский дельфин (ganges_dolphin)

| Событие | Утверждение | Вердикт | Что изменено |
|---|---|---|---|
| gd_birth, gd_side | почти слепой, плывёт на боку, ил, креветки | ✔ | — |
| gd_farakka (1975+) | Фаракка «дальше хода нет» | ~ водосброс со шлюзом; популяция разделена | «почти невозможно» |
| gd_sanctuary (1991+) | Султангандж–Кахалгаон | ✔ заказник Викрамшила, 7.08.1991, 50–60 км | — |
| gd_net, gd_noise, gd_female_*, gd_male_* | сети, суда и землечерпалки (с 1990), омуты | ✔ | — |

## Межвидовые файлы

| Файл / событие | Утверждение | Вердикт | Что изменено |
|---|---|---|---|
| era_sail_whaleboat | «шестеро гребцов и гарпунщик» | ✎ в вельботе шесть человек, гарпунщик один из них | «шесть человек в лодке, гарпунщик на носу» |
| era_moratorium | «люди договорились: охота запрещена» | ✎ запрещён коммерческий промысел (IWC, 1986); Япония, Норвегия, Исландия продолжают | «Страны договорились: коммерческая охота запрещена» |
| era_aquarium_nets | годы 1960–2000 | ✎ см. выше | max 2019 |
| era_steam_catcher, era_factory_fleet | гарпунная пушка, 1925 фабрика | ✔ | — |
| era_blob | 2014–2016, водоросли, птицы, львы | ✔ | — |
| era_quiet_year | 2020–2021, тише океан | ✔ | — |
| era_drone | 2012, дыхание | ✔ | — |
| era_sail_dolphins, era_quiet_* , era_climate_ice, era_trawl_boom, era_emptying_ocean | общие | ✔ | — |
| sci_listening_cables | «повесила армия» | ✎ SOSUS — флот США | «военный флот», в EN navy |
| sci_lone_voice | 52 Гц с 1989 | ✔ | — |
| sci_disentangle | 1990 | ✔ (с 1984 у Provincetown; патч корректен) | — |
| family-echoes | фактических утверждений о мире нет (только отсылки к фактам жизни) | ✔ | — |
| ocean.json | warm/rich/cold, красный прилив, «с 1960» | ✔ | — |
| data/event-patches.json | годы для моих событий | см. изменения выше (bg_captors, bg_cook_inlet, bj_dam, bj_survey, +bj_lake) | — |
| eras.json | границы эпох | ✔ приемлемо (замечание: «наши дни» 1986–2025; охота на малых китообразных в Японии не прекратилась) | — |

## Предложения (файлы не правил)

**Параметры видов / регионы (species.json, species-extra-*.json):**
- beluga: зрелость самцов 11 → 8–9 (источники 7–9; самки 8 → 5–8, диапазон 4–10); регион st_lawrence: «около девятисот» → «несколько сотен–около тысячи» (оценки 2009–2022: 676–1257 с большой погрешностью); регион cook: «Маленькая изолированная популяция» ✔, можно добавить «около трёхсот».
- harbour_porpoise: регион baltic: «почти пресное море» → «солоноватое море»; зрелость 4 ✔; жизнь 8–20 ✔ (реальный максимум ~24).
- vaquita: жизнь 15–22 — максимум оценивается ~20, ok; желательно timeScale оставить 1.
- ganges_dolphin: регион ganges: «плотины и шум судов» ✔; maturity 8 — у самок ~10 лет по литературе? не подтверждено поиском, пометить «?».
- baiji: событий с годами после 2006 нет — рекомендую ограничить год рождения ≤ 2002 в движке (если есть такая настройка), иначе игрок может жить в «после вымирания».
- dalls_porpoise: japan region «лодки с гарпунами» ✔.
- eras.json / ocean.json: изменений не требуется.

## Добавленные события (`facts-c.json`, RU+EN, 13 шт.)

Новых событий меньше целевых 3–5 на вид: добавлены только те, у которых факты подтверждены поиском.

| Вид | id | Факт |
|---|---|---|
| beluga | fc_bg_wrong_river | белухи в Темзе (2018) и Сене (2022), годы ≥ 2018 |
| narwhal | fc_nw_tusk_stun | дрон 2016/2017: удар бивнем по тресковым |
| harbour_porpoise | fc_hp_bubble_curtain | пузырьковая завеса, порог 160 дБ на 750 м (Германия, 2008) |
| harbour_porpoise | fc_hp_quiet_clicks | узкополосные щелчки >100 кГц и косатки (гипотеза) |
| vaquita | fc_vq_cpr | VaquitaCPR, октябрь 2017 |
| vaquita | fc_vq_blocks | бетонные блоки с крюками, с 2022 |
| baiji | fc_bj_qiqi | Ци-Ци, январь 1980, озеро Дунтин, умер 2002 |
| baiji | fc_bj_count | переписи 1997–1999: минимум 13 особей |
| boto | fc_bo_tefe | озеро Тефе, сентябрь–октябрь 2023, 150–200 погибших |
| dalls_porpoise | fc_dp_hybrid | помеси с обыкновенной свиньёй (Британская Колумбия) |
| dalls_porpoise | fc_dp_driftnet | дрифтерные сети, резолюция ООН 46/215 (1991) |
| ganges_dolphin | fc_gd_oil | жир дельфинов как приманка (≥1980) |
| ganges_dolphin | fc_gd_project | национальное водное животное 2009, «Проект Дельфин» 2020 |

## Проверка

`node tools/check-content.mjs`: данные ок (516 событий), все жизни завершаются. `node tools/check-translations.mjs en`: переведено 516 из 516.

## Не проверено

Часть мелких деталей (скорость нарвала по льду, поведение при приближении лодки, «кожа слезает кусками» в пресной воде у белухи, конкретные цифры по ледовому плену) оставлены как правдоподобные без отдельного источника. Правки в `species/04-...md` внесены (цифры Балтики, вакиты, белухи, нарвала, Далла, Ганга, байцзи); `00` и `05` менять не пришлось.
