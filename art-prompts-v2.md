# Промпты для Gemini, версия 2: 22 вида

Стиль-гайд вписан в каждый промпт целиком, ничего вставлять вручную не нужно.
Для каждого вида два промпта: **A) портрет** и **B) спрайтлист**. Генерируйте в таком порядке:
1. Сначала портрет (A). Выберите лучший вариант.
2. Потом спрайтлист (B), **приложив выбранный портрет как референс**. Без референса звери рисуются разными в каждом кадре.
3. Если есть опорный лист стиля (промпт 1 из первой версии), прикладывайте его к обоим промптам.

## Что изменилось по сравнению с первой версией
- Жёсткий запрет на реализм и 3D («NO photographic realism, NO 3D rendering»): первые звери вышли фотографическими и выбивались из стиля фонов.
- Вид строго сбоку, нос вправо, камера не вращается: это убирает «плавание» ракурса между кадрами.
- Зелёный фон запрещён на самом звере.
- Мягкие цвета ограничены тремя красками, иначе Gemini добавляет «лишние» оттенки.

## Файлы и id
Файлы называйте по id вида: `<id>_portrait.png` и `<id>_idle.png`. Остальное (вырезание фона, сборку ленты, манифест) делаю я.

| № | id | Вид |
|---|---|---|
| 1 | `humpback` | Горбатый кит (Megaptera novaeangliae) |
| 2 | `orca` | Косатка (Orcinus orca) |
| 3 | `blue_whale` | Синий кит (Balaenoptera musculus) |
| 4 | `sperm_whale` | Кашалот (Physeter macrocephalus) |
| 5 | `bottlenose` | Афалина (Tursiops truncatus) |
| 6 | `fin_whale` | Финвал (Balaenoptera physalus) |
| 7 | `gray_whale` | Серый кит (Eschrichtius robustus) |
| 8 | `bowhead` | Гренландский кит (Balaena mysticetus) |
| 9 | `right_whale` | Северо-Атлантический гладкий кит (Eubalaena glacialis) |
| 10 | `rices_whale` | Кит Райса (Balaenoptera ricei) |
| 11 | `pygmy_sperm` | Малый кашалот (Kogia breviceps) |
| 12 | `cuviers_beaked` | Клюворыл Кювье (Ziphius cavirostris) |
| 13 | `pilot_whale` | Гринда длинноплавниковая (Globicephala melas) |
| 14 | `rissos` | Серый дельфин (Риссо) (Grampus griseus) |
| 15 | `common_dolphin` | Белобочка (Delphinus delphis) |
| 16 | `commersons` | Дельфин Коммерсона (Cephalorhynchus commersonii) |
| 17 | `beluga` | Белуха (Delphinapterus leucas) |
| 18 | `narwhal` | Нарвал (Monodon monoceros) |
| 19 | `harbour_porpoise` | Обыкновенная морская свинья (Phocoena phocoena) |
| 20 | `vaquita` | Вакита (Phocoena sinus) |
| 21 | `boto` | Боуто (Inia geoffrensis) |
| 22 | `baiji` | Байджи (Lipotes vexillifer) |

## Известные ограничения
- Арт один на вид, без деления по полу. У нарвала нарисован самец с бивнем, у косатки самка (низкий изогнутый плавник), у кашалота зрелое животное. Для самки нарвала (без бивня) и самца косатки (с высоким плавником) картинка будет неточной. Если нужно, добавим вторую версию рисунка и выбор по полу.
- Кит Райса, малый кашалот и вакита описаны мало, детали внешности могут расходиться с реальными. Звери нарисованы по справочнику `species/`.

---

## 1. Горбатый кит (`humpback`)

### 1A. Портрет → `humpback_portrait.png`

```
STYLE GUIDE (apply strictly): flat risograph / screen-print illustration. Exactly three spot inks plus paper: deep indigo #1B2A49, sea teal #2F8F9D and warm coral #E8704F, on cream paper #F3EBDD. Shapes are built from flat ink fills and halftone dot patterns for shading; slight ink mis-registration at the edges; visible paper grain; matte finish. NO outlines, NO smooth gradients (only halftone fades), NO glossy highlights, NO 3D rendering, NO photographic realism, NO airbrushing. Naturalistic anatomy and proportions. No text, letters, numbers, logos, watermark, frame or border.

SUBJECT: A square 1:1 hero portrait of a humpback whale (Megaptera novaeangliae). Anatomy: dark charcoal-indigo back and flanks; white underside with long parallel throat grooves running from chin to belly; extremely long white pectoral fins, about one third of the body length, with scalloped knobby leading edges; rows of round knobby bumps (tubercles) on the top of the head and along the lower jaw; a small curved dorsal fin sitting on a low hump; the tail fluke has a serrated trailing edge and a black-and-white pattern underneath. Pose: cruising calmly, body tilted slightly head-down, one pectoral fin trailing. The whole animal is visible with a small margin on every side, nothing cropped, drawn in strict side view facing RIGHT (nose pointing to the right). BACKGROUND: perfectly flat solid chroma green #00FF00 with no gradient, no shadow, no water and no bubbles, so it can be cut out; do not use green anywhere on the animal. If a style reference image is attached, match its inks, halftone and grain exactly.
```

### 1B. Спрайтлист → `humpback_idle.png` (приложить портрет как референс)

```
STYLE GUIDE (apply strictly): flat risograph / screen-print illustration. Exactly three spot inks plus paper: deep indigo #1B2A49, sea teal #2F8F9D and warm coral #E8704F, on cream paper #F3EBDD. Shapes are built from flat ink fills and halftone dot patterns for shading; slight ink mis-registration at the edges; visible paper grain; matte finish. NO outlines, NO smooth gradients (only halftone fades), NO glossy highlights, NO 3D rendering, NO photographic realism, NO airbrushing. Naturalistic anatomy and proportions. No text, letters, numbers, logos, watermark, frame or border.

SUBJECT: An animation sprite sheet of the same humpback whale (Megaptera novaeangliae) as in the attached portrait; copy its design, proportions, colours and markings exactly. The image is 16:9 and divided into a grid of 3 columns by 2 rows, 6 equal cells, with NO visible lines, borders or gaps between cells. In every cell the animal is drawn at exactly the same scale, in strict side view facing RIGHT, centred, with a clear margin so no part touches the cell edge; the camera never rotates and the animal never turns toward or away from the viewer. The six frames, read left to right and top to bottom, are consecutive steps of one seamless looping animation cycle: slow up-and-down tail beat with a gentle S-wave travelling through the body; the long pectoral fins sway slightly; head stays almost still. Frame 6 must flow naturally back into frame 1. Only the parts named above move; everything else stays identical between frames. BACKGROUND: perfectly flat solid chroma green #00FF00, no shadows, no water, no bubbles; do not use green anywhere on the animal.
```

## 2. Косатка (`orca`)

### 2A. Портрет → `orca_portrait.png`

```
STYLE GUIDE (apply strictly): flat risograph / screen-print illustration. Exactly three spot inks plus paper: deep indigo #1B2A49, sea teal #2F8F9D and warm coral #E8704F, on cream paper #F3EBDD. Shapes are built from flat ink fills and halftone dot patterns for shading; slight ink mis-registration at the edges; visible paper grain; matte finish. NO outlines, NO smooth gradients (only halftone fades), NO glossy highlights, NO 3D rendering, NO photographic realism, NO airbrushing. Naturalistic anatomy and proportions. No text, letters, numbers, logos, watermark, frame or border.

SUBJECT: A square 1:1 hero portrait of a orca (killer whale) (Orcinus orca). Anatomy: an adult female: glossy-looking flat black back and flanks; a white oval patch above and behind the eye; white lower jaw, throat and belly with the white extending in a stripe along the lower flank and a white lobe near the tail; a pale grey saddle patch behind the dorsal fin; a moderately tall, curved (sickle-shaped) dorsal fin; large rounded paddle-shaped flippers; broad horizontal tail flukes. Pose: powerful, calm glide, slightly arched back. The whole animal is visible with a small margin on every side, nothing cropped, drawn in strict side view facing RIGHT (nose pointing to the right). BACKGROUND: perfectly flat solid chroma green #00FF00 with no gradient, no shadow, no water and no bubbles, so it can be cut out; do not use green anywhere on the animal. If a style reference image is attached, match its inks, halftone and grain exactly.
```

### 2B. Спрайтлист → `orca_idle.png` (приложить портрет как референс)

```
STYLE GUIDE (apply strictly): flat risograph / screen-print illustration. Exactly three spot inks plus paper: deep indigo #1B2A49, sea teal #2F8F9D and warm coral #E8704F, on cream paper #F3EBDD. Shapes are built from flat ink fills and halftone dot patterns for shading; slight ink mis-registration at the edges; visible paper grain; matte finish. NO outlines, NO smooth gradients (only halftone fades), NO glossy highlights, NO 3D rendering, NO photographic realism, NO airbrushing. Naturalistic anatomy and proportions. No text, letters, numbers, logos, watermark, frame or border.

SUBJECT: An animation sprite sheet of the same orca (killer whale) (Orcinus orca) as in the attached portrait; copy its design, proportions, colours and markings exactly. The image is 16:9 and divided into a grid of 3 columns by 2 rows, 6 equal cells, with NO visible lines, borders or gaps between cells. In every cell the animal is drawn at exactly the same scale, in strict side view facing RIGHT, centred, with a clear margin so no part touches the cell edge; the camera never rotates and the animal never turns toward or away from the viewer. The six frames, read left to right and top to bottom, are consecutive steps of one seamless looping animation cycle: strong quick tail beats with the whole rear body flexing; flippers held steady, head steady. Frame 6 must flow naturally back into frame 1. Only the parts named above move; everything else stays identical between frames. BACKGROUND: perfectly flat solid chroma green #00FF00, no shadows, no water, no bubbles; do not use green anywhere on the animal.
```

## 3. Синий кит (`blue_whale`)

### 3A. Портрет → `blue_whale_portrait.png`

```
STYLE GUIDE (apply strictly): flat risograph / screen-print illustration. Exactly three spot inks plus paper: deep indigo #1B2A49, sea teal #2F8F9D and warm coral #E8704F, on cream paper #F3EBDD. Shapes are built from flat ink fills and halftone dot patterns for shading; slight ink mis-registration at the edges; visible paper grain; matte finish. NO outlines, NO smooth gradients (only halftone fades), NO glossy highlights, NO 3D rendering, NO photographic realism, NO airbrushing. Naturalistic anatomy and proportions. No text, letters, numbers, logos, watermark, frame or border.

SUBJECT: A square 1:1 hero portrait of a blue whale (Balaenoptera musculus). Anatomy: extremely long, slender body (length about six times the height); mottled blue-grey skin with paler speckles; a broad, flat, U-shaped head with one prominent ridge along the top; many fine throat pleats from chin to navel; a tiny dorsal fin set far back near the tail; small pointed pectoral fins; wide tail flukes. Pose: serene horizontal glide. The whole animal is visible with a small margin on every side, nothing cropped, drawn in strict side view facing RIGHT (nose pointing to the right). BACKGROUND: perfectly flat solid chroma green #00FF00 with no gradient, no shadow, no water and no bubbles, so it can be cut out; do not use green anywhere on the animal. If a style reference image is attached, match its inks, halftone and grain exactly.
```

### 3B. Спрайтлист → `blue_whale_idle.png` (приложить портрет как референс)

```
STYLE GUIDE (apply strictly): flat risograph / screen-print illustration. Exactly three spot inks plus paper: deep indigo #1B2A49, sea teal #2F8F9D and warm coral #E8704F, on cream paper #F3EBDD. Shapes are built from flat ink fills and halftone dot patterns for shading; slight ink mis-registration at the edges; visible paper grain; matte finish. NO outlines, NO smooth gradients (only halftone fades), NO glossy highlights, NO 3D rendering, NO photographic realism, NO airbrushing. Naturalistic anatomy and proportions. No text, letters, numbers, logos, watermark, frame or border.

SUBJECT: An animation sprite sheet of the same blue whale (Balaenoptera musculus) as in the attached portrait; copy its design, proportions, colours and markings exactly. The image is 16:9 and divided into a grid of 3 columns by 2 rows, 6 equal cells, with NO visible lines, borders or gaps between cells. In every cell the animal is drawn at exactly the same scale, in strict side view facing RIGHT, centred, with a clear margin so no part touches the cell edge; the camera never rotates and the animal never turns toward or away from the viewer. The six frames, read left to right and top to bottom, are consecutive steps of one seamless looping animation cycle: very slow; a long gentle wave travels from the head to the broad tail, which rises and falls a little. Frame 6 must flow naturally back into frame 1. Only the parts named above move; everything else stays identical between frames. BACKGROUND: perfectly flat solid chroma green #00FF00, no shadows, no water, no bubbles; do not use green anywhere on the animal.
```

## 4. Кашалот (`sperm_whale`)

### 4A. Портрет → `sperm_whale_portrait.png`

```
STYLE GUIDE (apply strictly): flat risograph / screen-print illustration. Exactly three spot inks plus paper: deep indigo #1B2A49, sea teal #2F8F9D and warm coral #E8704F, on cream paper #F3EBDD. Shapes are built from flat ink fills and halftone dot patterns for shading; slight ink mis-registration at the edges; visible paper grain; matte finish. NO outlines, NO smooth gradients (only halftone fades), NO glossy highlights, NO 3D rendering, NO photographic realism, NO airbrushing. Naturalistic anatomy and proportions. No text, letters, numbers, logos, watermark, frame or border.

SUBJECT: A square 1:1 hero portrait of a sperm whale (Physeter macrocephalus). Anatomy: a mature animal: an enormous blocky, square-fronted head about one third of the body length; a narrow underslung lower jaw; a single blowhole at the very front on the left side of the snout; deeply wrinkled "prune" skin in dark grey-indigo; no real dorsal fin but a low hump followed by a row of knuckle-like ridges along the back; small paddle flippers; triangular tail flukes. Pose: slow cruise, body horizontal. The whole animal is visible with a small margin on every side, nothing cropped, drawn in strict side view facing RIGHT (nose pointing to the right). BACKGROUND: perfectly flat solid chroma green #00FF00 with no gradient, no shadow, no water and no bubbles, so it can be cut out; do not use green anywhere on the animal. If a style reference image is attached, match its inks, halftone and grain exactly.
```

### 4B. Спрайтлист → `sperm_whale_idle.png` (приложить портрет как референс)

```
STYLE GUIDE (apply strictly): flat risograph / screen-print illustration. Exactly three spot inks plus paper: deep indigo #1B2A49, sea teal #2F8F9D and warm coral #E8704F, on cream paper #F3EBDD. Shapes are built from flat ink fills and halftone dot patterns for shading; slight ink mis-registration at the edges; visible paper grain; matte finish. NO outlines, NO smooth gradients (only halftone fades), NO glossy highlights, NO 3D rendering, NO photographic realism, NO airbrushing. Naturalistic anatomy and proportions. No text, letters, numbers, logos, watermark, frame or border.

SUBJECT: An animation sprite sheet of the same sperm whale (Physeter macrocephalus) as in the attached portrait; copy its design, proportions, colours and markings exactly. The image is 16:9 and divided into a grid of 3 columns by 2 rows, 6 equal cells, with NO visible lines, borders or gaps between cells. In every cell the animal is drawn at exactly the same scale, in strict side view facing RIGHT, centred, with a clear margin so no part touches the cell edge; the camera never rotates and the animal never turns toward or away from the viewer. The six frames, read left to right and top to bottom, are consecutive steps of one seamless looping animation cycle: slow sweeping tail beats; the body tilts a few degrees head-down and back; the huge head stays steady. Frame 6 must flow naturally back into frame 1. Only the parts named above move; everything else stays identical between frames. BACKGROUND: perfectly flat solid chroma green #00FF00, no shadows, no water, no bubbles; do not use green anywhere on the animal.
```

## 5. Афалина (`bottlenose`)

### 5A. Портрет → `bottlenose_portrait.png`

```
STYLE GUIDE (apply strictly): flat risograph / screen-print illustration. Exactly three spot inks plus paper: deep indigo #1B2A49, sea teal #2F8F9D and warm coral #E8704F, on cream paper #F3EBDD. Shapes are built from flat ink fills and halftone dot patterns for shading; slight ink mis-registration at the edges; visible paper grain; matte finish. NO outlines, NO smooth gradients (only halftone fades), NO glossy highlights, NO 3D rendering, NO photographic realism, NO airbrushing. Naturalistic anatomy and proportions. No text, letters, numbers, logos, watermark, frame or border.

SUBJECT: A square 1:1 hero portrait of a common bottlenose dolphin (Tursiops truncatus). Anatomy: smooth grey back fading to a lighter grey-white belly; a short rounded beak with a visible "smile" line; a bright clever eye; one curved (falcate) dorsal fin in the middle of the back; pointed curved flippers; wide horizontal tail flukes. Pose: swimming with a slight upward arch. The whole animal is visible with a small margin on every side, nothing cropped, drawn in strict side view facing RIGHT (nose pointing to the right). BACKGROUND: perfectly flat solid chroma green #00FF00 with no gradient, no shadow, no water and no bubbles, so it can be cut out; do not use green anywhere on the animal. If a style reference image is attached, match its inks, halftone and grain exactly.
```

### 5B. Спрайтлист → `bottlenose_idle.png` (приложить портрет как референс)

```
STYLE GUIDE (apply strictly): flat risograph / screen-print illustration. Exactly three spot inks plus paper: deep indigo #1B2A49, sea teal #2F8F9D and warm coral #E8704F, on cream paper #F3EBDD. Shapes are built from flat ink fills and halftone dot patterns for shading; slight ink mis-registration at the edges; visible paper grain; matte finish. NO outlines, NO smooth gradients (only halftone fades), NO glossy highlights, NO 3D rendering, NO photographic realism, NO airbrushing. Naturalistic anatomy and proportions. No text, letters, numbers, logos, watermark, frame or border.

SUBJECT: An animation sprite sheet of the same common bottlenose dolphin (Tursiops truncatus) as in the attached portrait; copy its design, proportions, colours and markings exactly. The image is 16:9 and divided into a grid of 3 columns by 2 rows, 6 equal cells, with NO visible lines, borders or gaps between cells. In every cell the animal is drawn at exactly the same scale, in strict side view facing RIGHT, centred, with a clear margin so no part touches the cell edge; the camera never rotates and the animal never turns toward or away from the viewer. The six frames, read left to right and top to bottom, are consecutive steps of one seamless looping animation cycle: lively swimming: fast tail beats with the body arching up and down, a little playful energy. Frame 6 must flow naturally back into frame 1. Only the parts named above move; everything else stays identical between frames. BACKGROUND: perfectly flat solid chroma green #00FF00, no shadows, no water, no bubbles; do not use green anywhere on the animal.
```

## 6. Финвал (`fin_whale`)

### 6A. Портрет → `fin_whale_portrait.png`

```
STYLE GUIDE (apply strictly): flat risograph / screen-print illustration. Exactly three spot inks plus paper: deep indigo #1B2A49, sea teal #2F8F9D and warm coral #E8704F, on cream paper #F3EBDD. Shapes are built from flat ink fills and halftone dot patterns for shading; slight ink mis-registration at the edges; visible paper grain; matte finish. NO outlines, NO smooth gradients (only halftone fades), NO glossy highlights, NO 3D rendering, NO photographic realism, NO airbrushing. Naturalistic anatomy and proportions. No text, letters, numbers, logos, watermark, frame or border.

SUBJECT: A square 1:1 hero portrait of a fin whale (Balaenoptera physalus). Anatomy: very long, sleek, streamlined body; dark grey back and flanks, white underside with fine throat pleats; a narrow V-shaped head with a single central ridge; asymmetric jaw colouring: the right lower jaw is white, the left lower jaw is dark; a pale chevron patch behind the head; a clearly visible falcate dorsal fin set two thirds of the way back; small pointed pectoral fins. Pose: fast, streamlined glide. The whole animal is visible with a small margin on every side, nothing cropped, drawn in strict side view facing RIGHT (nose pointing to the right). BACKGROUND: perfectly flat solid chroma green #00FF00 with no gradient, no shadow, no water and no bubbles, so it can be cut out; do not use green anywhere on the animal. If a style reference image is attached, match its inks, halftone and grain exactly.
```

### 6B. Спрайтлист → `fin_whale_idle.png` (приложить портрет как референс)

```
STYLE GUIDE (apply strictly): flat risograph / screen-print illustration. Exactly three spot inks plus paper: deep indigo #1B2A49, sea teal #2F8F9D and warm coral #E8704F, on cream paper #F3EBDD. Shapes are built from flat ink fills and halftone dot patterns for shading; slight ink mis-registration at the edges; visible paper grain; matte finish. NO outlines, NO smooth gradients (only halftone fades), NO glossy highlights, NO 3D rendering, NO photographic realism, NO airbrushing. Naturalistic anatomy and proportions. No text, letters, numbers, logos, watermark, frame or border.

SUBJECT: An animation sprite sheet of the same fin whale (Balaenoptera physalus) as in the attached portrait; copy its design, proportions, colours and markings exactly. The image is 16:9 and divided into a grid of 3 columns by 2 rows, 6 equal cells, with NO visible lines, borders or gaps between cells. In every cell the animal is drawn at exactly the same scale, in strict side view facing RIGHT, centred, with a clear margin so no part touches the cell edge; the camera never rotates and the animal never turns toward or away from the viewer. The six frames, read left to right and top to bottom, are consecutive steps of one seamless looping animation cycle: fast powerful sinuous undulation, the whole body flexing, tail beating hard. Frame 6 must flow naturally back into frame 1. Only the parts named above move; everything else stays identical between frames. BACKGROUND: perfectly flat solid chroma green #00FF00, no shadows, no water, no bubbles; do not use green anywhere on the animal.
```

## 7. Серый кит (`gray_whale`)

### 7A. Портрет → `gray_whale_portrait.png`

```
STYLE GUIDE (apply strictly): flat risograph / screen-print illustration. Exactly three spot inks plus paper: deep indigo #1B2A49, sea teal #2F8F9D and warm coral #E8704F, on cream paper #F3EBDD. Shapes are built from flat ink fills and halftone dot patterns for shading; slight ink mis-registration at the edges; visible paper grain; matte finish. NO outlines, NO smooth gradients (only halftone fades), NO glossy highlights, NO 3D rendering, NO photographic realism, NO airbrushing. Naturalistic anatomy and proportions. No text, letters, numbers, logos, watermark, frame or border.

SUBJECT: A square 1:1 hero portrait of a gray whale (Eschrichtius robustus). Anatomy: mottled slate-grey body covered with white and pale orange patches of barnacles and whale lice, plus pale scars; no dorsal fin, but a low hump and a row of small knuckle-like bumps along the tail stock; a narrow arched head with a few sparse bristles near the mouth; short, broad, paddle-shaped flippers; broad mottled tail flukes. Pose: slow cruise, head tilted slightly down as if feeding on the seabed. The whole animal is visible with a small margin on every side, nothing cropped, drawn in strict side view facing RIGHT (nose pointing to the right). BACKGROUND: perfectly flat solid chroma green #00FF00 with no gradient, no shadow, no water and no bubbles, so it can be cut out; do not use green anywhere on the animal. If a style reference image is attached, match its inks, halftone and grain exactly.
```

### 7B. Спрайтлист → `gray_whale_idle.png` (приложить портрет как референс)

```
STYLE GUIDE (apply strictly): flat risograph / screen-print illustration. Exactly three spot inks plus paper: deep indigo #1B2A49, sea teal #2F8F9D and warm coral #E8704F, on cream paper #F3EBDD. Shapes are built from flat ink fills and halftone dot patterns for shading; slight ink mis-registration at the edges; visible paper grain; matte finish. NO outlines, NO smooth gradients (only halftone fades), NO glossy highlights, NO 3D rendering, NO photographic realism, NO airbrushing. Naturalistic anatomy and proportions. No text, letters, numbers, logos, watermark, frame or border.

SUBJECT: An animation sprite sheet of the same gray whale (Eschrichtius robustus) as in the attached portrait; copy its design, proportions, colours and markings exactly. The image is 16:9 and divided into a grid of 3 columns by 2 rows, 6 equal cells, with NO visible lines, borders or gaps between cells. In every cell the animal is drawn at exactly the same scale, in strict side view facing RIGHT, centred, with a clear margin so no part touches the cell edge; the camera never rotates and the animal never turns toward or away from the viewer. The six frames, read left to right and top to bottom, are consecutive steps of one seamless looping animation cycle: slow steady tail beat, the body sways gently, flippers paddle a little. Frame 6 must flow naturally back into frame 1. Only the parts named above move; everything else stays identical between frames. BACKGROUND: perfectly flat solid chroma green #00FF00, no shadows, no water, no bubbles; do not use green anywhere on the animal.
```

## 8. Гренландский кит (`bowhead`)

### 8A. Портрет → `bowhead_portrait.png`

```
STYLE GUIDE (apply strictly): flat risograph / screen-print illustration. Exactly three spot inks plus paper: deep indigo #1B2A49, sea teal #2F8F9D and warm coral #E8704F, on cream paper #F3EBDD. Shapes are built from flat ink fills and halftone dot patterns for shading; slight ink mis-registration at the edges; visible paper grain; matte finish. NO outlines, NO smooth gradients (only halftone fades), NO glossy highlights, NO 3D rendering, NO photographic realism, NO airbrushing. Naturalistic anatomy and proportions. No text, letters, numbers, logos, watermark, frame or border.

SUBJECT: A square 1:1 hero portrait of a bowhead whale (Balaena mysticetus). Anatomy: massive, stocky, nearly black body; a white patch on the chin and a white band around the tail stock; an enormous, strongly arched bow-shaped head and mouth line making up about one third of the body; no dorsal fin; a small eye low near the corner of the mouth; broad, deeply notched tail flukes; short broad flippers. Pose: slow heavy glide. The whole animal is visible with a small margin on every side, nothing cropped, drawn in strict side view facing RIGHT (nose pointing to the right). BACKGROUND: perfectly flat solid chroma green #00FF00 with no gradient, no shadow, no water and no bubbles, so it can be cut out; do not use green anywhere on the animal. If a style reference image is attached, match its inks, halftone and grain exactly.
```

### 8B. Спрайтлист → `bowhead_idle.png` (приложить портрет как референс)

```
STYLE GUIDE (apply strictly): flat risograph / screen-print illustration. Exactly three spot inks plus paper: deep indigo #1B2A49, sea teal #2F8F9D and warm coral #E8704F, on cream paper #F3EBDD. Shapes are built from flat ink fills and halftone dot patterns for shading; slight ink mis-registration at the edges; visible paper grain; matte finish. NO outlines, NO smooth gradients (only halftone fades), NO glossy highlights, NO 3D rendering, NO photographic realism, NO airbrushing. Naturalistic anatomy and proportions. No text, letters, numbers, logos, watermark, frame or border.

SUBJECT: An animation sprite sheet of the same bowhead whale (Balaena mysticetus) as in the attached portrait; copy its design, proportions, colours and markings exactly. The image is 16:9 and divided into a grid of 3 columns by 2 rows, 6 equal cells, with NO visible lines, borders or gaps between cells. In every cell the animal is drawn at exactly the same scale, in strict side view facing RIGHT, centred, with a clear margin so no part touches the cell edge; the camera never rotates and the animal never turns toward or away from the viewer. The six frames, read left to right and top to bottom, are consecutive steps of one seamless looping animation cycle: very slow, heavy sway; the tail rises and falls in a wide slow arc, the head steady. Frame 6 must flow naturally back into frame 1. Only the parts named above move; everything else stays identical between frames. BACKGROUND: perfectly flat solid chroma green #00FF00, no shadows, no water, no bubbles; do not use green anywhere on the animal.
```

## 9. Северо-Атлантический гладкий кит (`right_whale`)

### 9A. Портрет → `right_whale_portrait.png`

```
STYLE GUIDE (apply strictly): flat risograph / screen-print illustration. Exactly three spot inks plus paper: deep indigo #1B2A49, sea teal #2F8F9D and warm coral #E8704F, on cream paper #F3EBDD. Shapes are built from flat ink fills and halftone dot patterns for shading; slight ink mis-registration at the edges; visible paper grain; matte finish. NO outlines, NO smooth gradients (only halftone fades), NO glossy highlights, NO 3D rendering, NO photographic realism, NO airbrushing. Naturalistic anatomy and proportions. No text, letters, numbers, logos, watermark, frame or border.

SUBJECT: A square 1:1 hero portrait of a North Atlantic right whale (Eubalaena glacialis). Anatomy: stout, rotund black body, sometimes with a few white belly patches; no dorsal fin; a huge head with rough cream-white callosity patches on the top of the head, around the eyes and along the jaw; a strongly arched jaw line; broad paddle-shaped flippers; a broad, smooth, deeply notched black tail fluke. Pose: slow, heavy, calm glide. The whole animal is visible with a small margin on every side, nothing cropped, drawn in strict side view facing RIGHT (nose pointing to the right). BACKGROUND: perfectly flat solid chroma green #00FF00 with no gradient, no shadow, no water and no bubbles, so it can be cut out; do not use green anywhere on the animal. If a style reference image is attached, match its inks, halftone and grain exactly.
```

### 9B. Спрайтлист → `right_whale_idle.png` (приложить портрет как референс)

```
STYLE GUIDE (apply strictly): flat risograph / screen-print illustration. Exactly three spot inks plus paper: deep indigo #1B2A49, sea teal #2F8F9D and warm coral #E8704F, on cream paper #F3EBDD. Shapes are built from flat ink fills and halftone dot patterns for shading; slight ink mis-registration at the edges; visible paper grain; matte finish. NO outlines, NO smooth gradients (only halftone fades), NO glossy highlights, NO 3D rendering, NO photographic realism, NO airbrushing. Naturalistic anatomy and proportions. No text, letters, numbers, logos, watermark, frame or border.

SUBJECT: An animation sprite sheet of the same North Atlantic right whale (Eubalaena glacialis) as in the attached portrait; copy its design, proportions, colours and markings exactly. The image is 16:9 and divided into a grid of 3 columns by 2 rows, 6 equal cells, with NO visible lines, borders or gaps between cells. In every cell the animal is drawn at exactly the same scale, in strict side view facing RIGHT, centred, with a clear margin so no part touches the cell edge; the camera never rotates and the animal never turns toward or away from the viewer. The six frames, read left to right and top to bottom, are consecutive steps of one seamless looping animation cycle: slow heavy tail beat with a gentle body sway; head steady. Frame 6 must flow naturally back into frame 1. Only the parts named above move; everything else stays identical between frames. BACKGROUND: perfectly flat solid chroma green #00FF00, no shadows, no water, no bubbles; do not use green anywhere on the animal.
```

## 10. Кит Райса (`rices_whale`)

### 10A. Портрет → `rices_whale_portrait.png`

```
STYLE GUIDE (apply strictly): flat risograph / screen-print illustration. Exactly three spot inks plus paper: deep indigo #1B2A49, sea teal #2F8F9D and warm coral #E8704F, on cream paper #F3EBDD. Shapes are built from flat ink fills and halftone dot patterns for shading; slight ink mis-registration at the edges; visible paper grain; matte finish. NO outlines, NO smooth gradients (only halftone fades), NO glossy highlights, NO 3D rendering, NO photographic realism, NO airbrushing. Naturalistic anatomy and proportions. No text, letters, numbers, logos, watermark, frame or border.

SUBJECT: A square 1:1 hero portrait of a Rice's whale (Balaenoptera ricei). Anatomy: a slender, medium-large rorqual about 12 metres long: uniform dark grey back, paler underside with fine throat pleats; a narrow head with three ridges along the top of the snout; a falcate dorsal fin about two thirds of the way back; small pointed pectoral fins; a slim tail stock and broad flukes. Pose: quiet, steady glide. The whole animal is visible with a small margin on every side, nothing cropped, drawn in strict side view facing RIGHT (nose pointing to the right). BACKGROUND: perfectly flat solid chroma green #00FF00 with no gradient, no shadow, no water and no bubbles, so it can be cut out; do not use green anywhere on the animal. If a style reference image is attached, match its inks, halftone and grain exactly.
```

### 10B. Спрайтлист → `rices_whale_idle.png` (приложить портрет как референс)

```
STYLE GUIDE (apply strictly): flat risograph / screen-print illustration. Exactly three spot inks plus paper: deep indigo #1B2A49, sea teal #2F8F9D and warm coral #E8704F, on cream paper #F3EBDD. Shapes are built from flat ink fills and halftone dot patterns for shading; slight ink mis-registration at the edges; visible paper grain; matte finish. NO outlines, NO smooth gradients (only halftone fades), NO glossy highlights, NO 3D rendering, NO photographic realism, NO airbrushing. Naturalistic anatomy and proportions. No text, letters, numbers, logos, watermark, frame or border.

SUBJECT: An animation sprite sheet of the same Rice's whale (Balaenoptera ricei) as in the attached portrait; copy its design, proportions, colours and markings exactly. The image is 16:9 and divided into a grid of 3 columns by 2 rows, 6 equal cells, with NO visible lines, borders or gaps between cells. In every cell the animal is drawn at exactly the same scale, in strict side view facing RIGHT, centred, with a clear margin so no part touches the cell edge; the camera never rotates and the animal never turns toward or away from the viewer. The six frames, read left to right and top to bottom, are consecutive steps of one seamless looping animation cycle: moderate tail beat with a gentle wave through the body; fins steady. Frame 6 must flow naturally back into frame 1. Only the parts named above move; everything else stays identical between frames. BACKGROUND: perfectly flat solid chroma green #00FF00, no shadows, no water, no bubbles; do not use green anywhere on the animal.
```

## 11. Малый кашалот (`pygmy_sperm`)

### 11A. Портрет → `pygmy_sperm_portrait.png`

```
STYLE GUIDE (apply strictly): flat risograph / screen-print illustration. Exactly three spot inks plus paper: deep indigo #1B2A49, sea teal #2F8F9D and warm coral #E8704F, on cream paper #F3EBDD. Shapes are built from flat ink fills and halftone dot patterns for shading; slight ink mis-registration at the edges; visible paper grain; matte finish. NO outlines, NO smooth gradients (only halftone fades), NO glossy highlights, NO 3D rendering, NO photographic realism, NO airbrushing. Naturalistic anatomy and proportions. No text, letters, numbers, logos, watermark, frame or border.

SUBJECT: A square 1:1 hero portrait of a pygmy sperm whale (Kogia breviceps). Anatomy: a small, stocky, shark-like whale: bluish-grey back, paler underside; a blunt squared-off head with a small underslung mouth; a pale curved "false gill" mark just behind the eye; a small low dorsal fin set well behind the middle of the back; small flippers; short broad tail flukes. Pose: drifting slowly, body almost horizontal. The whole animal is visible with a small margin on every side, nothing cropped, drawn in strict side view facing RIGHT (nose pointing to the right). BACKGROUND: perfectly flat solid chroma green #00FF00 with no gradient, no shadow, no water and no bubbles, so it can be cut out; do not use green anywhere on the animal. If a style reference image is attached, match its inks, halftone and grain exactly.
```

### 11B. Спрайтлист → `pygmy_sperm_idle.png` (приложить портрет как референс)

```
STYLE GUIDE (apply strictly): flat risograph / screen-print illustration. Exactly three spot inks plus paper: deep indigo #1B2A49, sea teal #2F8F9D and warm coral #E8704F, on cream paper #F3EBDD. Shapes are built from flat ink fills and halftone dot patterns for shading; slight ink mis-registration at the edges; visible paper grain; matte finish. NO outlines, NO smooth gradients (only halftone fades), NO glossy highlights, NO 3D rendering, NO photographic realism, NO airbrushing. Naturalistic anatomy and proportions. No text, letters, numbers, logos, watermark, frame or border.

SUBJECT: An animation sprite sheet of the same pygmy sperm whale (Kogia breviceps) as in the attached portrait; copy its design, proportions, colours and markings exactly. The image is 16:9 and divided into a grid of 3 columns by 2 rows, 6 equal cells, with NO visible lines, borders or gaps between cells. In every cell the animal is drawn at exactly the same scale, in strict side view facing RIGHT, centred, with a clear margin so no part touches the cell edge; the camera never rotates and the animal never turns toward or away from the viewer. The six frames, read left to right and top to bottom, are consecutive steps of one seamless looping animation cycle: gentle slow tail beats, the body sways softly, almost floating. Frame 6 must flow naturally back into frame 1. Only the parts named above move; everything else stays identical between frames. BACKGROUND: perfectly flat solid chroma green #00FF00, no shadows, no water, no bubbles; do not use green anywhere on the animal.
```

## 12. Клюворыл Кювье (`cuviers_beaked`)

### 12A. Портрет → `cuviers_beaked_portrait.png`

```
STYLE GUIDE (apply strictly): flat risograph / screen-print illustration. Exactly three spot inks plus paper: deep indigo #1B2A49, sea teal #2F8F9D and warm coral #E8704F, on cream paper #F3EBDD. Shapes are built from flat ink fills and halftone dot patterns for shading; slight ink mis-registration at the edges; visible paper grain; matte finish. NO outlines, NO smooth gradients (only halftone fades), NO glossy highlights, NO 3D rendering, NO photographic realism, NO airbrushing. Naturalistic anatomy and proportions. No text, letters, numbers, logos, watermark, frame or border.

SUBJECT: A square 1:1 hero portrait of a Cuvier's beaked whale (Ziphius cavirostris). Anatomy: a robust spindle-shaped body; brownish-grey with many pale oval scratch marks and scars; the head and neck much paler (cream-white) in adults; a short stubby beak and a gently sloping concave forehead giving a "goose-beak" profile; a small curved dorsal fin in the rear third; small flippers tucked against the body; the tips of two small teeth just visible at the front of the lower jaw. Pose: slow level cruise. The whole animal is visible with a small margin on every side, nothing cropped, drawn in strict side view facing RIGHT (nose pointing to the right). BACKGROUND: perfectly flat solid chroma green #00FF00 with no gradient, no shadow, no water and no bubbles, so it can be cut out; do not use green anywhere on the animal. If a style reference image is attached, match its inks, halftone and grain exactly.
```

### 12B. Спрайтлист → `cuviers_beaked_idle.png` (приложить портрет как референс)

```
STYLE GUIDE (apply strictly): flat risograph / screen-print illustration. Exactly three spot inks plus paper: deep indigo #1B2A49, sea teal #2F8F9D and warm coral #E8704F, on cream paper #F3EBDD. Shapes are built from flat ink fills and halftone dot patterns for shading; slight ink mis-registration at the edges; visible paper grain; matte finish. NO outlines, NO smooth gradients (only halftone fades), NO glossy highlights, NO 3D rendering, NO photographic realism, NO airbrushing. Naturalistic anatomy and proportions. No text, letters, numbers, logos, watermark, frame or border.

SUBJECT: An animation sprite sheet of the same Cuvier's beaked whale (Ziphius cavirostris) as in the attached portrait; copy its design, proportions, colours and markings exactly. The image is 16:9 and divided into a grid of 3 columns by 2 rows, 6 equal cells, with NO visible lines, borders or gaps between cells. In every cell the animal is drawn at exactly the same scale, in strict side view facing RIGHT, centred, with a clear margin so no part touches the cell edge; the camera never rotates and the animal never turns toward or away from the viewer. The six frames, read left to right and top to bottom, are consecutive steps of one seamless looping animation cycle: slow, smooth tail beats; the body barely bends; flippers pressed to the sides. Frame 6 must flow naturally back into frame 1. Only the parts named above move; everything else stays identical between frames. BACKGROUND: perfectly flat solid chroma green #00FF00, no shadows, no water, no bubbles; do not use green anywhere on the animal.
```

## 13. Гринда длинноплавниковая (`pilot_whale`)

### 13A. Портрет → `pilot_whale_portrait.png`

```
STYLE GUIDE (apply strictly): flat risograph / screen-print illustration. Exactly three spot inks plus paper: deep indigo #1B2A49, sea teal #2F8F9D and warm coral #E8704F, on cream paper #F3EBDD. Shapes are built from flat ink fills and halftone dot patterns for shading; slight ink mis-registration at the edges; visible paper grain; matte finish. NO outlines, NO smooth gradients (only halftone fades), NO glossy highlights, NO 3D rendering, NO photographic realism, NO airbrushing. Naturalistic anatomy and proportions. No text, letters, numbers, logos, watermark, frame or border.

SUBJECT: A square 1:1 hero portrait of a long-finned pilot whale (Globicephala melas). Anatomy: jet-black to dark charcoal body; a bulbous rounded forehead (melon) overhanging a very short beak; a low, long-based dorsal fin set well forward on the back; very long, narrow, sickle-shaped flippers; a pale grey anchor-shaped patch on the throat and chest and a pale grey saddle patch behind the dorsal fin; broad tail flukes. Pose: steady, relaxed cruise. The whole animal is visible with a small margin on every side, nothing cropped, drawn in strict side view facing RIGHT (nose pointing to the right). BACKGROUND: perfectly flat solid chroma green #00FF00 with no gradient, no shadow, no water and no bubbles, so it can be cut out; do not use green anywhere on the animal. If a style reference image is attached, match its inks, halftone and grain exactly.
```

### 13B. Спрайтлист → `pilot_whale_idle.png` (приложить портрет как референс)

```
STYLE GUIDE (apply strictly): flat risograph / screen-print illustration. Exactly three spot inks plus paper: deep indigo #1B2A49, sea teal #2F8F9D and warm coral #E8704F, on cream paper #F3EBDD. Shapes are built from flat ink fills and halftone dot patterns for shading; slight ink mis-registration at the edges; visible paper grain; matte finish. NO outlines, NO smooth gradients (only halftone fades), NO glossy highlights, NO 3D rendering, NO photographic realism, NO airbrushing. Naturalistic anatomy and proportions. No text, letters, numbers, logos, watermark, frame or border.

SUBJECT: An animation sprite sheet of the same long-finned pilot whale (Globicephala melas) as in the attached portrait; copy its design, proportions, colours and markings exactly. The image is 16:9 and divided into a grid of 3 columns by 2 rows, 6 equal cells, with NO visible lines, borders or gaps between cells. In every cell the animal is drawn at exactly the same scale, in strict side view facing RIGHT, centred, with a clear margin so no part touches the cell edge; the camera never rotates and the animal never turns toward or away from the viewer. The six frames, read left to right and top to bottom, are consecutive steps of one seamless looping animation cycle: steady tail beats with a gentle rolling body, long flippers sweeping slightly. Frame 6 must flow naturally back into frame 1. Only the parts named above move; everything else stays identical between frames. BACKGROUND: perfectly flat solid chroma green #00FF00, no shadows, no water, no bubbles; do not use green anywhere on the animal.
```

## 14. Серый дельфин (Риссо) (`rissos`)

### 14A. Портрет → `rissos_portrait.png`

```
STYLE GUIDE (apply strictly): flat risograph / screen-print illustration. Exactly three spot inks plus paper: deep indigo #1B2A49, sea teal #2F8F9D and warm coral #E8704F, on cream paper #F3EBDD. Shapes are built from flat ink fills and halftone dot patterns for shading; slight ink mis-registration at the edges; visible paper grain; matte finish. NO outlines, NO smooth gradients (only halftone fades), NO glossy highlights, NO 3D rendering, NO photographic realism, NO airbrushing. Naturalistic anatomy and proportions. No text, letters, numbers, logos, watermark, frame or border.

SUBJECT: A square 1:1 hero portrait of a Risso's dolphin (Grampus griseus). Anatomy: a stocky grey dolphin with a blunt bulbous head, no beak and a vertical crease down the front of the forehead; the whole body covered in many pale white scratch scars criss-crossing the skin, older animals almost white; a tall, pointed falcate dorsal fin in the middle of the back; long, dark, pointed flippers; broad tail flukes. Pose: unhurried glide, slight upward angle. The whole animal is visible with a small margin on every side, nothing cropped, drawn in strict side view facing RIGHT (nose pointing to the right). BACKGROUND: perfectly flat solid chroma green #00FF00 with no gradient, no shadow, no water and no bubbles, so it can be cut out; do not use green anywhere on the animal. If a style reference image is attached, match its inks, halftone and grain exactly.
```

### 14B. Спрайтлист → `rissos_idle.png` (приложить портрет как референс)

```
STYLE GUIDE (apply strictly): flat risograph / screen-print illustration. Exactly three spot inks plus paper: deep indigo #1B2A49, sea teal #2F8F9D and warm coral #E8704F, on cream paper #F3EBDD. Shapes are built from flat ink fills and halftone dot patterns for shading; slight ink mis-registration at the edges; visible paper grain; matte finish. NO outlines, NO smooth gradients (only halftone fades), NO glossy highlights, NO 3D rendering, NO photographic realism, NO airbrushing. Naturalistic anatomy and proportions. No text, letters, numbers, logos, watermark, frame or border.

SUBJECT: An animation sprite sheet of the same Risso's dolphin (Grampus griseus) as in the attached portrait; copy its design, proportions, colours and markings exactly. The image is 16:9 and divided into a grid of 3 columns by 2 rows, 6 equal cells, with NO visible lines, borders or gaps between cells. In every cell the animal is drawn at exactly the same scale, in strict side view facing RIGHT, centred, with a clear margin so no part touches the cell edge; the camera never rotates and the animal never turns toward or away from the viewer. The six frames, read left to right and top to bottom, are consecutive steps of one seamless looping animation cycle: smooth tail beats, body gently rolling, the tall dorsal fin steady. Frame 6 must flow naturally back into frame 1. Only the parts named above move; everything else stays identical between frames. BACKGROUND: perfectly flat solid chroma green #00FF00, no shadows, no water, no bubbles; do not use green anywhere on the animal.
```

## 15. Белобочка (`common_dolphin`)

### 15A. Портрет → `common_dolphin_portrait.png`

```
STYLE GUIDE (apply strictly): flat risograph / screen-print illustration. Exactly three spot inks plus paper: deep indigo #1B2A49, sea teal #2F8F9D and warm coral #E8704F, on cream paper #F3EBDD. Shapes are built from flat ink fills and halftone dot patterns for shading; slight ink mis-registration at the edges; visible paper grain; matte finish. NO outlines, NO smooth gradients (only halftone fades), NO glossy highlights, NO 3D rendering, NO photographic realism, NO airbrushing. Naturalistic anatomy and proportions. No text, letters, numbers, logos, watermark, frame or border.

SUBJECT: A square 1:1 hero portrait of a common dolphin (Delphinus delphis). Anatomy: a slim dolphin with a hourglass colour pattern: dark grey back and a V-shaped dark saddle under the dorsal fin; a tan-yellow patch on the front flank and a pale grey patch on the rear flank; cream-white belly; a thin dark stripe from the lower jaw to the flipper; a long slender beak; a tall falcate dorsal fin; slim pointed flippers; narrow flukes. Pose: fast, eager swim, body in a low arc. The whole animal is visible with a small margin on every side, nothing cropped, drawn in strict side view facing RIGHT (nose pointing to the right). BACKGROUND: perfectly flat solid chroma green #00FF00 with no gradient, no shadow, no water and no bubbles, so it can be cut out; do not use green anywhere on the animal. If a style reference image is attached, match its inks, halftone and grain exactly.
```

### 15B. Спрайтлист → `common_dolphin_idle.png` (приложить портрет как референс)

```
STYLE GUIDE (apply strictly): flat risograph / screen-print illustration. Exactly three spot inks plus paper: deep indigo #1B2A49, sea teal #2F8F9D and warm coral #E8704F, on cream paper #F3EBDD. Shapes are built from flat ink fills and halftone dot patterns for shading; slight ink mis-registration at the edges; visible paper grain; matte finish. NO outlines, NO smooth gradients (only halftone fades), NO glossy highlights, NO 3D rendering, NO photographic realism, NO airbrushing. Naturalistic anatomy and proportions. No text, letters, numbers, logos, watermark, frame or border.

SUBJECT: An animation sprite sheet of the same common dolphin (Delphinus delphis) as in the attached portrait; copy its design, proportions, colours and markings exactly. The image is 16:9 and divided into a grid of 3 columns by 2 rows, 6 equal cells, with NO visible lines, borders or gaps between cells. In every cell the animal is drawn at exactly the same scale, in strict side view facing RIGHT, centred, with a clear margin so no part touches the cell edge; the camera never rotates and the animal never turns toward or away from the viewer. The six frames, read left to right and top to bottom, are consecutive steps of one seamless looping animation cycle: quick, tight, energetic tail beats with the body arching, as if racing along. Frame 6 must flow naturally back into frame 1. Only the parts named above move; everything else stays identical between frames. BACKGROUND: perfectly flat solid chroma green #00FF00, no shadows, no water, no bubbles; do not use green anywhere on the animal.
```

## 16. Дельфин Коммерсона (`commersons`)

### 16A. Портрет → `commersons_portrait.png`

```
STYLE GUIDE (apply strictly): flat risograph / screen-print illustration. Exactly three spot inks plus paper: deep indigo #1B2A49, sea teal #2F8F9D and warm coral #E8704F, on cream paper #F3EBDD. Shapes are built from flat ink fills and halftone dot patterns for shading; slight ink mis-registration at the edges; visible paper grain; matte finish. NO outlines, NO smooth gradients (only halftone fades), NO glossy highlights, NO 3D rendering, NO photographic realism, NO airbrushing. Naturalistic anatomy and proportions. No text, letters, numbers, logos, watermark, frame or border.

SUBJECT: A square 1:1 hero portrait of a Commerson's dolphin (Cephalorhynchus commersonii). Anatomy: a very small stocky dolphin with strikingly "panda" coloration: black head and throat, white chest and forebody, black rear half of the back and tail stock, with a white belly patch; a rounded head with no beak; a small, rounded, low dorsal fin; small rounded paddle flippers; small round-edged tail flukes. Pose: playful, slightly rolling swim. The whole animal is visible with a small margin on every side, nothing cropped, drawn in strict side view facing RIGHT (nose pointing to the right). BACKGROUND: perfectly flat solid chroma green #00FF00 with no gradient, no shadow, no water and no bubbles, so it can be cut out; do not use green anywhere on the animal. If a style reference image is attached, match its inks, halftone and grain exactly.
```

### 16B. Спрайтлист → `commersons_idle.png` (приложить портрет как референс)

```
STYLE GUIDE (apply strictly): flat risograph / screen-print illustration. Exactly three spot inks plus paper: deep indigo #1B2A49, sea teal #2F8F9D and warm coral #E8704F, on cream paper #F3EBDD. Shapes are built from flat ink fills and halftone dot patterns for shading; slight ink mis-registration at the edges; visible paper grain; matte finish. NO outlines, NO smooth gradients (only halftone fades), NO glossy highlights, NO 3D rendering, NO photographic realism, NO airbrushing. Naturalistic anatomy and proportions. No text, letters, numbers, logos, watermark, frame or border.

SUBJECT: An animation sprite sheet of the same Commerson's dolphin (Cephalorhynchus commersonii) as in the attached portrait; copy its design, proportions, colours and markings exactly. The image is 16:9 and divided into a grid of 3 columns by 2 rows, 6 equal cells, with NO visible lines, borders or gaps between cells. In every cell the animal is drawn at exactly the same scale, in strict side view facing RIGHT, centred, with a clear margin so no part touches the cell edge; the camera never rotates and the animal never turns toward or away from the viewer. The six frames, read left to right and top to bottom, are consecutive steps of one seamless looping animation cycle: quick small tail beats and a little rolling of the whole body, very lively. Frame 6 must flow naturally back into frame 1. Only the parts named above move; everything else stays identical between frames. BACKGROUND: perfectly flat solid chroma green #00FF00, no shadows, no water, no bubbles; do not use green anywhere on the animal.
```

## 17. Белуха (`beluga`)

### 17A. Портрет → `beluga_portrait.png`

```
STYLE GUIDE (apply strictly): flat risograph / screen-print illustration. Exactly three spot inks plus paper: deep indigo #1B2A49, sea teal #2F8F9D and warm coral #E8704F, on cream paper #F3EBDD. Shapes are built from flat ink fills and halftone dot patterns for shading; slight ink mis-registration at the edges; visible paper grain; matte finish. NO outlines, NO smooth gradients (only halftone fades), NO glossy highlights, NO 3D rendering, NO photographic realism, NO airbrushing. Naturalistic anatomy and proportions. No text, letters, numbers, logos, watermark, frame or border.

SUBJECT: A square 1:1 hero portrait of a beluga whale (Delphinapterus leucas). Anatomy: an adult: smooth pure white (cream-white) skin with gentle folds along the body; a rounded bulbous forehead (melon) and a short beak with a faint "smile"; a visible crease at the neck; no dorsal fin but a low ridge along the back; short broad flippers with curled-up tips; wide flukes with a wavy trailing edge. Pose: gentle, relaxed glide. The whole animal is visible with a small margin on every side, nothing cropped, drawn in strict side view facing RIGHT (nose pointing to the right). BACKGROUND: perfectly flat solid chroma green #00FF00 with no gradient, no shadow, no water and no bubbles, so it can be cut out; do not use green anywhere on the animal. If a style reference image is attached, match its inks, halftone and grain exactly.
```

### 17B. Спрайтлист → `beluga_idle.png` (приложить портрет как референс)

```
STYLE GUIDE (apply strictly): flat risograph / screen-print illustration. Exactly three spot inks plus paper: deep indigo #1B2A49, sea teal #2F8F9D and warm coral #E8704F, on cream paper #F3EBDD. Shapes are built from flat ink fills and halftone dot patterns for shading; slight ink mis-registration at the edges; visible paper grain; matte finish. NO outlines, NO smooth gradients (only halftone fades), NO glossy highlights, NO 3D rendering, NO photographic realism, NO airbrushing. Naturalistic anatomy and proportions. No text, letters, numbers, logos, watermark, frame or border.

SUBJECT: An animation sprite sheet of the same beluga whale (Delphinapterus leucas) as in the attached portrait; copy its design, proportions, colours and markings exactly. The image is 16:9 and divided into a grid of 3 columns by 2 rows, 6 equal cells, with NO visible lines, borders or gaps between cells. In every cell the animal is drawn at exactly the same scale, in strict side view facing RIGHT, centred, with a clear margin so no part touches the cell edge; the camera never rotates and the animal never turns toward or away from the viewer. The six frames, read left to right and top to bottom, are consecutive steps of one seamless looping animation cycle: soft slow tail beats, the body undulates slightly, the flippers sweep gently. Frame 6 must flow naturally back into frame 1. Only the parts named above move; everything else stays identical between frames. BACKGROUND: perfectly flat solid chroma green #00FF00, no shadows, no water, no bubbles; do not use green anywhere on the animal.
```

## 18. Нарвал (`narwhal`)

### 18A. Портрет → `narwhal_portrait.png`

```
STYLE GUIDE (apply strictly): flat risograph / screen-print illustration. Exactly three spot inks plus paper: deep indigo #1B2A49, sea teal #2F8F9D and warm coral #E8704F, on cream paper #F3EBDD. Shapes are built from flat ink fills and halftone dot patterns for shading; slight ink mis-registration at the edges; visible paper grain; matte finish. NO outlines, NO smooth gradients (only halftone fades), NO glossy highlights, NO 3D rendering, NO photographic realism, NO airbrushing. Naturalistic anatomy and proportions. No text, letters, numbers, logos, watermark, frame or border.

SUBJECT: A square 1:1 hero portrait of a narwhal (Monodon monoceros). Anatomy: a male: mottled grey and white skin with many dark grey spots; a rounded head with no beak; one single long, straight tusk with a spiral twist extending forward from the upper lip, about half the body length; no dorsal fin but a low ridge on the back; short flippers with upturned tips; tail flukes with a convex (curved forward) leading edge. Pose: slow glide, tusk pointing slightly forward and upward. The whole animal is visible with a small margin on every side, nothing cropped, drawn in strict side view facing RIGHT (nose pointing to the right). BACKGROUND: perfectly flat solid chroma green #00FF00 with no gradient, no shadow, no water and no bubbles, so it can be cut out; do not use green anywhere on the animal. If a style reference image is attached, match its inks, halftone and grain exactly.
```

### 18B. Спрайтлист → `narwhal_idle.png` (приложить портрет как референс)

```
STYLE GUIDE (apply strictly): flat risograph / screen-print illustration. Exactly three spot inks plus paper: deep indigo #1B2A49, sea teal #2F8F9D and warm coral #E8704F, on cream paper #F3EBDD. Shapes are built from flat ink fills and halftone dot patterns for shading; slight ink mis-registration at the edges; visible paper grain; matte finish. NO outlines, NO smooth gradients (only halftone fades), NO glossy highlights, NO 3D rendering, NO photographic realism, NO airbrushing. Naturalistic anatomy and proportions. No text, letters, numbers, logos, watermark, frame or border.

SUBJECT: An animation sprite sheet of the same narwhal (Monodon monoceros) as in the attached portrait; copy its design, proportions, colours and markings exactly. The image is 16:9 and divided into a grid of 3 columns by 2 rows, 6 equal cells, with NO visible lines, borders or gaps between cells. In every cell the animal is drawn at exactly the same scale, in strict side view facing RIGHT, centred, with a clear margin so no part touches the cell edge; the camera never rotates and the animal never turns toward or away from the viewer. The six frames, read left to right and top to bottom, are consecutive steps of one seamless looping animation cycle: slow steady tail beat, the body undulates slightly, the tusk stays rigid. Frame 6 must flow naturally back into frame 1. Only the parts named above move; everything else stays identical between frames. BACKGROUND: perfectly flat solid chroma green #00FF00, no shadows, no water, no bubbles; do not use green anywhere on the animal.
```

## 19. Обыкновенная морская свинья (`harbour_porpoise`)

### 19A. Портрет → `harbour_porpoise_portrait.png`

```
STYLE GUIDE (apply strictly): flat risograph / screen-print illustration. Exactly three spot inks plus paper: deep indigo #1B2A49, sea teal #2F8F9D and warm coral #E8704F, on cream paper #F3EBDD. Shapes are built from flat ink fills and halftone dot patterns for shading; slight ink mis-registration at the edges; visible paper grain; matte finish. NO outlines, NO smooth gradients (only halftone fades), NO glossy highlights, NO 3D rendering, NO photographic realism, NO airbrushing. Naturalistic anatomy and proportions. No text, letters, numbers, logos, watermark, frame or border.

SUBJECT: A square 1:1 hero portrait of a harbour porpoise (Phocoena phocoena). Anatomy: a small, stout porpoise: dark grey back, paler grey flanks, white belly; a short blunt rounded head with no beak; a small triangular dorsal fin in the middle of the back; small dark flippers; small wide tail flukes. Pose: quick, shy, level swim. The whole animal is visible with a small margin on every side, nothing cropped, drawn in strict side view facing RIGHT (nose pointing to the right). BACKGROUND: perfectly flat solid chroma green #00FF00 with no gradient, no shadow, no water and no bubbles, so it can be cut out; do not use green anywhere on the animal. If a style reference image is attached, match its inks, halftone and grain exactly.
```

### 19B. Спрайтлист → `harbour_porpoise_idle.png` (приложить портрет как референс)

```
STYLE GUIDE (apply strictly): flat risograph / screen-print illustration. Exactly three spot inks plus paper: deep indigo #1B2A49, sea teal #2F8F9D and warm coral #E8704F, on cream paper #F3EBDD. Shapes are built from flat ink fills and halftone dot patterns for shading; slight ink mis-registration at the edges; visible paper grain; matte finish. NO outlines, NO smooth gradients (only halftone fades), NO glossy highlights, NO 3D rendering, NO photographic realism, NO airbrushing. Naturalistic anatomy and proportions. No text, letters, numbers, logos, watermark, frame or border.

SUBJECT: An animation sprite sheet of the same harbour porpoise (Phocoena phocoena) as in the attached portrait; copy its design, proportions, colours and markings exactly. The image is 16:9 and divided into a grid of 3 columns by 2 rows, 6 equal cells, with NO visible lines, borders or gaps between cells. In every cell the animal is drawn at exactly the same scale, in strict side view facing RIGHT, centred, with a clear margin so no part touches the cell edge; the camera never rotates and the animal never turns toward or away from the viewer. The six frames, read left to right and top to bottom, are consecutive steps of one seamless looping animation cycle: fast small tail beats with a short body flex. Frame 6 must flow naturally back into frame 1. Only the parts named above move; everything else stays identical between frames. BACKGROUND: perfectly flat solid chroma green #00FF00, no shadows, no water, no bubbles; do not use green anywhere on the animal.
```

## 20. Вакита (`vaquita`)

### 20A. Портрет → `vaquita_portrait.png`

```
STYLE GUIDE (apply strictly): flat risograph / screen-print illustration. Exactly three spot inks plus paper: deep indigo #1B2A49, sea teal #2F8F9D and warm coral #E8704F, on cream paper #F3EBDD. Shapes are built from flat ink fills and halftone dot patterns for shading; slight ink mis-registration at the edges; visible paper grain; matte finish. NO outlines, NO smooth gradients (only halftone fades), NO glossy highlights, NO 3D rendering, NO photographic realism, NO airbrushing. Naturalistic anatomy and proportions. No text, letters, numbers, logos, watermark, frame or border.

SUBJECT: A square 1:1 hero portrait of a vaquita (Phocoena sinus). Anatomy: the smallest cetacean, a small porpoise: pale grey back and white belly; clear dark-grey rings around both eyes (eye patches); a dark patch on the lips; a short blunt head with no beak; a relatively tall, triangular dorsal fin; relatively large dark flippers; small tail flukes. Pose: shy, quiet swim near the surface. The whole animal is visible with a small margin on every side, nothing cropped, drawn in strict side view facing RIGHT (nose pointing to the right). BACKGROUND: perfectly flat solid chroma green #00FF00 with no gradient, no shadow, no water and no bubbles, so it can be cut out; do not use green anywhere on the animal. If a style reference image is attached, match its inks, halftone and grain exactly.
```

### 20B. Спрайтлист → `vaquita_idle.png` (приложить портрет как референс)

```
STYLE GUIDE (apply strictly): flat risograph / screen-print illustration. Exactly three spot inks plus paper: deep indigo #1B2A49, sea teal #2F8F9D and warm coral #E8704F, on cream paper #F3EBDD. Shapes are built from flat ink fills and halftone dot patterns for shading; slight ink mis-registration at the edges; visible paper grain; matte finish. NO outlines, NO smooth gradients (only halftone fades), NO glossy highlights, NO 3D rendering, NO photographic realism, NO airbrushing. Naturalistic anatomy and proportions. No text, letters, numbers, logos, watermark, frame or border.

SUBJECT: An animation sprite sheet of the same vaquita (Phocoena sinus) as in the attached portrait; copy its design, proportions, colours and markings exactly. The image is 16:9 and divided into a grid of 3 columns by 2 rows, 6 equal cells, with NO visible lines, borders or gaps between cells. In every cell the animal is drawn at exactly the same scale, in strict side view facing RIGHT, centred, with a clear margin so no part touches the cell edge; the camera never rotates and the animal never turns toward or away from the viewer. The six frames, read left to right and top to bottom, are consecutive steps of one seamless looping animation cycle: quick small tail beats, body flexes slightly. Frame 6 must flow naturally back into frame 1. Only the parts named above move; everything else stays identical between frames. BACKGROUND: perfectly flat solid chroma green #00FF00, no shadows, no water, no bubbles; do not use green anywhere on the animal.
```

## 21. Боуто (`boto`)

### 21A. Портрет → `boto_portrait.png`

```
STYLE GUIDE (apply strictly): flat risograph / screen-print illustration. Exactly three spot inks plus paper: deep indigo #1B2A49, sea teal #2F8F9D and warm coral #E8704F, on cream paper #F3EBDD. Shapes are built from flat ink fills and halftone dot patterns for shading; slight ink mis-registration at the edges; visible paper grain; matte finish. NO outlines, NO smooth gradients (only halftone fades), NO glossy highlights, NO 3D rendering, NO photographic realism, NO airbrushing. Naturalistic anatomy and proportions. No text, letters, numbers, logos, watermark, frame or border.

SUBJECT: A square 1:1 hero portrait of a Amazon river dolphin (boto) (Inia geoffrensis). Anatomy: an adult male Amazon river dolphin: pink-grey body (the pink is strongest on the flanks and belly); a long slender beak with sparse stiff bristles on the tip; a rounded forehead melon; small eyes; a flexible neck; a low dorsal ridge instead of a true dorsal fin; very large broad paddle-like flippers; wide tail flukes. Pose: slow, flexible swim with the head slightly turned. The whole animal is visible with a small margin on every side, nothing cropped, drawn in strict side view facing RIGHT (nose pointing to the right). BACKGROUND: perfectly flat solid chroma green #00FF00 with no gradient, no shadow, no water and no bubbles, so it can be cut out; do not use green anywhere on the animal. If a style reference image is attached, match its inks, halftone and grain exactly.
```

### 21B. Спрайтлист → `boto_idle.png` (приложить портрет как референс)

```
STYLE GUIDE (apply strictly): flat risograph / screen-print illustration. Exactly three spot inks plus paper: deep indigo #1B2A49, sea teal #2F8F9D and warm coral #E8704F, on cream paper #F3EBDD. Shapes are built from flat ink fills and halftone dot patterns for shading; slight ink mis-registration at the edges; visible paper grain; matte finish. NO outlines, NO smooth gradients (only halftone fades), NO glossy highlights, NO 3D rendering, NO photographic realism, NO airbrushing. Naturalistic anatomy and proportions. No text, letters, numbers, logos, watermark, frame or border.

SUBJECT: An animation sprite sheet of the same Amazon river dolphin (boto) (Inia geoffrensis) as in the attached portrait; copy its design, proportions, colours and markings exactly. The image is 16:9 and divided into a grid of 3 columns by 2 rows, 6 equal cells, with NO visible lines, borders or gaps between cells. In every cell the animal is drawn at exactly the same scale, in strict side view facing RIGHT, centred, with a clear margin so no part touches the cell edge; the camera never rotates and the animal never turns toward or away from the viewer. The six frames, read left to right and top to bottom, are consecutive steps of one seamless looping animation cycle: slow undulating swim, the large flippers paddle gently, the neck bends a little. Frame 6 must flow naturally back into frame 1. Only the parts named above move; everything else stays identical between frames. BACKGROUND: perfectly flat solid chroma green #00FF00, no shadows, no water, no bubbles; do not use green anywhere on the animal.
```

## 22. Байджи (`baiji`)

### 22A. Портрет → `baiji_portrait.png`

```
STYLE GUIDE (apply strictly): flat risograph / screen-print illustration. Exactly three spot inks plus paper: deep indigo #1B2A49, sea teal #2F8F9D and warm coral #E8704F, on cream paper #F3EBDD. Shapes are built from flat ink fills and halftone dot patterns for shading; slight ink mis-registration at the edges; visible paper grain; matte finish. NO outlines, NO smooth gradients (only halftone fades), NO glossy highlights, NO 3D rendering, NO photographic realism, NO airbrushing. Naturalistic anatomy and proportions. No text, letters, numbers, logos, watermark, frame or border.

SUBJECT: A square 1:1 hero portrait of a baiji (Yangtze river dolphin) (Lipotes vexillifer). Anatomy: a Yangtze river dolphin: pale blue-grey back and white belly; a very long, narrow, slightly upturned beak; a low rounded forehead; very small eyes; a low triangular dorsal fin about two thirds back; broad rounded paddle flippers; broad tail flukes. Pose: gentle, quiet glide. The whole animal is visible with a small margin on every side, nothing cropped, drawn in strict side view facing RIGHT (nose pointing to the right). BACKGROUND: perfectly flat solid chroma green #00FF00 with no gradient, no shadow, no water and no bubbles, so it can be cut out; do not use green anywhere on the animal. If a style reference image is attached, match its inks, halftone and grain exactly.
```

### 22B. Спрайтлист → `baiji_idle.png` (приложить портрет как референс)

```
STYLE GUIDE (apply strictly): flat risograph / screen-print illustration. Exactly three spot inks plus paper: deep indigo #1B2A49, sea teal #2F8F9D and warm coral #E8704F, on cream paper #F3EBDD. Shapes are built from flat ink fills and halftone dot patterns for shading; slight ink mis-registration at the edges; visible paper grain; matte finish. NO outlines, NO smooth gradients (only halftone fades), NO glossy highlights, NO 3D rendering, NO photographic realism, NO airbrushing. Naturalistic anatomy and proportions. No text, letters, numbers, logos, watermark, frame or border.

SUBJECT: An animation sprite sheet of the same baiji (Yangtze river dolphin) (Lipotes vexillifer) as in the attached portrait; copy its design, proportions, colours and markings exactly. The image is 16:9 and divided into a grid of 3 columns by 2 rows, 6 equal cells, with NO visible lines, borders or gaps between cells. In every cell the animal is drawn at exactly the same scale, in strict side view facing RIGHT, centred, with a clear margin so no part touches the cell edge; the camera never rotates and the animal never turns toward or away from the viewer. The six frames, read left to right and top to bottom, are consecutive steps of one seamless looping animation cycle: slow soft tail beats with a slight wave through the body, the long beak steady. Frame 6 must flow naturally back into frame 1. Only the parts named above move; everything else stays identical between frames. BACKGROUND: perfectly flat solid chroma green #00FF00, no shadows, no water, no bubbles; do not use green anywhere on the animal.
```
