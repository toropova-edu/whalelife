# Промпты для Gemini, версия 5: портреты 12 новых видов (улучшенные)

Заменяет `art-prompts-v4.md`. Что стало лучше: сверка с уже готовыми портретами игры (сине-бирюзовая гамма, растровая точка, три четверти, видны оба ласта), чек-лист анатомии по каждому виду, карта красок, список типичных ошибок ИИ и готовые фразы для доработки.

## Как пользоваться

1. Откройте новый чат в Gemini. Приложите **два референса**: готовый портрет игры (подойдёт `app/assets/species/pilot_whale_portrait.png` или `orca_portrait.png`) и, если хотите точнее анатомию, любое фото вида из интернета. Первой строкой напишите: «Match the attached style reference exactly: same inks, halftone, grain, line weight and level of detail. Use the second image only for anatomy».
2. Вставьте блок **MASTER STYLE** целиком, а за ним промпт нужного вида. Блоки разделены так, чтобы их можно было скопировать подряд.
3. Просите **4 варианта**. Выбирайте тот, где: нос вправо, нет лишних плавников, пропорции как в чек-листе, нет надписей.
4. Если вариант почти хорош, не перегенерируйте с нуля: используйте фразы из раздела «Доработка» ниже.
5. Сохраняйте файл как `<id>_portrait.png` и присылайте. Фон вырежу и подключу сам.

## MASTER STYLE (вставлять перед каждым промптом вида)

```
ART DIRECTION (apply strictly). Flat risograph / screen-print illustration of ONE marine mammal, drawn like a natural-history plate printed in three spot inks on cream paper:
- Inks: deep indigo #1B2A49 (darkest areas, body), sea teal #2F8F9D (mid tones, flippers, light side of the body), warm coral #E8704F (small accents only: eye ring, mouth line, scars, a few ink dots). Paper cream #F3EBDD for the white/pale areas of the animal.
- Shading is done ONLY with halftone dot patterns and flat ink shapes. Light comes from the upper left; the underside and the far flipper are darker. No smooth gradients, no glossy highlights, no airbrush, no 3D render, no photographic realism, no painterly brush strokes.
- A fine dark indigo contour line is allowed only along the body and fin edges, thin and slightly irregular like a misregistered print. Slight ink offset at the edges, visible paper grain, matte finish.
- Naturalistic proportions: it should look like a real animal drawn by a careful illustrator, not a cartoon.
COMPOSITION: wide landscape canvas 16:9. One animal only, centred, filling about 85% of the width, full body visible with a small margin on every side, nothing cropped. Three-quarter side view facing RIGHT (nose to the right), the near side of the body toward the viewer, body gently curved, both pectoral flippers visible where natural, tail/flukes fully in frame.
BACKGROUND: perfectly flat solid chroma green #00FF00, no gradient, no shadow, no water, no bubbles, no waves, no ground. Do not use any green on the animal.
FORBIDDEN: any text, letters, numbers, logo, watermark, signature, frame, border, caption, second animal, human, boat, extra fins or limbs, motion-blur, speed lines.
```

---

## 1. Южный гладкий кит (`southern_right`)

```
SUBJECT: a southern right whale (Eubalaena australis), adult, about 14 m, in a calm resting pose just below the surface.
ANATOMY CHECKLIST (all must be correct):
- NO dorsal fin and NO dorsal ridge: the back is perfectly smooth and rounded.
- Very massive, rotund body; head about one quarter of the body length.
- Mouth line strongly ARCHED: it curves up high above the eye and then drops, like a long smile turned upward at the back; the lower lip is large and curved.
- Rough pale patches (callosities) on the head: on the top of the head (the "bonnet" at the front), above the mouth, around the eye and along the lower jaw. Draw them cream-white with a few small coral dots (whale lice) and a halftone texture.
- Broad, rounded, paddle-shaped pectoral flippers (square-ish tips, not pointed).
- Tail flukes (if visible) wide, black, with a smooth trailing edge and a deep central notch, no serrations.
- A few small pale scars on the back (marks from gull pecks), drawn as small cream flecks.
COLOR MAP: body deep indigo; lighter teal halftone on the upper flank and flipper tops; cream callosities; coral only on the eye ring, a thin line on the mouth and the lice dots.
COMMON MISTAKES TO AVOID: do not draw a dorsal fin (this is the most common error), do not give it throat grooves like a humpback, do not make it grey-blue like a blue whale.
```

## 2. Малый полосатик (`minke`)

```
SUBJECT: a minke whale (Balaenoptera acutorostrata), adult, about 8 m, cruising at a slight upward angle.
ANATOMY CHECKLIST:
- Small, slim, streamlined rorqual (far slimmer than a humpback), body length about 8 head-lengths.
- Narrow, sharply pointed, triangular snout with ONE straight ridge along the top from the tip to the blowhole.
- Tall, curved (falcate) dorsal fin set about two thirds of the way back, clearly visible.
- Dark indigo-grey back, clean cream belly with fine parallel throat grooves that reach to about the navel.
- Pointed, slim pectoral flippers, each with a distinct pale band across it.
- Simple smooth tail stock.
COLOR MAP: back indigo with teal halftone on the flank; belly cream with indigo halftone grooves; flipper bands cream; coral only as a thin mouth line and eye ring.
COMMON MISTAKES TO AVOID: do not make the head broad or blunt; do not add knobs or tubercles (that is a humpback); do not draw the dorsal fin tiny or at the middle of the back.
```

## 3. Сейвал (`sei_whale`)

```
SUBJECT: a sei whale (Balaenoptera borealis), adult, about 14 m, fast and low in the water, body stretched out.
ANATOMY CHECKLIST:
- Sleek, spindle-shaped rorqual, slimmer than a fin whale.
- Evenly steel-blue-grey indigo back and flanks; belly paler with SHORT throat grooves that end well before the navel.
- Snout narrow, pointed, slightly arched in profile, with ONE sharp ridge on top (not three).
- Tall sickle-shaped (falcate) dorsal fin set well back, about three quarters along the body.
- Small pointed pectoral flippers.
- A few oval pale scars scattered on the flanks (cookiecutter shark bites), drawn as small cream ovals with a halftone rim.
COLOR MAP: back indigo; flank teal halftone; belly cream-teal; scars cream; coral only on a thin eye ring and a tiny mouth line.
COMMON MISTAKES TO AVOID: do not make it look like a minke (too small) or a blue whale (too huge and mottled); do not draw a double ridge on the head.
```

## 4. Морская свинья Далла (`dalls_porpoise`)

```
SUBJECT: a Dall's porpoise (Phocoenoides dalli), adult, about 2 m, swimming fast at the surface.
ANATOMY CHECKLIST:
- Very stocky, barrel-shaped, torpedo body; very thick tail stock with a keel along the underside.
- SMALL head with NO beak at all (rounded), tiny dark eye, a small short mouth line.
- Glossy black/deep indigo body with a large, clean, sharply defined WHITE patch covering the flank and belly from behind the flipper almost to the tail stock.
- Large triangular dorsal fin (porpoise-style, not hooked) with a pale grey-white tip.
- Small dark pectoral flippers, curved slightly.
- A fan of spray (the "rooster tail") rising behind the dorsal fin, drawn as flat teal shapes with halftone, no transparency.
COLOR MAP: black areas in indigo, white patch in cream with a thin teal halftone edge, rooster tail teal; coral only on the eye ring.
COMMON MISTAKES TO AVOID: do not give it a dolphin beak; do not make it a killer whale (the white patch is a flank patch, not an eye patch); do not draw a curved hooked dorsal fin.
```

## 5. Гангский дельфин (`ganges_dolphin`)

```
SUBJECT: a Ganges river dolphin (Platanista gangetica), adult, about 2.3 m, swimming tilted on its side near a riverbed, one flipper pointing downward.
ANATOMY CHECKLIST:
- Slender, grey-brown body, softly tapering to a narrow tail stock.
- EXTREMELY long, thin, slightly upturned snout (beak), about one fifth of the body length, with many long, visible teeth sticking out along both jaws even with the mouth closed.
- Very tiny eye, almost invisible, set high near the mouth corner.
- Steep bulging forehead; a single crescent-shaped blowhole on top of the head.
- NO real dorsal fin: only a low, triangular hump or ridge on the back, set far back.
- Large, broad, paddle-like pectoral flippers with a slightly wavy edge and wide tail flukes.
COLOR MAP: body in teal-indigo halftone with warm grey leaning to coral tint on the belly side; teeth cream; coral as a faint blush along the beak and belly.
COMMON MISTAKES TO AVOID: do not draw a tall dolphin dorsal fin; do not draw a large eye; do not make the beak short like a bottlenose dolphin.
```

## 6. Иравадийский дельфин (`irrawaddy`)

```
SUBJECT: an Irrawaddy dolphin (Orcaella brevirostris), adult, about 2.3 m, surfacing calmly, a thin stream of water coming from the mouth.
ANATOMY CHECKLIST:
- Plump slate-grey body, paler belly.
- Rounded, blunt, bulging head with a high domed forehead and NO beak at all (like a miniature beluga without the white colour).
- A visible crease or "neck" behind the head, so the head looks slightly separate from the body.
- Gentle mouth line curving slightly upward at the corners, looking like a small smile; small dark eye.
- Small, low, rounded dorsal fin (a little hooked) set far back on the body.
- Broad, rounded, paddle-shaped flippers.
- A thin, curved stream of water spurting from the front of the mouth, drawn in flat teal with a halftone edge.
COLOR MAP: back indigo-grey with teal halftone, belly pale teal-cream; coral on the eye ring and the inside corner of the mouth only.
COMMON MISTAKES TO AVOID: do not draw a beak or a bottlenose-dolphin face; do not make the dorsal fin tall and pointed; do not make it white like a beluga.
```

## 7. Дельфин Гектора (`hectors`)

```
SUBJECT: a Hector's dolphin (Cephalorhynchus hectori), adult, about 1.4 m, swimming near the surface.
ANATOMY CHECKLIST:
- Tiny, short, plump body, clearly the smallest dolphin; very short stubby beak almost blending into the forehead.
- Pale grey back and flank, white belly with a few grey markings.
- A black face mask that surrounds the eye and mouth, black flippers and black tail flukes.
- The dorsal fin is distinctive: low, broad, ROUNDED and slightly backward-tilted, shaped like a Mickey Mouse ear.
- Rounded flippers, the same black as the mask.
- A thin dark band across the forehead above the beak.
COLOR MAP: grey back as teal halftone, belly cream, black parts in indigo; coral only as a tiny dot at the eye.
COMMON MISTAKES TO AVOID: do not draw a pointed hooked dorsal fin; do not make it large or long; do not give it a long bottlenose beak.
```

## 8. Северный бутылконос (`northern_bottlenose`)

```
SUBJECT: a northern bottlenose whale (Hyperoodon ampullatus), adult, about 8 m, curious pose with the head slightly lifted.
ANATOMY CHECKLIST:
- Robust spindle body, brown-grey, paler on the belly.
- A HUGE, steep, bulbous forehead (melon) that rises sharply above a short, distinct, dolphin-like beak; the melon is paler, nearly cream-white.
- Small curved (falcate) dorsal fin set about two thirds of the way back.
- Small, rounded pectoral flippers pressed close to the body.
- A mouth line that curves gently back, small dark eye behind it; a pair of small teeth at the tip of the lower jaw only (barely visible).
- A few pale scars on the flanks, drawn as thin cream strokes.
COLOR MAP: body indigo-teal halftone with warm brown lean in coral tint on the back; melon cream; coral only on the eye ring.
COMMON MISTAKES TO AVOID: do not make it a sperm whale (no square head, no tiny lower jaw); do not draw a long thin beak like Baird's beaked whale; keep the beak short.
```

## 9. Дельфин-вертун (`spinner`)

```
SUBJECT: a spinner dolphin (Stenella longirostris), adult, about 2 m, caught mid-leap with the body twisting around its long axis.
ANATOMY CHECKLIST:
- Slender, elegant body; VERY long, thin, straight beak.
- Three-toned colouring: a dark indigo "cape" on the back, a middle grey (teal halftone) band along the flank, and a clean white belly; the three zones must be clearly separate.
- A dark stripe running from the eye to the flipper and a dark ring around the eye.
- Tall, triangular, slightly forward-leaning dorsal fin set at the middle of the back.
- Narrow, slightly curved, pointed flippers.
- Water: a few flat teal droplets falling away from the body (no splash sculpture).
COLOR MAP: cape indigo, flank teal halftone, belly cream; coral only on the eye ring and the beak tip.
COMMON MISTAKES TO AVOID: do not draw a bottlenose dolphin (short beak); do not draw flat side view without twist: show a slight spiral of the body; do not draw more than one animal.
```

## 10. Ложная косатка (`false_killer`)

```
SUBJECT: a false killer whale (Pseudorca crassidens), adult, about 5 m, breaking the surface with a golden mahi-mahi fish held in its teeth.
ANATOMY CHECKLIST:
- Long, slender, entirely dark body (deep indigo), no white patches except a faint pale grey patch on the chest.
- Rounded, slightly overhanging head with a bulging melon and NO beak; mouth line short and straight, with a row of strong conical teeth visible where it holds the fish.
- Tall, narrow, slightly curved dorsal fin at the middle of the back.
- Long, narrow pectoral flippers with a distinct HUMP (an "elbow") on the front edge, unique to this species.
- Sleek tail stock, small flukes if visible.
- The fish: a mahi-mahi, drawn in coral and cream, as the only warm colour accent; it must read clearly as a fish with a blunt high forehead and a long dorsal fin.
COLOR MAP: body indigo with teal halftone on the upper flank; chest patch pale teal-cream; fish coral and cream.
COMMON MISTAKES TO AVOID: do not draw an orca (no white eye patch, no big white belly, dorsal fin not enormous); do not draw a pilot whale (head not bulbous like a pilot whale's); do not add a second animal.
```

## 11. Тёмный дельфин (`dusky`)

```
SUBJECT: a dusky dolphin (Lagenorhynchus obscurus), adult, about 1.9 m, at the top of a high acrobatic leap, body arched, tail pointing down.
ANATOMY CHECKLIST:
- Compact, athletic body, short dark beak, small dark eye.
- Dark indigo back, a pale grey diagonal blaze (flank patch) that sweeps up toward the base of the dorsal fin, and a clean white belly.
- A dark stripe running from the eye along the side of the beak toward the flipper.
- TWO-TONED dorsal fin: dark at the front edge, pale grey at the rear.
- Small dark curved flippers.
- A few flat teal water drops falling away from the body (no big splash).
COLOR MAP: back indigo, blaze teal halftone, belly cream; dorsal fin half indigo half pale teal; coral only on the eye ring.
COMMON MISTAKES TO AVOID: do not draw a common dolphin hourglass pattern; do not make the beak long; do not forget the two-tone dorsal fin.
```

## 12. Клюворыл Бэрда (`bairds_beaked`)

```
SUBJECT: a Baird's beaked whale (Berardius bairdii), adult male, about 11 m, calm and level, drifting.
ANATOMY CHECKLIST:
- Large, long, cigar-shaped body, grey-brown.
- Long, tubular beak (about one third of the head), with the LOWER jaw projecting beyond the upper; a bulbous rounded melon above the beak.
- Two pairs of teeth at the tip of the lower jaw, visible even with the mouth closed (small cream tusk-like points).
- Body covered with long pale scratches and white scars (heavy on males), drawn as thin cream strokes and small cream patches with a halftone edge.
- A small dorsal fin set far back, about three quarters along the body, close to the tail stock.
- Small, rounded pectoral flippers pressed to the side.
COLOR MAP: body indigo-teal halftone with a warm brown lean in coral tint; scars cream; coral only on the eye ring and the beak line.
COMMON MISTAKES TO AVOID: do not make the beak short and the melon steep (that is a bottlenose whale); do not draw a large dorsal fin; do not leave the body smooth: the scars are the species' signature.
```

---

## Доработка: готовые фразы

Просите правку в том же чате, не перегенерируя с нуля:

- Не тот ракурс: `Same animal and style, but strictly facing RIGHT in a three-quarter side view, both pectoral flippers visible.`
- Лишние детали или второй зверь: `Remove everything except the single animal. Keep style and colours identical.`
- Фон не зелёный: `Replace the background with perfectly flat solid chroma green #00FF00, no gradient, no shadow; do not change the animal.`
- Слишком реалистично или гладко: `Make it look like a three-ink risograph print: replace smooth shading with halftone dots, reduce detail, add slight ink misregistration.`
- Не те пропорции: `Redraw with the correct proportions: [вставьте строку из чек-листа вида]. Keep the style.`
- Появились надписи: `Remove all text and symbols, the image must contain no letters or numbers.`

## Что проверить в готовом файле

1. Один зверь, нос вправо, хвост целиком в кадре.
2. Нет зелёного внутри зверя и по краю (ореола).
3. Узнаваемая «подпись» вида из чек-листа (например, шрамы у Бэрда, маска у Гектора, горб на ласте у ложной косатки).
4. Те же краски и растр, что у готовых портретов в игре.
