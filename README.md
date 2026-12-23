# Moshle

Name the song in six tries. A Heardle-style game for nu metal, punk, post-hardcore, metalcore and hardcore, with 461 songs.

**[Play Moshle](https://alxvent.github.io/Moshle/)**

You hear one second of the song first. Every miss or skip unlocks more: 2, 4, 7, 11, then 16 seconds. Daily gives everyone the same song each day. Endless keeps going, and can be limited to one scene.

## Changing the songs

1. Edit `source/songs.txt`. Each line is one song: `scene|band|title|year|Apple track number|Deezer track number|seconds to skip`. The scene is `nu`, `punk`, `emo`, `core` or `hc`. Only the first four parts are required.
2. In the `source` folder, run `node build.js`. This rebuilds `index.html`.

Adding or removing songs changes which song falls on which day.

## Credits

Clips are official 30-second previews streamed live from Deezer, with Apple Music as backup. No audio is stored here. Moshle is a fan project and is not affiliated with Deezer, Apple, Heardle or any of the bands. Fonts are Protest Guerrilla, Permanent Marker and Barlow Semi Condensed, served by Google Fonts.
