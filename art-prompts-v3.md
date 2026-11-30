# Промпты для Gemini, версия 3 (короткая): фоны и значки

Всего **19 генераций** вместо 83: фоны регионов объединены в общие сцены местности, значки собраны в листы. Подходит для бесплатного Gemini.

## Как пользоваться
1. Сначала сделайте 4 фона эпох (1–4), потом 11 фонов местности (5–15), потом 4 листа значков (16–19).
2. К каждому фону приложите существующий `app/assets/bg/stage_adult.jpg` как референс стиля. К листам значков приложите первый готовый лист.
3. На фонах нет китов: зверь рисуется отдельно. Центр кадра спокойный, потому что там лежит панель с текстом.
4. Листы значков режу и вырезаю с зелёного фона я. Просто сохраните лист целиком. Если медали слиплись или Gemini добавил надписи, перегенерируйте.
5. Сохраняйте файлы под именами из заголовков. Фоны, которые вы пришлёте, я подключаю сам.

Фон местности подходит сразу нескольким регионам (список в скобках). Если хотите потом нарисовать отдельный фон для конкретного региона, это можно добавить без правок кода: `bg/region/<id>`.

---

## Фоны (15)

### 1. Эпоха парусных китобоев → `bg_era_sail.jpg`

```
Risograph / screen-print illustration, 16:9 wide landscape. Palette: deep indigo #1B2A49, sea teal #2F8F9D, warm coral #E8704F accents, cream paper tones. Soft light shafts, fine halftone dots, paper grain, matte, flat painterly shapes, no outlines, no 3D, no photo realism. No text, letters, numbers, logos, frame. No whales, dolphins or porpoises (the animal is added separately). Keep the middle of the picture calm and dark (a text panel sits there); put details at the edges and in the upper third.

SCENE: Seen from underwater looking up: dark wooden hull of a sailing whaler and two small rowing whaleboats far at the sides, ropes hanging into the water, warm coral lantern glow, murky dusk.
```

### 2. Эпоха паровых китобоев → `bg_era_steam.jpg`

```
Risograph / screen-print illustration, 16:9 wide landscape. Palette: deep indigo #1B2A49, sea teal #2F8F9D, warm coral #E8704F accents, cream paper tones. Soft light shafts, fine halftone dots, paper grain, matte, flat painterly shapes, no outlines, no 3D, no photo realism. No text, letters, numbers, logos, frame. No whales, dolphins or porpoises (the animal is added separately). Keep the middle of the picture calm and dark (a text panel sits there); put details at the edges and in the upper third.

SCENE: Underwater view up at the iron hull of a small steam whale-catcher with a tall smokestack, dark smoke line, harpoon gun on the bow, propeller bubbles, smoky teal-grey water.
```

### 3. Эпоха плавучих фабрик → `bg_era_factory.jpg`

```
Risograph / screen-print illustration, 16:9 wide landscape. Palette: deep indigo #1B2A49, sea teal #2F8F9D, warm coral #E8704F accents, cream paper tones. Soft light shafts, fine halftone dots, paper grain, matte, flat painterly shapes, no outlines, no 3D, no photo realism. No text, letters, numbers, logos, frame. No whales, dolphins or porpoises (the animal is added separately). Keep the middle of the picture calm and dark (a text panel sits there); put details at the edges and in the upper third.

SCENE: Underwater view up at the huge slipway stern of a whale factory ship and several catcher boats, dark oil patches on the surface in coral and indigo, net floats, heavy oppressive mood.
```

### 4. Наши дни → `bg_era_modern.jpg`

```
Risograph / screen-print illustration, 16:9 wide landscape. Palette: deep indigo #1B2A49, sea teal #2F8F9D, warm coral #E8704F accents, cream paper tones. Soft light shafts, fine halftone dots, paper grain, matte, flat painterly shapes, no outlines, no 3D, no photo realism. No text, letters, numbers, logos, frame. No whales, dolphins or porpoises (the animal is added separately). Keep the middle of the picture calm and dark (a text panel sits there); put details at the edges and in the upper third.

SCENE: Underwater view up at the keel of a huge container ship, wind-turbine towers on the horizon, net floats and drifting plastic in the light shafts, thin broken ice in a corner.
```

### 5. Полярный лёд (Берингово, Охотское, Арктика, Шпицберген, Восточная Гренландия, Баффинов залив) → `bg_biome_polar_ice.jpg`

```
Risograph / screen-print illustration, 16:9 wide landscape. Palette: deep indigo #1B2A49, sea teal #2F8F9D, warm coral #E8704F accents, cream paper tones. Soft light shafts, fine halftone dots, paper grain, matte, flat painterly shapes, no outlines, no 3D, no photo realism. No text, letters, numbers, logos, frame. No whales, dolphins or porpoises (the animal is added separately). Keep the middle of the picture calm and dark (a text panel sits there); put details at the edges and in the upper third.

SCENE: Arctic sea seen from below: floating ice floes, a small iceberg at one edge, clouds of tiny copepods in pale light, bare dark mountains far above the waterline, cold blue-grey.
```

### 6. Фьорды (Норвегия, Западная Гренландия, Фареры, Чили) → `bg_biome_fjord.jpg`

```
Risograph / screen-print illustration, 16:9 wide landscape. Palette: deep indigo #1B2A49, sea teal #2F8F9D, warm coral #E8704F accents, cream paper tones. Soft light shafts, fine halftone dots, paper grain, matte, flat painterly shapes, no outlines, no 3D, no photo realism. No text, letters, numbers, logos, frame. No whales, dolphins or porpoises (the animal is added separately). Keep the middle of the picture calm and dark (a text panel sits there); put details at the edges and in the upper third.

SCENE: A narrow fjord: steep mountain walls on both sides, misty green slopes with a few small wooden houses, calm water with a glowing herring shoal, faint aurora in the sky.
```

### 7. Антарктика и субантарктика (Антарктика, Южный океан, Кергелен) → `bg_biome_antarctic.jpg`

```
Risograph / screen-print illustration, 16:9 wide landscape. Palette: deep indigo #1B2A49, sea teal #2F8F9D, warm coral #E8704F accents, cream paper tones. Soft light shafts, fine halftone dots, paper grain, matte, flat painterly shapes, no outlines, no 3D, no photo realism. No text, letters, numbers, logos, frame. No whales, dolphins or porpoises (the animal is added separately). Keep the middle of the picture calm and dark (a text panel sits there); put details at the edges and in the upper third.

SCENE: Antarctic water: underside of pack ice, a tall tabular iceberg at the right, small penguin silhouettes diving, a swarm of krill glowing in a white-blue light shaft, bone-cold palette.
```

### 8. Холодная Атлантика и северные моря (Северная Атлантика, Шотландия, Ирландия, Мэн, Западная Атлантика, Северное, Балтика, Белое море) → `bg_biome_cold_atlantic.jpg`

```
Risograph / screen-print illustration, 16:9 wide landscape. Palette: deep indigo #1B2A49, sea teal #2F8F9D, warm coral #E8704F accents, cream paper tones. Soft light shafts, fine halftone dots, paper grain, matte, flat painterly shapes, no outlines, no 3D, no photo realism. No text, letters, numbers, logos, frame. No whales, dolphins or porpoises (the animal is added separately). Keep the middle of the picture calm and dark (a text panel sits there); put details at the edges and in the upper third.

SCENE: Cold grey-green sea: a dense silver herring ball, rocky cliffs with a small lighthouse at the top edge, buoy lines and a fishing net floats hanging in the water, a ship far away, overcast light.
```

### 9. Лососёвые берега (Северо-запад Тихого, Бристольский залив, залив Кука, Северная Пацифика, Сахалин) → `bg_biome_salmon_coast.jpg`

```
Risograph / screen-print illustration, 16:9 wide landscape. Palette: deep indigo #1B2A49, sea teal #2F8F9D, warm coral #E8704F accents, cream paper tones. Soft light shafts, fine halftone dots, paper grain, matte, flat painterly shapes, no outlines, no 3D, no photo realism. No text, letters, numbers, logos, frame. No whales, dolphins or porpoises (the animal is added separately). Keep the middle of the picture calm and dark (a text panel sits there); put details at the edges and in the upper third.

SCENE: Cold green-teal coastal water: salmon silhouettes running through kelp, forested hills and a snow mountain above the waterline, a far offshore platform and tiny town lights at one edge, soft overcast.
```

### 10. Водорослевые берега (Калифорния, Патагония, Новая Зеландия, Япония) → `bg_biome_kelp_coast.jpg`

```
Risograph / screen-print illustration, 16:9 wide landscape. Palette: deep indigo #1B2A49, sea teal #2F8F9D, warm coral #E8704F accents, cream paper tones. Soft light shafts, fine halftone dots, paper grain, matte, flat painterly shapes, no outlines, no 3D, no photo realism. No text, letters, numbers, logos, frame. No whales, dolphins or porpoises (the animal is added separately). Keep the middle of the picture calm and dark (a text panel sits there); put details at the edges and in the upper third.

SCENE: Golden light through a kelp forest over a rocky coast, upwelling krill, a distant ship lane at the top, windswept surf and a seabird silhouette at the edge.
```

### 11. Тёплые заливы (Флорида, Бразилия, Калифорнийский залив, Нижняя Калифорния, Мексиканский залив) → `bg_biome_warm_bay.jpg`

```
Risograph / screen-print illustration, 16:9 wide landscape. Palette: deep indigo #1B2A49, sea teal #2F8F9D, warm coral #E8704F accents, cream paper tones. Soft light shafts, fine halftone dots, paper grain, matte, flat painterly shapes, no outlines, no 3D, no photo realism. No text, letters, numbers, logos, frame. No whales, dolphins or porpoises (the animal is added separately). Keep the middle of the picture calm and dark (a text panel sits there); put details at the edges and in the upper third.

SCENE: Warm shallow bay at dusk: mangrove roots and seagrass in green-gold water, small fishing skiffs with cast nets at the top edge, a faint oil-platform leg far away, coral sunset glow.
```

### 12. Тёплая глубина и острова (Карибы, Индийский океан, Канары, Тихий океан, Азоры) → `bg_biome_tropical_deep.jpg`

```
Risograph / screen-print illustration, 16:9 wide landscape. Palette: deep indigo #1B2A49, sea teal #2F8F9D, warm coral #E8704F accents, cream paper tones. Soft light shafts, fine halftone dots, paper grain, matte, flat painterly shapes, no outlines, no 3D, no photo realism. No text, letters, numbers, logos, frame. No whales, dolphins or porpoises (the animal is added separately). Keep the middle of the picture calm and dark (a text panel sits there); put details at the edges and in the upper third.

SCENE: Clear turquoise water dropping into a steep dark-blue canyon wall, a volcanic island cone and outrigger boats at the edge, light shafts fading into black depth, sense of great depth.
```

### 13. Средиземное море (Средиземное, Гибралтар и Иберия) → `bg_biome_mediterranean.jpg`

```
Risograph / screen-print illustration, 16:9 wide landscape. Palette: deep indigo #1B2A49, sea teal #2F8F9D, warm coral #E8704F accents, cream paper tones. Soft light shafts, fine halftone dots, paper grain, matte, flat painterly shapes, no outlines, no 3D, no photo realism. No text, letters, numbers, logos, frame. No whales, dolphins or porpoises (the animal is added separately). Keep the middle of the picture calm and dark (a text panel sits there); put details at the edges and in the upper third.

SCENE: Clear deep blue sea with a seagrass meadow at the bottom, rocky coast with an old harbour and a ferry silhouette at the top, bluefin tuna shapes below, warm bright light.
```

### 14. Затопленные реки (Амазонка, Ориноко) → `bg_biome_flooded_river.jpg`

```
Risograph / screen-print illustration, 16:9 wide landscape. Palette: deep indigo #1B2A49, sea teal #2F8F9D, warm coral #E8704F accents, cream paper tones. Soft light shafts, fine halftone dots, paper grain, matte, flat painterly shapes, no outlines, no 3D, no photo realism. No text, letters, numbers, logos, frame. No whales, dolphins or porpoises (the animal is added separately). Keep the middle of the picture calm and dark (a text panel sits there); put details at the edges and in the upper third.

SCENE: Tea-brown river water: drowned forest trunks and branches, shafts of light from the surface, forest canopy and palms above, sandy bank at one edge, small fish shapes.
```

### 15. Мутные реки и устья (Янцзы, Святой Лаврентий) → `bg_biome_muddy_river.jpg`

```
Risograph / screen-print illustration, 16:9 wide landscape. Palette: deep indigo #1B2A49, sea teal #2F8F9D, warm coral #E8704F accents, cream paper tones. Soft light shafts, fine halftone dots, paper grain, matte, flat painterly shapes, no outlines, no 3D, no photo realism. No text, letters, numbers, logos, frame. No whales, dolphins or porpoises (the animal is added separately). Keep the middle of the picture calm and dark (a text panel sits there); put details at the edges and in the upper third.

SCENE: Muddy yellow-brown wide river: old wooden junks with sails and cargo barges on the surface, a distant industrial riverbank and a cargo-ship hull, hazy heavy air, silt in the light shafts.
```

---

## Листы значков (4)

Каждый лист даёт 8–9 значков. Положение значка в листе важно: порядок слева направо, сверху вниз, как в списке.

### 16. Лист значков A (9 шт., сетка 3 × 3) → `badges_A.png`

Порядок: 1 first_life, 2 five_lives, 3 twenty_lives, 4 natural_end, 5 century, 6 family, 7 dynasty, 8 three_eras, 9 four_eras.

```
Flat risograph / screen-print emblems, three inks only: deep indigo #1B2A49, sea teal #2F8F9D, warm coral #E8704F on cream #F3EBDD; halftone shading, paper grain, matte, no thin outlines, no gradients, no 3D. NO text, letters or numbers. Each emblem is a ROUND MEDAL with a thick indigo rim and a simple bold motif readable at 56 px. All medals sit on a perfectly flat solid chroma-green #00FF00 background with wide even gaps between them (no shadows, no green inside the medals).

LAYOUT: a single image, wide 3 columns × 3 rows grid with exactly 9 round medals, evenly spaced, in this order left to right, top to bottom:
1. a small spout of mist from a calm sea with one bubble
2. five bubbles of growing size in an arc
3. a wreath of many small whale tails around the rim
4. calm moon over quiet sea, a whale tail slipping under
5. tree-like growth rings with a small whale tail in the centre
6. a mother whale with four small calves
7. a branching family tree ending in many small whale tails
8. three ship silhouettes (sail, steam, factory) with a whale eye above
9. four ship silhouettes (sail, steam, factory, container) under one wave line
```

### 17. Лист значков B (8 шт., сетка 4 × 2) → `badges_B.png`

Порядок: 1 survived_whalers, 2 hope, 3 catalogued, 4 rescued, 5 loyal_friend, 6 lost_friend, 7 matriarch, 8 explorer.

```
Flat risograph / screen-print emblems, three inks only: deep indigo #1B2A49, sea teal #2F8F9D, warm coral #E8704F on cream #F3EBDD; halftone shading, paper grain, matte, no thin outlines, no gradients, no 3D. NO text, letters or numbers. Each emblem is a ROUND MEDAL with a thick indigo rim and a simple bold motif readable at 56 px. All medals sit on a perfectly flat solid chroma-green #00FF00 background with wide even gaps between them (no shadows, no green inside the medals).

LAYOUT: a single image, wide 4 columns × 2 rows grid with exactly 8 round medals, evenly spaced, in this order left to right, top to bottom:
1. a whale tail above waves, a broken harpoon floating beside it
2. a tiny calf silhouette inside a rising sun
3. a whale tail inside a camera viewfinder frame
4. a lifebuoy ring around a whale fin
5. two whales side by side, the larger nudging the smaller upward
6. a lone whale with a faint fading outline of a second one
7. a large whale leading a line of smaller ones, small compass above
8. a compass rose with a whale tail in the middle and a dotted path
```

### 18. Лист значков C (8 шт., сетка 4 × 2) → `badges_C.png`

Порядок: 1 answered, 2 unscarred, 3 wise, 4 strong, 5 not_alone, 6 collector5, 7 collector12, 8 collector_all.

```
Flat risograph / screen-print emblems, three inks only: deep indigo #1B2A49, sea teal #2F8F9D, warm coral #E8704F on cream #F3EBDD; halftone shading, paper grain, matte, no thin outlines, no gradients, no 3D. NO text, letters or numbers. Each emblem is a ROUND MEDAL with a thick indigo rim and a simple bold motif readable at 56 px. All medals sit on a perfectly flat solid chroma-green #00FF00 background with wide even gaps between them (no shadows, no green inside the medals).

LAYOUT: a single image, wide 4 columns × 2 rows grid with exactly 8 round medals, evenly spaced, in this order left to right, top to bottom:
1. two sets of sound waves from two small whales meeting
2. a smooth clean whale back with sparkles
3. an old whale eye with fine wrinkles and one star
4. a powerful tail fluke with a big splash
5. many small whales in a circle around one central whale
6. five different cetacean tails in a fan
7. a grid of twelve small different cetacean silhouettes
8. a globe of ocean with many cetacean silhouettes around it
```

### 19. Лист значков D (8 шт., сетка 4 × 2) → `badges_D.png`

Порядок: 1 many_ends, 2 end_whaling, 3 end_ship, 4 end_orcas, 5 end_ice, 6 end_starvation, 7 end_captivity, 8 end_net.

```
Flat risograph / screen-print emblems, three inks only: deep indigo #1B2A49, sea teal #2F8F9D, warm coral #E8704F on cream #F3EBDD; halftone shading, paper grain, matte, no thin outlines, no gradients, no 3D. NO text, letters or numbers. Each emblem is a ROUND MEDAL with a thick indigo rim and a simple bold motif readable at 56 px. All medals sit on a perfectly flat solid chroma-green #00FF00 background with wide even gaps between them (no shadows, no green inside the medals).

LAYOUT: a single image, wide 4 columns × 2 rows grid with exactly 8 round medals, evenly spaced, in this order left to right, top to bottom:
1. eight arrows branching from one centre, each ending in a different mark
2. a broken harpoon head and a coil of rope on a dark wave (not graphic)
3. a ship bow cutting a wave over the faint shadow of a whale
4. a tall triangular orca dorsal fin with ripple rings
5. ice sheet from below with one small round hole of light
6. a single fish skeleton on a bare empty seabed (not gory)
7. a small round tiled pool from above with a lone whale tail
8. a net mesh with floats and a fin tip peeking through
```
