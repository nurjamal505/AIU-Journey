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
- `src/components/JourneyScene.tsx`: retained 3D MVP component; the current dashboard uses the new 2D map.

## Important limitations

This is an academic prototype, not a student information system. The Student ID check is a local demo lookup, not authentication. Academic information is only as accurate as the supplied demo data. The campus illustration is a stylized prototype map and is not a surveyed or official campus map. No real records are fetched or changed.
