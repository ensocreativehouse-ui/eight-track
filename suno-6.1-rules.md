# Suno 6.1 prompt rules

Updated: 20 Dec 2026 (Sydney)

For writing Suno prompts for Zac.
Plain lines, short on purpose.


## 1. What changed in Suno v6.1

Suno released v6.1 and v6.1-wild on 14 Dec 2026.
It is an update to v6, not a new generation.
v6 came out 9 Sep 2026.
v5, v5.5 and older models were retired on 9 Sep 2026.

Official changes:

- Cleaner, crisper sound. Clearer vocals and instruments.
  https://suno.com/blog/v6-1-and-v6-1-wild-crisper-vocals-more-control-and-bigger-exploration
- Better pronunciation across languages.
  https://help.suno.com/en/articles/15140993
- Steadier quality to the end of long songs. (Suno's claim.)
  https://suno.com/blog/v6-1-and-v6-1-wild-crisper-vocals-more-control-and-bigger-exploration
- Follows longer, more detailed prompts better,
  especially directions for one part of a song.
  https://suno.com/blog/v6-1-and-v6-1-wild-crisper-vocals-more-control-and-bigger-exploration
- Follows instructions in square brackets better.
  Suno calls these "production cues".
  https://suno.com/blog/v6-1-and-v6-1-wild-crisper-vocals-more-control-and-bigger-exploration
- Better duets. The two voices come in where they should.
  https://help.suno.com/en/articles/15140993
- Better MIDI following, if a melody or score file is uploaded.
  https://suno.com/blog/v6-1-and-v6-1-wild-crisper-vocals-more-control-and-bigger-exploration
- Cleaner stems, less bleed between vocals and instruments.
  https://suno.com/release-notes
- v6.1-wild: same fixes, but more varied melodies each take.
  Better for fringe genres like punk and minimal experimental.
  https://suno.com/blog/v6-1-and-v6-1-wild-crisper-vocals-more-control-and-bigger-exploration
- Paid plans only (Pro, Premier, Platinum). Free stays on v6-mini.
  https://suno.com/v6.1
- Same cost: 10 credits for two songs.
  https://suno.com/v6.1
- v6 and v6-wild stay in the model picker.
  https://help.suno.com/en/articles/15140993

What did NOT change (no source says it did):

- No announced change to the Styles, Lyrics or Exclude fields.
  https://music2prompt.app/blog/suno-v6-1-prompt-guide/
- No announced change to character limits.
  https://music2prompt.app/blog/suno-v6-character-limits/
- No official list or syntax for bracket cues.
  https://music2prompt.app/blog/suno-v6-1-prompt-guide/
- No published test numbers for the quality claims.
  https://www.aimusicpreneur.com/ai-tools-news/suno-v6-1-vs-suno-v6-comparison/


## 2. Uncertain or disputed

- End-of-song quality.
  Some reviewers still hear muddy or low quality audio
  in the back half of some v6.1 songs.
  One review: "almost every second generation" had a problem.
  https://www.incpak.com/ai/suno-v6-1-review/
  Another tester saw no clear late-song drop on one song.
  https://jackrighteous.com/blogs/guides-using-suno-ai-music-creation/suno-v6-1-vs-v6-1-wild
  Tip: always listen to the last 30 seconds.
  https://suno.ing/blog/suno-v6-1-wild-model-guide/

- Stems.
  One hands-on test: vocal and drum stems are cleaner,
  bass and guitar stems are still weak.
  https://www.aimusicpreneur.com/ai-tools-news/suno-v6-1-vs-suno-v6-comparison/

- "mono mode advanced".
  No public Suno page, guide or X post uses this name.
  It is Zac's own name for the mode he uses.
  Keep his rule for it.

- Exclude field missing on some screens.
  One free-account test (v6-mini) saw no Exclude Styles field
  in Advanced options.
  https://music2prompt.app/blog/suno-v6-character-limits/
  This may be the same thing as Zac's "mono mode advanced".
  Not confirmed.

- Bracket cue syntax.
  Guides differ: [Chorus: cue] and [Chorus - cue] are both used.
  Zac's way is [Section, cue]. Keep it.
  https://music2prompt.app/blog/suno-v6-1-prompt-guide/
  https://roo.beehiiv.com/p/suno-production-cues


## 3. Core rules (Zac's, still valid)

1. Never put artist or song names in Suno boxes.
   Describe the sound in words instead.

2. Never live sounds.
   Exclude box always includes:
   live performance, live recording, crowd noise, applause, concert, audience

3. If there is no exclude field, steer with the style box.
   Add "studio mix" to the style box.
   Use section tags to keep sounds out.

4. Mono mode advanced has no exclusions field.
   Steer with the style box and section tags.
   Always give the full lyrics, not swap-in pieces.

5. Full output every time:
   - Title
   - Style box
   - Full lyrics box
   - Exclude box
   (Leave out the Exclude box only in mono mode advanced.)

6. Write original lyrics only.

7. No obvious food or flavour metaphors.

8. Sexy songs stay at innuendo.


## 4. Box limits

Suno publishes no limits. These come from people measuring the page.

- Style box: 1,000 characters.
  Text past 1,000 is cut with no warning.
  Put the most important tags first.
  https://music2prompt.app/blog/suno-v6-character-limits/

- Lyrics box: 5,000 characters, section tags included.
  https://hookgenius.app/learn/suno-character-limits/
  https://apmonster.ai/guides/suno/

- Exclude box: 1,000 characters.
  https://hookgenius.app/learn/suno-character-limits/

- Title: the page does not enforce a limit on v6.
  The old 80 limit was for v4 and older.
  https://hookgenius.app/learn/suno-character-limits/
  Change: keep titles under 80 anyway, to be safe.
  It is a habit, not a hard limit.

- v6.1: no announced limit change. Not re-tested on v6.1 yet.
  https://music2prompt.app/blog/suno-v6-character-limits/

- Check counts before delivering.


## 5. Style box

- Start with the genre or era, then BPM, then key.
- Then drums, bass, melody, instruments, vocal, mix.
- Name the vocal: gender, depth, age, tone, pace, delivery.
- Short comma list or short sentences.
- Put the key tags first, in case the end gets cut.
- Detailed prompts are worth it now.
  v6.1 follows long, detailed prompts better.
  https://suno.com/blog/v6-1-and-v6-1-wild-crisper-vocals-more-control-and-bigger-exploration
- Too many tags can average out into a generic sound.
  Keep it ordered and clear.
  https://music2prompt.app/blog/suno-v6-character-limits/
- No artist or song names.
- Instrumental: add "instrumental" as the last tag.
  Leave the lyrics box empty, or use only bracket tags.
  https://music2prompt.app/blog/suno-instrumental-prompt/
- Wordless voice on purpose: write "vocal chops" or "wordless vocalise".
  Do not exclude "vocals" then.
  https://music2prompt.app/blog/suno-instrumental-prompt/


## 6. Brackets and round brackets in the lyrics box

- Square brackets = instructions. They are not sung.
- Put each bracket tag on its own line.
- Voice and MC cues go in square brackets on their own line.
- Round brackets get sung as backing vocals or ad-libs.
  Use them only for ad-libs, chops and sung backing.
  Guides also report that instructions in round brackets can get sung.
  https://roo.beehiiv.com/p/suno-production-cues

v6.1 follows bracket cues better than any earlier model.
So use cues for the moments that matter.
https://suno.com/blog/v6-1-and-v6-1-wild-crisper-vocals-more-control-and-bigger-exploration

Cue habits (third-party advice, not official):

- One cue per section to start. Too many cues can get ignored.
- Keep cues short. Long cues can get sung.
- One job per cue.
- Make cues agree with the style box.
- Put the cue just before the lines it controls.
  https://roo.beehiiv.com/p/suno-production-cues
  https://suno.ing/blog/suno-v6-1-wild-model-guide/
  https://xiaohu.ai/en/article/suno-v6-1/

Cues are directions, not guarantees.
https://jackrighteous.com/pages/suno-ai-meta-tags-guide


## 7. Two voices and duets

- Describe the contrast in the style box:
  pitch, age, tone and pace of each voice.
- Mark who sings in the section tags.
  Example: [Verse 1, deep male voice, slow]
  Example: [Verse 2, higher female voice, fast]
- Say where they answer each other:
  [Chorus, both voices, call and response]
- v6.1 duets hand over better when the tags name the singer.
  https://suno.com/blog/v6-1-and-v6-1-wild-crisper-vocals-more-control-and-bigger-exploration
- Do not exclude either voice in a duet.
  https://music2prompt.app/blog/suno-v6-1-prompt-guide/


## 8. Exclude box

- Lives under Advanced Options.
  https://help.suno.com/en/articles/3161921
- Write plain terms. Not "no vocals".
  https://music2prompt.app/blog/suno-v6-1-prompt-guide/
- Always start with the live-sound list (rule 2).
- Add unwanted genres, instruments or voices for this song.
- No exclude field? Put "studio mix" in the style box
  and steer with section tags.
- A user on X uses Exclude on a remix to protect an instrument
  they like from being changed. Anecdote, not tested.
  https://x.com/i/status/2133290708748370391


## 9. Modes, sliders and settings

Create modes in v6:

- Simple: describe the song in plain words.
- Advanced: separate Lyrics, Styles and options.
- Sounds: make one-shots and loops, with BPM and key for loops.
  https://jackrighteous.com/blogs/guides-using-suno-ai-music-creation/inside-suno-v6-create-simple-advanced-sounds-guide
  https://suno.com/release-notes/make-loops-and-samples-from-scratch-with-sounds

Sliders and options:

- Variety: how far Suno moves from your style prompt.
  Set it to 0 for full control.
  https://help.suno.com/en/articles/13924481
- Weirdness: Safe to Chaos. 50% is normal.
  https://help.suno.com/en/articles/6141377
- Style Influence: Loose to Strong.
  https://help.suno.com/en/articles/6141377
- Audio Influence: how much an uploaded audio pulls the result.
  https://help.suno.com/en/articles/6141377
- Max Mode: costs more credits.
  For songs over two minutes, covers, style transfers,
  and steadier vocals and style through the song.
  https://help.suno.com/en/articles/13924481
- Vocal Gender: picks one gender. Leave unset for duets.
  https://music2prompt.app/blog/suno-v6-1-prompt-guide/
- Duration: can set the song length.
  https://jackrighteous.com/blogs/guides-using-suno-ai-music-creation/inside-suno-v6-create-simple-advanced-sounds-guide

Suggested defaults for Zac's tracks:

- v6.1, Variety 0, when the song must follow the plan.
- v6.1-wild for finding new melodies.
- Max Mode for long tracks or covers.

Model relay idea (third party):
Use v6.1-wild to find ideas, then v6.1 to polish.
https://xiaohu.ai/en/article/suno-v6-1/


## 10. Voices, personas, samples and starting points

- Personas moved into the Voices menu. Style Personas still exist.
  https://help.suno.com/en/articles/11362433
- Voices lets you sing in your own recorded voice.
  https://aimusicdaily.com/how-to-sing-on-your-suno-songs
- Start from text, audio, images or video.
  https://suno.com/v6.1
- Hum a melody, record a riff, or sing a verse from a phone,
  then build a full song around it.
  https://suno.com/v6.1
- Audio upload: record in or upload a file.
  Free up to 60 seconds, Pro/Premier up to 8 minutes (2025 help page).
  https://help.suno.com/en/articles/6141569
- MIDI upload in Simple mode, desktop web, paid plans.
  The MIDI gives the notes. The prompt gives the sound.
  https://help.suno.com/en/articles/14594177
- v6 can sample a part of a song and build a beat around it.
  https://help.suno.com/en/articles/13924481


## 11. Editing after the song

- Plain-language edit: change one section, one lyric,
  or the genre of the chorus, without redoing the rest.
  https://suno.com/v6.1
- Edit Lyrics (7 Dec 2026): a new version with new words,
  made to keep melody, vocals and arrangement.
  Other parts may still change a little.
  https://suno.com/release-notes
  https://help.suno.com/en/articles/15021953
- Stems: cleaner on v6.1. Good for Studio or a DAW.
  https://suno.com/release-notes
- Studio: clip pitch, loop, reverse, timestretch.
  https://suno.com/release-notes


## 12. BPM and key

- v6 test (third party, 12 instrumentals):
  11 of 12 within 3 BPM of the request.
  Key matched on 7 of 12. Check the key by ear.
  https://weraveyou.com/2026/11/suno-v6-house-techno-dnb-trance-tempo-test/
- No v6.1 BPM or key test found.
- Put BPM and key in the style box.
- Keep tempo tags in the lyrics box matching the style box.


## 13. Zac's creative techniques

Put whole-song traits in the style box.
Put moment-by-moment moves in bracket cues.
v6.1 follows both better.

Style box traits:

- mono low end below 120 Hz
- clear mids
- bright saturated highs
- hard-panned percussion and fx
- wide sides
- studio mix
- polished studio master

Moment cues (in the lyrics box):

- Before a big drop: the mix collapses into mono.
  [Build, mix narrowing into a mono vortex tunnel]
- On the drop: the stereo explodes wide.
  [Drop, impact, stereo exploding wide]
- Call and response one-shots.
  [Groove, call and response one-shots left and right]
- Evolving fx that change every 8 bars.
- Deadpan vocals, described in style and tags.

Talking vocoder bass:

- Describe it in the style box and in bracket tags.
- Do not write vowel sounds as lyric lines,
  or Suno may sing them.
- Example tag: [Groove, vocoder talking bass, vowel sweeps, breathy]


## 14. Workflow order for Eight Track

Zac builds tracks in layers. Suggested order:

1. Samples: phone recording, upload, hummed hook, or a sliced part.
2. Drums, bass and percussion.
3. Melody: hooks, riffs, motifs, chord progression.
4. Melody details: main melody, counter melody,
   inverted melody, inverted counter melody.
5. Call and response, inverted call and response.
6. Tension and dissonance.
7. Instruments and performance types,
   genre-suggested but not locked.
8. Vocals and voices.
9. Arrangement, transitions, fx,
   including the mono vortex before the drop.
10. Mix and mastering.

(Order is from Zac's description. Steps 4 to 10 are to be confirmed with him.)


## 15. Quick checklist before sending

- Title set. No artist or song names anywhere.
- Style box under 1,000 characters.
- Lyrics under 5,000 characters.
- Exclude under 1,000, with the live-sound list.
- Mono mode advanced? No Exclude box. "studio mix" in style.
- Cues in square brackets, on their own lines, short.
- Round brackets only for sung ad-libs or chops.
- Two voices? Contrast described in style and tags.
- Full lyrics given, not fragments.
- Original lyrics. No food metaphors.
