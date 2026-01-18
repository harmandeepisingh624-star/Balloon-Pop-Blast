# Super Balloon Pop - Game Design Document

## 1. Game Concept
A fast-paced, kid-friendly arcade game where players tap rising balloons to score points before time runs out. The game features colorful graphics, simple touch controls, and progressive difficulty.

## 2. Target Audience
- Age: 6–15 years
- Platform: Mobile (Android/Web) / Desktop

## 3. Core Mechanics
- **Objective**: Score as many points as possible in 60 seconds.
- **Controls**: Simple tap/click to pop balloons.
- **Lives**: Player starts with 3 lives. Missing a balloon or hitting a "Bomb" balloon reduces lives (Design choice: Black Balloon = -1 Life).
- **Difficulty**: Balloon spawn rate and speed increase every 15 seconds.

## 4. Balloon Types & Scoring
| Balloon Color | Points | Effect | Frequency |
|--------------|--------|--------|-----------|
| **Red** | +10 | None | Common |
| **Blue** | +20 | None | Common |
| **Gold** | +50 | Fast speed | Rare |
| **Black** | -1 Life | Penalizes player | Uncommon |
| **Clock** | +10s | Adds time | Very Rare |

## 5. Screen Flow
1. **Home Screen**
   - Title Logo
   - Play Button
   - Sound Toggle
   - Best Score Display

2. **Game Screen**
   - **HUD**: Score (Left), Timer (Center), Lives (Right)
   - **Play Area**: Balloons spawn from bottom y > 100% to top y < -10%.
   - **Feedback**: Pop animation + Floating text (+10, -1, etc.)

3. **Game Over Screen**
   - Final Score
   - "New High Score!" celebration
   - Play Again Button
   - Home Button

## 6. Assets List
### Graphics
- **Background**: `bg_sky.png` (Blue gradient with clouds)
- **Balloons**:
  - `balloon_red.png`
  - `balloon_blue.png`
  - `balloon_gold.png`
  - `balloon_black.png`
  - `balloon_clock.png`
- **UI Elements**:
  - `btn_play.png`
  - `icon_sound_on.png` / `icon_sound_off.png`
  - `icon_heart.png` (Life indicator)
  - `icon_home.png`
  - `icon_replay.png`

### Audio
- **Music**: `bg_music_loop.mp3` (Upbeat, happy, cartoon style)
- **SFX**:
  - `pop.mp3` (Short popping sound)
  - `game_over.wav`
  - `powerup.wav` (For clock/gold balloon)
  - `damage.wav` (For black balloon/life loss)

## 7. Logic / Algorithms (Pseudo-code)

### Spawning Logic
```
every X seconds:
  type = random()
  if type < 0.6: spawn RED
  else if type < 0.85: spawn BLUE
  else if type < 0.95: spawn BLACK
  else if type < 0.98: spawn GOLD
  else: spawn CLOCK
  
  balloon.x = random(10%, 90% screen_width)
  balloon.speed = base_speed + (game_time * difficulty_multiplier)
```

### Game Loop
```
function update(deltaTime):
  timer -= deltaTime
  if timer <= 0: GameOver()
  
  for each balloon:
    balloon.y -= balloon.speed * deltaTime
    if balloon.y < -height:
      lives -= 1
      remove balloon
      if lives <= 0: GameOver()
```
