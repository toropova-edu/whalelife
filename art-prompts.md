# Промпты для Gemini: арт к игре «Life of the Whale»

20 промптов закрывают все слоты арта, которые сейчас запрашивает игра (список из `?debug=1`), плюс иконки.
Промпты на английском: изображения Gemini делает точнее по английскому тексту. Подписи для вас на русском.

## Как пользоваться

1. Сначала сделайте **промпт 1** (опорный лист стиля). Выберите лучший результат и **прикладывайте его как референс к каждому следующему промпту**, чтобы стиль не расползался.
2. В начале каждого промпта стоит блок `[STYLE]`. Его можно менять (цвета, техника), но везде одинаково. Он вынесен отдельно, чтобы поменять один раз.
3. Прозрачного фона Gemini не делает. Для портретов и спрайтов в промптах просят **сплошной зелёный фон #00FF00**: его потом легко вырезать. Фоны сцен и карточка идут без вырезания.
4. Генерируйте в максимальном разрешении, 2–4 варианта на промпт. Хорошие результаты сохраняйте под именем из колонки «файл».
5. Спрайтлисты (промпты 14–18) Gemini рисует нестабильно. Если кадры «плывут», приложите портрет вида из промптов 9–13 как референс и перегенерируйте. Лист вырисован сеткой 3×2, в строку для игры я перепакую сам.

## Блок `[STYLE]` (вставлять в начало каждого промпта)

```
Style: risograph-print illustration with three spot inks (deep indigo #1B2A49, sea teal #2F8F9D, warm coral #E8704F) on cream paper #F3EBDD. Visible halftone grain, slight ink mis-registration at the edges, flat colour shapes, no outlines, no gradients except halftone dot fades, matte finish. Naturalistic animal proportions. Absolutely no text, no letters, no numbers, no logos, no watermark, no frame, no border.
```

## Раскладка: что куда

| № | Что | Слот в игре | Файл | Формат |
|---|---|---|---|---|
| 1 | Опорный лист стиля | нет (референс) | `ref/style.png` | 16:9 |
| 2 | Фон заставки | `bg/title` | `assets/bg/title.webp` | 16:9 |
| 3 | Фон рождения | `bg/birth` | `assets/bg/birth.webp` | 16:9 |
| 4 | Фон итога | `bg/summary` | `assets/bg/summary.webp` | 16:9 |
| 5 | Фон: детство | `bg/stage/calf` | `assets/bg/stage_calf.webp` | 16:9 |
| 6 | Фон: юность | `bg/stage/juvenile` | `assets/bg/stage_juvenile.webp` | 16:9 |
| 7 | Фон: взрослая жизнь | `bg/stage/adult` | `assets/bg/stage_adult.webp` | 16:9 |
| 8 | Фон: старость | `bg/stage/elder` | `assets/bg/stage_elder.webp` | 16:9 |
| 9 | Портрет: горбатый кит | `species/humpback/portrait` | `assets/species/humpback_portrait.png` | 1:1 |
| 10 | Портрет: косатка | `species/orca/portrait` | `assets/species/orca_portrait.png` | 1:1 |
| 11 | Портрет: синий кит | `species/blue_whale/portrait` | `assets/species/blue_whale_portrait.png` | 1:1 |
| 12 | Портрет: кашалот | `species/sperm_whale/portrait` | `assets/species/sperm_whale_portrait.png` | 1:1 |
| 13 | Портрет: афалина | `species/bottlenose/portrait` | `assets/species/bottlenose_portrait.png` | 1:1 |
| 14 | Спрайтлист: горбатый кит | `species/humpback/idle` | `assets/sprites/humpback_idle.png` | 16:9, 3×2 кадра |
| 15 | Спрайтлист: косатка | `species/orca/idle` | `assets/sprites/orca_idle.png` | 16:9, 3×2 кадра |
| 16 | Спрайтлист: синий кит | `species/blue_whale/idle` | `assets/sprites/blue_whale_idle.png` | 16:9, 3×2 кадра |
| 17 | Спрайтлист: кашалот | `species/sperm_whale/idle` | `assets/sprites/sperm_whale_idle.png` | 16:9, 3×2 кадра |
| 18 | Спрайтлист: афалина | `species/bottlenose/idle` | `assets/sprites/bottlenose_idle.png` | 16:9, 3×2 кадра |
| 19 | Рамка карточки итога | `summary/card/<все виды>` | `assets/summary/card.webp` | 3:4 |
| 20 | Лист иконок | `ui/*` | `assets/ui/icons.png` | 16:9, сетка 4×2 |

Одну рамку из промпта 19 можно привязать ко всем видам в `assets/manifest.json`.
Не покрыто: арт отдельных событий (`bg/event/...`). Событий с собственной иллюстрацией пока нет, фоном служит арт этапа жизни.

---

## 1. Опорный лист стиля

```
[STYLE]
A style reference sheet on one cream sheet, 16:9. Left: a humpback whale in profile as a flat shape with halftone shading. Centre: a band of stylised sea waves in the three inks. Right: a patch of seabed with kelp and small fish. Along the bottom: a strip of the three ink swatches and the cream paper. Calm, quiet, plenty of empty paper. No text.
```

## 2. Фон заставки — `bg/title`

```
[STYLE]
Wide 16:9 background illustration for a game title screen. Open ocean at dawn seen from just above the water line. A huge calm sky in cream and coral halftone fading to teal at the horizon. In the far distance a single whale tail fluke rising out of the water, tiny against the sky. Gentle long swells in the foreground in indigo and teal. Keep the centre of the image calm and uncluttered, with the interest at the edges, because a text panel will sit in the middle.
```

## 3. Фон рождения — `bg/birth`

```
[STYLE]
Wide 16:9 background illustration. Shallow warm sheltered water seen from underneath, looking up at the surface. Soft shafts of light in cream and coral coming down through teal water, tiny drifting bubbles, a sandy seabed barely visible at the bottom. Quiet, new, safe mood. In the upper corner the very soft out-of-focus dark shape of a large animal's belly, suggesting a mother. Keep the centre calm and uncluttered for a text panel.
```

## 4. Фон итога — `bg/summary`

```
[STYLE]
Wide 16:9 background illustration, gentle and elegiac, not frightening. A deep dark seabed at night in deep indigo with a few teal highlights. In the lower part the large white skeleton of a whale lying peacefully on the sand, a "whale fall", with small crabs, tube worms and glowing creatures gathering around it. Thin faint light descending from far above. No blood, no gore. Keep the centre area calm and uncluttered for a text panel.
```

## 5. Фон: детство — `bg/stage/calf`

```
[STYLE]
Wide 16:9 background illustration. A sheltered shallow nursery lagoon, warm turquoise water in teal and coral halftone, light sandy bottom with ripples of light, a few small silver fish, the soft large shadow of a mother whale passing slowly overhead on one side. Safe, warm, bright mood. Keep the centre calm and uncluttered for a text panel.
```

## 6. Фон: юность — `bg/stage/juvenile`

```
[STYLE]
Wide 16:9 background illustration. Open coastal water at the edge of a kelp forest: tall kelp stalks swaying at the left, a shoal of small fish in the middle distance, rocky seabed dropping away to the right into deeper blue. Light from above in cream. Curious, wider, adventurous mood. Keep the centre calm and uncluttered for a text panel.
```

## 7. Фон: взрослая жизнь — `bg/stage/adult`

```
[STYLE]
Wide 16:9 background illustration. Deep blue open ocean, vast and empty, with a distant underwater mountain (seamount) fading into the haze on the right and a glowing swarm of krill or a dense school of fish lit from above on the left. Strong shafts of light in cream, deep indigo below. Sense of long migration and scale. Keep the centre calm and uncluttered for a text panel.
```

## 8. Фон: старость — `bg/stage/elder`

```
[STYLE]
Wide 16:9 background illustration, but using only two inks, indigo and teal, with very little coral, a muted quiet mood. Cold calm water seen from below: the undersides of drifting ice floes above, long soft shadows, sparse particles in the water, a faint pale light. Still and reflective. Keep the centre calm and uncluttered for a text panel.
```

---

## 9. Портрет: горбатый кит — `species/humpback/portrait`

```
[STYLE]
Square 1:1 character portrait of a humpback whale (Megaptera novaeangliae), whole body, three-quarter side view, swimming slightly upward. Dark charcoal-indigo back, white belly with throat grooves, very long white pectoral fins about one third of the body length, knobby tubercles on the head and lower jaw, a small dorsal fin on a hump, black-and-white tail fluke with a serrated trailing edge. Solid flat chroma green background #00FF00, no ground shadow, no water, so it can be cut out.
```

## 10. Портрет: косатка — `species/orca/portrait`

```
[STYLE]
Square 1:1 character portrait of an adult female orca (Orcinus orca), whole body, three-quarter side view. Glossy black body, white oval eye patch, white chin and belly, grey saddle patch behind a curved dorsal fin (female: moderately tall and curved), rounded paddle-shaped flippers. Powerful, intelligent, calm. Solid flat chroma green background #00FF00, no ground shadow, no water, so it can be cut out.
```

## 11. Портрет: синий кит — `species/blue_whale/portrait`

```
[STYLE]
Square 1:1 character portrait of a blue whale (Balaenoptera musculus), whole body, side view, very long and slender body that nearly fills the width of the square. Mottled blue-grey skin with pale speckles, a broad flat U-shaped head, long throat pleats, a tiny dorsal fin set far back near the tail, broad tail flukes. Gentle, enormous, solitary. Solid flat chroma green background #00FF00, no ground shadow, no water, so it can be cut out.
```

## 12. Портрет: кашалот — `species/sperm_whale/portrait`

```
[STYLE]
Square 1:1 character portrait of a sperm whale (Physeter macrocephalus), whole body, side view. A huge blocky rectangular head about one third of the body, an underslung narrow lower jaw, a single blowhole at the front left of the snout, wrinkled "raisin" skin in dark grey-indigo, a low hump and a row of ridges along the back instead of a dorsal fin, triangular tail flukes. Old, deep-diving, mysterious. Solid flat chroma green background #00FF00, no ground shadow, no water, so it can be cut out.
```

## 13. Портрет: афалина — `species/bottlenose/portrait`

```
[STYLE]
Square 1:1 character portrait of a common bottlenose dolphin (Tursiops truncatus), whole body, three-quarter side view, swimming with a slight arch. Smooth grey back, lighter belly, short rounded beak, a curved dorsal fin, pointed flippers, wide horizontal tail flukes. Bright, clever, friendly eye. Solid flat chroma green background #00FF00, no ground shadow, no water, so it can be cut out.
```

---

## Спрайтлисты 14–18 (общая основа)

Одинаковое требование ко всем пяти: один и тот же зверь, один масштаб, одно положение в каждой клетке, вид сбоку, нос вправо, зелёный фон, без линий сетки. Приложите портрет вида из промптов 9–13 как референс.

## 14. Спрайтлист: горбатый кит — `species/humpback/idle`

```
[STYLE]
Sprite sheet, 16:9, a 3 columns by 2 rows grid of 6 equal cells, the same humpback whale in every cell (use the attached reference for the look), side view facing right, same scale and same centred position in every cell. The 6 frames are one looping slow swim cycle: the tail fluke beats down and up in a gentle S-curve wave through the body while the long white pectoral fins sway slightly. Solid flat chroma green background #00FF00, no grid lines, no cell borders, no shadows.
```

## 15. Спрайтлист: косатка — `species/orca/idle`

```
[STYLE]
Sprite sheet, 16:9, a 3 columns by 2 rows grid of 6 equal cells, the same adult female orca in every cell (use the attached reference for the look), side view facing right, same scale and same centred position in every cell. The 6 frames are one looping swim cycle: quick, strong tail beats with the whole body flexing, flippers held steady. Solid flat chroma green background #00FF00, no grid lines, no cell borders, no shadows.
```

## 16. Спрайтлист: синий кит — `species/blue_whale/idle`

```
[STYLE]
Sprite sheet, 16:9, a 3 columns by 2 rows grid of 6 equal cells, the same blue whale in every cell (use the attached reference for the look), side view facing right, same scale and same centred position in every cell, the long body slightly cropped by the cell edge is acceptable only at the tail. The 6 frames are one looping very slow swim cycle: a long slow wave travelling along the body, the broad tail rising and falling gently. Solid flat chroma green background #00FF00, no grid lines, no cell borders, no shadows.
```

## 17. Спрайтлист: кашалот — `species/sperm_whale/idle`

```
[STYLE]
Sprite sheet, 16:9, a 3 columns by 2 rows grid of 6 equal cells, the same sperm whale in every cell (use the attached reference for the look), side view facing right, same scale and same centred position in every cell. The 6 frames are one looping slow cruising cycle: the body tilts a few degrees head-down and back, the tail flukes sweep slowly, the huge head stays steady. Solid flat chroma green background #00FF00, no grid lines, no cell borders, no shadows.
```

## 18. Спрайтлист: афалина — `species/bottlenose/idle`

```
[STYLE]
Sprite sheet, 16:9, a 3 columns by 2 rows grid of 6 equal cells, the same bottlenose dolphin in every cell (use the attached reference for the look), side view facing right, same scale and same centred position in every cell. The 6 frames are one looping lively swim cycle: fast tail beats with the body arching up and down, a little playful energy. Solid flat chroma green background #00FF00, no grid lines, no cell borders, no shadows.
```

---

## 19. Рамка карточки итога — `summary/card/*`

```
[STYLE]
Portrait 3:4 commemorative card design, like a printed card on cream paper. A simple decorative border made of repeating wave and halftone dot patterns in indigo and teal, with coral accents in the corners. A large empty round window in the upper two thirds, left completely blank cream so an animal picture can be placed there later. A wide empty band across the bottom third, also completely blank, for text to be added later. No animals, no text, no letters, no numbers.
```

## 20. Лист иконок — `ui/*`

```
[STYLE]
An icon sheet, 16:9, a clean 4 columns by 2 rows grid of 8 small simple icons, each centred in its own equal cell on a plain cream background, same stroke weight and same visual size, no cell borders. Icons: 1) an hourglass or growth ring for age, 2) a small whale calf for offspring, 3) a male symbol, 4) a female symbol, 5) an open eye for "view the art", 6) a right arrow for "next", 7) a wave, 8) a whale tail fluke. Flat shapes, in the three inks, no text, no letters, no numbers.
```

---

## Что делать с результатом

- Пришлите файлы. Я вырежу зелёный фон, соберу спрайтлисты в строку, сожму фоны и пропишу всё в `assets/manifest.json`.
- Если стиль из промпта 1 не понравится, меняется только блок `[STYLE]`: остальные промпты остаются.
