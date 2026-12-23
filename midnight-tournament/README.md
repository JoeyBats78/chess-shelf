# The Midnight Tournament

A self-contained 3D scene: an empty tournament hall on a winter night. Nothing here is used by the Chess Shelf app.

- **Watch:** the camera tours the hall by itself.
- **Walk:** WASD or arrows (Shift to hurry), drag to look, scroll to zoom. On a phone, drag on the left to walk and on the right to look.
- **Sit:** click a chair or a window seat, or press E beside one. Leave it alone for a minute and the tour resumes.
- The board by the window plays Morphy's Opera Game (Paris, 1858), and the board on the stage follows it.

`index.html`, `scene.js` and `data/gi.bin` are all the page needs. To change it, edit `src/`, then:

    npm install
    npm run games   # check every position on every table is legal
    npm run bake    # only after changing layout or lights: re-bake the bounced light
    npm run build   # writes scene.js

`?q=0`, `?q=1` or `?q=2` forces low, medium or high quality.
