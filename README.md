# Chess Shelf

A mobile-first chess library: read chess books (PDF, EPUB, TXT, HTML, Markdown, DOCX, CBZ), follow the games
on a built-in board, track progress on a 3D bookshelf, browse recommended books by rank, import PGNs.

Run locally: `python3 -m http.server` in this folder and open http://localhost:8000 (on a phone: "Add to Home Screen").
Libraries load from jsDelivr, with a fallback to `vendor/` when offline. Data stays in the browser (IndexedDB);
use More → Download backup to move progress and games.

Files: index.html (shell + loader), app.js (app), board.js (board, notation finder, PGN), data.js (book list),
app.css, pieces.css (cburnett pieces, CC BY-SA 3.0).

## Stockfish
Game analysis uses Stockfish 19 (single-threaded "lite" WebAssembly build from stockfish.js),
in `vendor/stockfish.js` and `vendor/stockfish.wasm`. Stockfish is free software under the GNU GPL v3:
see `vendor/STOCKFISH-COPYING.txt`. Source: https://github.com/official-stockfish/Stockfish and
https://github.com/nmrugg/stockfish.js. If the vendor files are missing, the app loads the same build from jsDelivr.

## Look, notes and chess.com

- **Themes** (More → Look): The Study (wood, brass, serif headings), Night, Vice City, Classic, Forest and Light, each in one tap with a live preview. Each theme remembers its own background and tiles (`skin`, `looks`, synced). A board, piece set or profile card you pick yourself stays the same whatever theme, background or tiles you choose. The look from before v53 is under Classic.
- Fonts (Figtree, Young Serif, Barlow Condensed, Yellowtail; SIL Open Font License) are in `fonts/`, so nothing loads from outside.
- **More**: your profile with rank, rating and streak, then **Edit profile** (username, picture, card, chess.com), **Account settings** (everything else), and adding books, games and notes.
- **Tiles** can be solid or liquid glass (`tiles.g`). On phones the tab bar is a floating pill.
- **Defaults** (nothing chosen): Old Library at 80% strength with the moving background on, liquid glass tiles (darkness 0%, opacity 85%), theme-coloured buttons, green board, Classic pieces, Soft and Chime sounds, walnut shelf.
- **Buttons** (Look): own colour for the tab buttons (`btns.p`) and the main buttons (`btns.b`), for all tabs or one. The text colour on them is chosen for contrast.
- **Covers**: hold a book without a cover picture and let go to design one: words, colour, 12 designs, letters, or a photo. Kept as `cv` and `color` on the book and synced. Opening and Famous games covers are designed the same way (hold one), kept in `settings.ocv`.
- **Reader**: EPUB, HTML and text are laid out in pages. Tap the sides or swipe to turn, tap the middle for the bars. The place is kept as the first letter on the page (`pos.off`), so it survives another size, font or screen. Progress and time left count real text length. **Aa** has page colour, size, font, spacing and brightness. Any number of bookmarks (`marks`, synced). Read aloud uses the device's own voice and reads chess moves as words. Select a word for **Look up**: chess terms from the app, the rest from WordNet 3.1 in `dict/words.txt` (licence beside it), offline.
- **Home** has a Continue card for the book, opening course, famous game or puzzle theme you were on last, and finished plan sections fold away. **Openings** are book covers. Moves, notes and reviews follow under the board on the same page, and Stockfish sits above it. A first-try solve glows green, and a new rank gets its own screen.
- **Points** show how much you have studied: reading, puzzles, opening lines and chapters, famous games, mates, drills, streaks, game reviews, and new chess.com rapid and bullet games fetched with Refresh all earn them. Your total sits on the profile card and in More; tap it to see where it came from. Points are separate from your rank, which follows your chess.com rating, and they sync with the rest.
- **Shelf decorations** (Look, or Shelf options): a lamp, a marble knight, a chess clock, a cat and more. Pick some, then drag them where you want them; each takes a book's place, the books move around it, and it slides freely along the wood in the room it has. Drop one beside another and the two share a place. On the Shelf, hold one to move it or tap it to arrange them all.

- **More** tab: add books, games and notes, and every setting: name, picture, profile card, chess.com, look, tiles, puzzles, sync and backup.
- **Cozy themes** (More → Account settings → Themes and colours): Fireside Cabin, Rainy Window, Autumn Porch, Snowed In, Old Library, Candlelight, Campfire, Coffee House, Cottage Garden, Night Train and Wizard’s Tower. Each has its own scene, buttons, board and shelf wood. The gentle movement stops while a puzzle, board, book or sheet is open, and **Moving background** turns it off.
- **Account** (More → Account settings): optional. Log in with email and password and your shelf is the same on every device; the app still works offline and without an account. Accounts run on Supabase: one private row per account (`shelves`, set up in `supabase/setup.sql`), readable only by its owner. The key in `app.js` (`SB`) is the public one. Never add the secret or `service_role` key to this repository. Sync through a GitHub gist still works for people who already use it. Book files stay on each device.
- **Profile card** (More → Look → Profile card): any background colour with its opacity, and ten designs drawn in the app (rank shield, lightning, rain, chessboard, back rank, knight, night sky, crown, fire, score sheet) with their own strength, plus four Vice City cards. The green line along the bottom shows how close the next rank is; tap it to update your rating. Kept as `pcard` and synced.
- **Background** (More → Look → Background): a colour and one of 16 designs behind the pages, drawn in the app for the window's size; four Vice City scenes can match the buttons and tiles. Set it for all tabs or for one tab. Boards, puzzles and books take the colour only. Kept as `bg` (`bg.t` for single tabs) and synced.
- **Tiles** (More → Look → Tiles): colour, darkness and opacity of every tile in the app. Text switches between light and dark to stay readable. For all tabs or one tab. Kept as `tiles` and synced.
- **Board, pieces and sounds** (More → Look): dark, light or match-your-device (Classic theme); 10 board colours or the theme's own; 7 piece styles; move sounds in 6 styles (Wood, Soft, Piano, Retro, Arcade, Futuristic) and 7 checkmate sounds (Chime, Fanfare, Piano, Retro, Arcade, Futuristic, Boom). Wood, Soft, Chime and Fanfare are synthesised; the others are the free Lichess sound sets by Enigmahack (AGPLv3+, see `sounds/README.txt`).
- **Notes and highlights**: select text in a PDF, EPUB, HTML, DOCX or text book to highlight it in one of four colours or attach a note. The Notes button in the reader lists every note and jumps to it; you can also add a note to a whole page (works for CBZ scans too). Notes are saved with the book, so they are included in backups and sync.
- **chess.com**: link your username in More; refresh your rating or unlink there. Games come in with both players' names, ratings and clocks (`g.clk`, seconds left after each move, from the PGN's `[%clk]`), shown above and below the board, which is turned to your side. Your rating keeps the rank bar up to date (confetti when you move up a rank) and your latest games are imported into Games, ready for a Stockfish review. Only the public chess.com API is used; no password. It is checked when the app opens, at most every 3 hours.
- **Guess the move**: open any game and tap *Guess the move*. Stockfish finds the critical moments (mistakes and blunders, up to the ten biggest) where White, Black or either side missed the best move, and you find it. A move that is just as good counts too. A game without a review is reviewed first.
- **Game review**: tap Blunder, Mistake or any other name, or its White or Black count, to see that move on the board; tap again for the next one.
- **PGN comments and variations** are kept: comments show under the board, variations can be stepped into, and Copy PGN writes them back out.

- **Daily tactics** (Training plan, every rank): 30 minutes of puzzles, starting again at midnight. Time on puzzles in the app fills it in (not openings or endgame drills); tap the checkbox to add minutes from another site or set the day's total. The seconds are kept in the day's activity as `puz`. Under it, **Puzzle Rush**: type in the day's highest score, from the app or another site; your best is shown next to it.
- **Custom tasks** (Training plan): set a goal in minutes, games, puzzles and so on, or pick *target score* in the Goal list to aim for a score, like 30 on Puzzle Rush. Tap + on the task to log progress or record a score; for a target score your best is kept and the task completes when it reaches the target.

## Ranks

Books and training plans are grouped into 23 ranks set by your chess.com rapid rating. Rank 1 is 0-500, then one rank per 100 points up to Rank 17 (2000-2100), then steps of 90: Rank 18 2100-2190, Rank 19 2190-2280, Rank 20 2280-2370, Rank 21 2370-2460, Rank 22 2460-2550 and Rank 23 2550+. Each rank uses the book list of the matching row of the cohort table. Covers you upload show next to the books in your training plan.

## Streaks, goals and progress

- **Study streak**: the flame next to your name counts the days you studied (at least a minute of reading, games or a logged task). Miss one day and the streak freezes (blue snowflake); miss two days in a row and it starts again. Tap it for your last 14 days and best streak.
- **Weekly goal** (Activity tab): minutes to study Monday to Sunday, with a bar per day.
- **Rating history** (Activity tab): a line of your chess.com rating, built from ratings the app has seen and the ratings in your imported chess.com games (same time control as Settings). Gold markers show when you finished each book. Tap the line for a date; a table view is included.

## Puzzles

Train opens with your **puzzle rating**. It starts near your rank and moves after every rated puzzle, Glicko-style. Under it: your **first-try streak** (puzzles solved first try in a row, with your best), a sparkline, **Start rated puzzles** and a difficulty switch (**Easier / Normal / Harder**, 200 points either way). Every new hundred in your rating gets confetti.

- **Rated puzzles**: your opponent's move plays first, then you find the best reply and the rest of the line. Only a first-try solve counts; a miss costs rating once. Themes show after you solve. **Show hint** circles the piece to move (press again for the move itself) and, like **Show solution**, means the puzzle no longer counts as a first-try solve. Above the buttons, the moves of the game that led to the puzzle (from the Lichess puzzle API, when online; kept on the device), then your moves as you play. Retry (unrated), Analyse or Next, right under the board. Settings → Puzzles can move you on to the next puzzle automatically after a first-try solve. Tap the star to keep a puzzle in Favourites.
- **Daily puzzle**: the same puzzle all day; finishing it counts toward your study streak.
- **Review misses**: every puzzle you miss comes back the next day, then after 3 and 7 days, until you have solved it cleanly three times. A banner shows when reviews are due.
- **From your reading**: if you've opened a tactics, endgame or opening book recently, Train suggests matching puzzles.

Under More training, **Coordinates** shows a coordinate and you tap that square on an empty board. Choose White or Black and the board turns to that side: 30 seconds, or Survival until three mistakes.

**Famous games** (also under More training) plays through classics move by move, with notes, arrows and marked squares. Side lines sit under the move they replace: tap one to follow it, then **To the game** to return. It opens where you left off. The games so far: The Opera Game (Morphy, Paris 1858) and The Immortal Game (Anderssen, London 1851), with the notes from two Lichess studies ([Opera](https://lichess.org/study/T5MuJ9Eo), [Immortal](https://lichess.org/study/W0FQk4eB)) by [george_mcgeorge](https://lichess.org/@/george_mcgeorge); the text is the author's, not covered by this project's licence. Each game is one file (`famous/<id>.json`) plus an entry in `FAMOUS` in app.js.

**Pre-moves**: in puzzles, Puzzle Rush, endgame drills and opening courses you can choose your next move while the opponent is still to move (tap or drag). It is marked in red and played as soon as it's your turn, if it is legal; tap the board to take it back.

Ways to train:
- **Puzzle Rush**: 3 or 5 minutes, harder as you go, three mistakes end the run. Log a run to any custom task with a target score.
- **Survival**: no clock and one life; each puzzle is about 35 points harder.
- **Themes**: forks, pins, mates, endgames, openings and more, with your solve rate per theme.
- **Mate trainer**: 37 chapters, one for each mate, with **Learn the mate** and **Practise this mate** in every chapter. Find the mate on the board, with the author's arrows, marked squares and comments, then use **Practise this mate** at the bottom of the chapter: puzzles from real games that end in the same mate, easy ones first and unrated. A chapter gets its checkmark once you've learned the mate and solved all 20 puzzles. The last chapter, **What mate is it?**, shows a position with mate in 1, 2 or 3 (three sections, ten positions a round) and four answers, A to D. Mates that could also be argued for a position are never offered as wrong answers (`quiz` in `famous/mates.json`). The ones you miss go to **Mates you struggle with** at the top of the trainer, and leave it after two right answers in a row. The chapters are from [Checkmate Patterns](https://lichess.org/study/sScZfLgM) by [ChessStudyCreator](https://lichess.org/@/ChessStudyCreator); the moves, arrows and comments are the author's, not covered by this project's licence. The one-paragraph explanations were written for Chess Shelf. Puzzles come from the [Lichess puzzle database](https://database.lichess.org/#puzzles) (CC0), sorted by Lichess's own mate tags or, where there is no tag, by the final position. All of it is in `famous/mates.json`. Mate in 1 to 4 is under **Themes**.
- **Weak spots**: *Your rapid games* lets Stockfish go through your imported rapid games from the last 90 days (10 minutes or longer; no blitz or bullet; older games stay in Games but don't count), newest first, and sorts each tactical moment into **found**, **missed** or **allowed** (your move gave the opponent the tactic). Your three weakest tactics are at the top with a button to practise them, then the rest from weakest to strongest; tap one for the moments in your games. It runs in the background while the app is open, can be paused, and carries on where it stopped. **Refresh** fetches new chess.com games and checks them; the first time, it also imports all your rapid games from the last 90 days. *Your puzzles* is a rated mix of your three weakest puzzle themes.
  - `tactics.js` names the tactic in an engine line. Only a slip that was just made counts, and only when it wins material or mates within three moves; anything it can't name for sure is left out. A tactic is ranked after 5 examples. Results are kept on the game (`g.tac`), so they sync with it.
- **Endgame drills**: 16 drills in four groups (checkmates, pawn endings, queen against pawn, rook endings), played out against Stockfish until you win, promote, stop the pawn or hold the draw. The first time you get the textbook position; replays pick from about 12 others per drill (`DRILL_POS`), sometimes mirrored. Hint shows Stockfish's move. Tutorial plays the method out move by move with notes (`DRILL_TUT` in app.js; lines checked with Stockfish), by itself or step by step.

Your puzzles:
- **Books**: whole books to play through move by move, with the notes and side lines, on the same screen as Famous games. My 60 Memorable Games (59 games from [this Lichess study](https://lichess.org/study/nk2t0m1n); the notes are by the program Fritz, not Fischer's) and Chess Fundamentals by Capablanca (all three parts, [1](https://lichess.org/study/gfZY383j), [2](https://lichess.org/study/CaZ01HLL) and [3](https://lichess.org/study/MLvmSIiK), by frankv53: 80 lessons and 14 games; chapters the study leaves without text have the passage from [the book](https://www.gutenberg.org/ebooks/33870), with its few square names in modern notation). A finished game gets a checkmark, and a resigned game shows how it could have gone on. Each book is one file (`books/<id>.json`) plus an entry in `BOOKG` in app.js. The studies' texts are not covered by this project's licence.
- **Positions you saved** (inside Books): on the analysis board or the reader's board, tap Save as puzzle. The answer is the next moves played, or Stockfish's line; Stockfish also accepts other moves that are just as good.
- **Favourites**, **History** (your last 100 puzzles with ✓/✕ and rating change; tap one to replay it, not rated) and **Puzzle stats** (rating graph with dates and a Week / Month / All switch, streaks, bests and theme strengths).

About 10,600 puzzles from the [Lichess puzzle database](https://database.lichess.org/#puzzles) (CC0) are built in (`puzzles.json`, 1.4 MB), so everything works offline. More → Puzzles can download 50,000 more (`puzzles-xl.json`, about 6.5 MB). They're kept in the browser's storage, work offline too, and can be removed again. Your puzzle profile and saved puzzles sync with your other settings.

### Your mistakes

After a Stockfish review, every blunder you made becomes a puzzle in Train → Your mistakes. Find the better move; Stockfish accepts any move that is about as good as its top choice. Hint and Show the move are there if you're stuck; solved puzzles are remembered and synced.

## Opening trainer

Train → Openings has a **White** and a **Black** button. Each opens the courses for that colour:

- White: **Vienna Gambit** (1.e4 e5 2.Nc3), **London System** (1.d4 and 2.Bf4 against anything), **Hillbilly Attack** (1.e4 c6 2.Bc4), **English Opening** (1.c4 against anything).
- Black: **Scandinavian Defense** (1.e4 d5, with 3…Qd6, 3…Qa5 and 2…Nf6), **Caro-Kann Defense** (1.e4 c6, with 3…c5 against the Advance and 4…Nf6 in the Classical), **Modern Defense** (1…g6 and …Bg7 against anything), **French Defense** (1.e4 e6), **Dutch Defense** (1.d4 f5, also against 1.c4 and 1.Nf3), **Anti-London** (1.d4 Nf6 2.Bf4 c5 with 3…Nd5 and …Qb6), **King’s Indian Defense** (1.d4 Nf6 2.c4 d6, also against 1.Nf3, 1.c4 and White’s sidelines).

The Vienna Gambit starts with two written studies on Lichess: [Levy's Vienna Gambit (Chapter 1)](https://lichess.org/study/yeGHDCrn) by [AsaadNordien](https://lichess.org/@/AsaadNordien) and [Levy's Vienna Gambit (Chapter 2)](https://lichess.org/study/a80uXNLE), the 3…d5 line, by [Chessssly](https://lichess.org/@/Chessssly). Those two chapters keep the authors' introductions, arrows and notes for both sides' moves as you go. Those texts are the authors', not covered by this project's licence. Chapters 3 and 4 (36 more variations) fill the gaps: 2…Nc6 with 3.Bc4, 2…c6, and more replies in the gambit. Their moves come from [Vienna Repertoire](https://lichess.org/study/ePMOV5k4) by [anomality](https://lichess.org/@/anomality), checked with Stockfish (one move, 6.Qxd5 against 2…c6, is the engine's choice); the notes there were written for this app. Chapter 5, Filling the Gaps (22 variations), answers the other replies you're most likely to meet, with moves picked with Stockfish (5…O-O follows the same study) and notes written for this app. In **Learn**, tap **Next** or play the arrow, and **Back** to read a move again.

The French, Dutch, Scandinavian, Anti-London, English and King’s Indian courses each follow one written study on Lichess and keep its notes, arrows and move marks: [French Defense Repertoire](https://lichess.org/study/A4EBp7Ds) by [Mr_Penings](https://lichess.org/@/Mr_Penings) and [The Dutch Defence: Complete Repertoire](https://lichess.org/study/OZVR1FmQ) by [ShreksGonGiveItToYa](https://lichess.org/@/ShreksGonGiveItToYa), [Shreksify](https://lichess.org/@/Shreksify) and [piefaceispurple](https://lichess.org/@/piefaceispurple), with two of its model games annotated by "Fatty" and "Shahid", [The Scandinavian Defence: Complete Repertoire](https://lichess.org/study/xA5kw3DJ) by [Shreksify](https://lichess.org/@/Shreksify), [Anti-London | Crazy Knight Attack](https://lichess.org/study/rxrdqKAi) by [CheckRaiseMate](https://lichess.org/@/CheckRaiseMate), and [English Opening Repertoire](https://lichess.org/study/h4GuSZh3) and [King's Indian Defense Repertoire](https://lichess.org/study/sJVldGJL), both by Mr_Penings. In the last four, moves for your side that the author advises against are in a play-through chapter of their own, so you never drill them; the Anti-London study's five practice chapters repeat its theory chapters, and Drill takes their place. The texts are the authors', not covered by this project's licence. Chapters marked *play through* (themes, middlegame guides and model games) open on a move-by-move board instead of being drilled. A `boards` list in the course file makes such a chapter.

In the other courses the repertoire moves follow the free GothamChess-based studies on Lichess, moves only; where they stop, Stockfish picks among the moves strong players use. Every course starts at move 1: you play the opening's first moves too, and in Black courses the computer opens with White's first move. Once you know those first moves, turn on **Auto-play** on the course page: they're played for you quickly and you start where you have choices. Each course is one JSON file (`openings/<id>.json`) plus an entry in `OPENINGS` in app.js.

- **Complete** means drilled without a slip: a line counts once its latest drill had no mistake and no Show move, and a study or chapter gets its checkmark when all its lines do. Learning a line is not enough, and a later slip takes the checkmark away.
- **Drill**: the whole course (**Drill course**), one chapter (**Drill chapter**) or one study. After a session you're back at the chapter and study you were working on.
- **Chapters and studies**: each chapter is one of the opponent's main answers. Inside, studies are grouped as *Main* (the main line, and the main line with a later branch) and *Side* (the opponent leaves the main line early). Each study has **Learn** (the computer plays the other side, a green arrow shows your move, with a short idea and Stockfish's view) and **Drill** (no arrows; a wrong move is marked and the line comes back tomorrow). Black courses show the board from Black's side.
- **Spaced reviews**: a learned line comes back after 1, 3, 7, 14 and 30 days; a slip sends it back to tomorrow. The top button reviews what's due, or learns the next study.
- **Play at my rating**: the computer answers with the moves players at your rating actually choose, weighted by how often they play them.
- **Explore moves at my rating**: every reply in the position with how often it's played at your rating, how you score, and ? / ?? on replies Stockfish calls mistakes. Drill from any position.
- **Your games**: your chess.com and imported games in that opening with your colour, with the move where you left your line (or where your opponent left the book). With a Stockfish review, your first real mistake in the opening is shown too. Repeated slips are listed with **Drill it**, which puts those lines up for review now.

Move statistics come from rated blitz, rapid and classical games in the [Lichess game database](https://database.lichess.org/) (CC0), 2025-26: about 191,000 games for the Vienna, 150,000 each for the London, Caro-Kann and Modern, 73,000 for the Scandinavian, 17,000 for the rarer Hillbilly, 88,000 for the French, 21,000 for the English, 9,200 for the Dutch and 9,900 for the Anti-London. They are grouped by Lichess rating. Lichess and chess.com use different rating pools, so your chess.com rapid rating is converted to its rough Lichess equivalent first (roughly +500 at 1000, +350 at 1400 and +150 at 2000, after the ChessGoals comparison); the screens show chess.com numbers. You can pick another rating range on the course page. Opening names: [lichess-org/chess-openings](https://github.com/lichess-org/chess-openings) (CC0). Progress is kept in your settings and syncs.

## Search inside books

Shelf → Search looks for a word or phrase in every PDF, EPUB, text, Markdown, HTML and Word book on your shelf. Tap a result to open the book at that page or chapter with the match marked. The text of each book is read once and kept on the device; scanned PDFs without a text layer can't be searched.

## Shelf style

The Shelf has two bookcases. **Library** holds the books you're reading or haven't started; pick the wood: Walnut, Oak, Cherry, Ebony or White birch. **Shelf background** (Look, or Shelf options) puts a faint pattern on the back of the case, tinted by the wood: boards, panels, a chessboard, damask and more, or Plain. **Completed** is where a book moves when you mark it completed, with a plate showing when you finished it. Reading to the last page never completes a book by itself: tap **Mark completed** at the end of the book or on its sheet, and **Mark not completed** to undo it and get your bookmark back.

Sort by recently used, title, progress or **Custom**: hold a book (or drag it with a mouse) and it snaps into the nearest place; with a keyboard, the left and right arrows move the focused book. The order (`shelfOrder`) syncs and is remembered.

## Navigation

The bottom bar holds Home, Shelf, Train and More. Games opens from the button at the top of Train and can show all games, rapid or bullet. The see-through Import book at the end of the shelf adds a book. Train collects Guess the move, Review your last game, the analysis board and your quick notes (kept in backups and sync). Recommended books are under Shelf → Recommended.

## Reading with the board

- **Floating board**: in the reader, the Board button opens the board in its own window over the book. Drag its top bar to move it, drag the corner to resize it (or use the arrow keys on the corner), and tap the sliders button to tuck away the controls and move list (small previous/next arrows stay in the top bar). Its place and size are remembered on each device. The Stockfish button next to the camera shows or hides an evaluation bar, the best line (tap it to play the move) and an arrow for the best move.
- **Scan a diagram**: double-tap a diagram on a book page (PDF, CBZ, or a picture in an EPUB or HTML book) to read it straight onto the board, or tap the camera button on the board to choose a page, a picture or a photo (fit the corners yourself; *Turn picture* for sideways photos). The setup screen then opens to check it: the least certain squares are marked in yellow, *Adjust corners* goes back a step, *Diagram from Black's side* turns it round, and you choose White or Black to move (it guesses from the page text, like "Black to move"). Every check you confirm teaches the scanner that book's piece style. It all runs on your device, offline.

### Piece set licences

Files in `pieces/` hold SVG piece sets from the lichess.org collection:
Classic (cburnett, CC BY-SA 3.0, in `pieces.css`), Merida (Armando Hernandez Marroquin, GPLv2+), Chessnut (Alexis Luengas, Apache 2.0), Fantasy, Celtic and Spatial (Maurizio Monge, MIT), Papercut (Nikolay Anzarov, CC BY 4.0).
