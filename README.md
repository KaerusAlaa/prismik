<div align="center">

<img src="icon-192.png" width="96" alt="Prismik icon">

# Prismik

**Clear rows to attack. Match colours to earn powers. Build your own bosses.**

A fast falling-block versus game for your phone. No account, no forced ads, no pay-to-win.

### [▶ Play now](https://kaerusalaa.github.io/prismik/)

<img src="docs/menu.png" width="15.5%" alt="Main menu"> <img src="docs/duel.png" width="15.5%" alt="A versus match"> <img src="docs/watch.png" width="15.5%" alt="Watching a friend's duel live"> <img src="docs/workshop.png" width="15.5%" alt="The Workshop, where you build and share bosses"> <img src="docs/story.png" width="15.5%" alt="A Story fight"> <img src="docs/rush.png" width="15.5%" alt="Bot Rush, a wall of 101 bots to beat">

</div>

## How it works

- **Fill a row** and it vanishes, sending grey cubes to your opponent.
- **Line up 4 cubes of the same colour** in that row to earn 1 point of that colour.
- **Fill a gauge** to unlock its power, and use it whenever you like.
- **Reach the top** of your board and you lose.

| Power | Colour | Effect in a duel |
| --- | --- | --- |
| Freeze | Blue | Your opponent can't do anything for 2 seconds |
| Volley | Red | 10 grey cubes drop on their board |
| Heal | Green | Your 4 bottom rows disappear |
| Fog | Pink | They can't see their board for 4 seconds |
| **Star** | All 4 gauges full | Your board is wiped, and 6 or more rows rise under theirs |

## Game modes

- **Story**: pick your path, fight rivals and bosses, collect relics and items.
- **Co-op Story**: two boards, one boss. Your run is saved at every floor, one save per friend, so you can stop any time and pick it up together later.
- **Speedrun**: the same course for everyone, with a new one every Monday.
- **With friends**: online duels. Swap 5-letter codes once and you're set. A short network cut only pauses the match, and an invitation never interrupts a game: it shows up when your friend is done. Your win rate against each friend is in the list.
- **Watch a friend**: tap the eye next to their name to follow their game live, duel or solo. Pick your champion, bet 10 prismors on them (friend duels, five times a day) and send reactions. The players only see a small eye that takes the colour of the crowd.
- **The Workshop**: make your own boss, then dare your friends to beat it.
- **Bot Rush**: 101 bots in a row, each a little stronger than the last. Same rules as a duel, nothing carries over, and your progress is saved. Every win in a row feeds your flame, one loss puts it out.
- **Versus a bot**: five levels, from Super Easy to Impossible.
- **Daily challenge**: 2 minutes, one score, and the same pieces for everyone that day. Here, powers give you time or points, and the Star is worth 3,000.

Three daily goals also earn you 10 prismors each, the in-game currency you spend in the shop.

## The Workshop

1. **Draw it**: pixel by pixel, from a photo (the background is removed for you), or start from a random monster.
2. **Give it a fight**: up to 8 attacks played in order, a power, a rage phase, its own voice and scenery. The game plays the fight by itself to rate how hard it is.
3. **Share it**: send it to a friend inside the game, even while they are offline, or as a message, a code or a picture card. No account needed. When they beat it, they can tell you how long it took them.

There is also a new boss every day, 8 ready-made bosses to fight, and the Tower, where you face them all in a row.

## Controls

| Action | Touch | Keyboard |
| --- | --- | --- |
| Move | Slide | Left and right arrows |
| Rotate | Tap anywhere | Up arrow |
| Hard drop | Flick down | Space |
| Reserve | Swipe up | C |
| Powers | Tap the gauge | 1 to 5 |

## Install on iPhone

1. Open the [game link](https://kaerusalaa.github.io/prismik/) in Safari.
2. Tap **Share**, then **Add to Home Screen**.

## Install on Android

1. Download **[Prismik.apk](https://github.com/KaerusAlaa/prismik/raw/main/Prismik.apk)** (1.5 MB, Android 7 or later).
2. Open the file. If Android asks, allow your browser to install apps, then go back.
3. Tap **Install**.

Prismik is not on the Play Store, so Android may show a warning before installing it. You only need to do this once: the app then updates itself.

## Install on PC or Mac

1. Open the [game link](https://kaerusalaa.github.io/prismik/) in Chrome or Edge.
2. Click the **install icon** at the right end of the address bar, then **Install**.

The game gets its own window and icon, and plays with the keyboard. On a Mac with Safari, use **File**, then **Add to Dock**. You can also just play in the browser, with nothing to install.

## Good to know

After the first visit, the solo modes also work offline. The game updates itself when you are online. Versions 4.4 and later can play together, and resuming a co-op run needs 4.6 or later on both phones.

## Under the hood

Plain JavaScript and canvas, with no framework or game engine. Graphics, music and sound effects are generated in code. The game is in English and French and follows your phone's language.

This repository holds the built web version:

- `index.html` is the whole game.
- `oeil.js` finds the subject in a photo for the Workshop. It only loads the first time you pick a photo, runs on your phone, and never sends the picture anywhere.
- `sw.js` and `sw2.js` keep a copy of the game on your device, so it opens offline and never falls back to an older version.
- `Prismik.apk` is the Android app.
- `version.json` lets the Android app update itself.

Third-party parts: [U²-Net](https://github.com/xuebinqin/U-2-Net) small model (Apache 2.0), [PeerJS](https://peerjs.com/) (MIT), and the Unbounded and Rubik fonts (SIL OFL). Their licences are in [`licenses`](licenses).
