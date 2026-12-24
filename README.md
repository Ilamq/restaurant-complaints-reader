# Restaurant Complaints: interactive lesson

A2 Advanced, Unit 4, Lesson 2. A responsive slide reader with 17 slides and activities.

Stack: React, plain CSS, Vite.

## Run

bash
npm install
npm run dev
npm run build

## Structure

src/data/lesson.js all lesson content
src/activities/ one component per slide type, registered in index.js
src/components/ reader shell, navigation state, dialogue, speech
public/img/ images taken from the lesson deck

## Design decisions

- **Content separate from UI.** A new lesson is a new data file.
- **One component for matching and group sort** (`SortBoard`). Matching is a sort with one item per group.
- **Games built natively** instead of embedding third-party games, for consistent design and mobile behaviour.
- **Tap and drag.** Cards work by tap, keyboard or drag and drop.
- **Progress is kept** while moving between slides. The current slide is in the URL; the writing draft is saved in the browser.
- Audio: uses the browser's speech synthesis, so voices differ between devices.

## Features

Dark reader layout with a slide list, matching the reference page. A restaurant-style bill on the last slide sums up activity scores, and vocabulary slides have a self-test mode. Previous and Next, slide list, arrow keys, swipe, full screen, progress bar, answer checking and reset.
