# AIU Journey

A demo-first Next.js prototype for a more personal, story-led university experience. The interface is a responsive 2D kawaii scrapbook with a student-ID entry screen, journey milestones, a clickable illustrated campus map, achievements, memories, sticker collection, profile photo picker and academic summary.

## Run locally

Requirements: Node.js 18.17+ and npm.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Build

```bash
npm run build
```

## Demo

- Student ID: `230142008`
- The demo profile uses the student details and achievements supplied for this academic prototype.
- Other IDs display a friendly not-found message.
- The app does not connect to AIU, MyAlatoo, Supabase or any live student database.

## Interactive prototype features

- Student-ID entry gate and demo lookup.
- Story timeline with selectable milestones.
- 2D illustrated campus map with clickable buildings and place details.
- Achievement collection and academic summary.
- Memory scrapbook and interactive sticker shelf.
- Profile photo selection. The selected image is stored in the current browser's local storage for demonstration only.
- Responsive sidebar and mobile navigation.

## Student photo handling

The profile photo picker currently stores the selected image in the browser on the device where it was selected. It is not uploaded to a server or shared with other students. For a multi-student deployment, add authenticated storage, consent and access controls before handling real student photographs.

## Project structure

- `src/app`: Next.js App Router and global styles.
- `src/components/Dashboard.tsx`: interactive journey interface.
- `src/data/demo.ts`: demo student, milestone, memory and campus-place data.
- `src/components/JourneyWorld.tsx`: full-screen 2D campus adventure, player movement, campus cat friends and decoration tools.

## Important limitations

This is an academic prototype, not a student information system. The Student ID check is a local demo lookup, not authentication. Academic information is only as accurate as the supplied demo data. The campus illustration is a stylized prototype map and is not a surveyed or official campus map. No real records are fetched or changed.


## Full-screen 2D campus adventure

The campus navigation experience is now a full-screen, pastel 2D story world. Students can:
- Move with WASD or arrow keys, or use the on-screen directional controls.
- Click campus buildings to travel to them and reveal location notes.
- Explore a personalized avatar sprite, XP counter and discovery count.
- Enable optional synthesized chime effects with the sound toggle. Sound is off by default and only plays after user interaction.
- Use the responsive controls on touch devices.

The former Three.js campus scene file has been removed from this feature branch and replaced by the 2D world. The 2D campus is an illustrative prototype, not an official campus survey or map.

### Avatar photo

The profile photo picker stores a selected image locally in the current browser. The photo is used as the character portrait in the campus world. It is not uploaded to GitHub or a server. For privacy, use an original portrait without visible student IDs or other documents in the image. A future multi-student version should use secure authenticated image storage and explicit student consent.

## Campus cat friends and playful customization

- Three original illustrated cat characters are placed around the campus.
- Their outfits are inspired by Kyrgyz traditional clothing details, including kalpak-style hats, chapan-inspired coats and embroidered trim. These are playful stylized designs, not museum-accurate costume reproductions.
- Cats greet students in Kyrgyz and English. Visit them to collect bonus XP and give each cat a strawberry treat.
- The toybox lets students place stickers and small decorations around the map. Tap a placed decoration to pick it up again.
- Sound effects are synthesized locally with the Web Audio API, are optional, and only activate after the student enables sound. No external audio files are required.
