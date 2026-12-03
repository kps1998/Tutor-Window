# Tutor Window

## Lesson planner

[Open the lesson planner](app/src/main/assets/lesson.html) in a modern browser. Add between two and eight people, choose each person's local date and time zone, and compare full-length lesson slots. Mark a window as ending the next day when it spans midnight. Each suggested time shows in all entered time zones. Download an iCalendar event or copy the calendar text.

The planner uses the browser's time-zone database. If a time occurs twice or does not exist during a daylight-saving transition, it asks you to choose an unambiguous endpoint. It supports one availability window per person. It exports an event you can import and share manually. No account, calendar credentials, tutor marketplace or booking service is required. Run `node overlap.test.cjs` to check the conversion and calendar file.

## Original catalog demonstration

Find a tutor whose weekly schedule covers an **entire** requested session. Filter by subject, start time, length, hourly budget and venue, then keep a device-local shortlist. The Android app and the offline browser demo use the same interface and matching code.

![Full-session tutor matches and a saved shortlist](docs/preview.png)

## Try the directory

Open [the browser entry point](app/src/main/assets/index.html) from a checkout. Select Mathematics, Monday, 16:30, 60 minutes, Online and a €30 budget. Ines Soto and Mira Patel qualify, sorted by hourly price. Move the start to 17:01 and only Ines still covers the full hour. Saved tutors remain accessible when a filter hides their cards. Browser storage availability determines whether the shortlist survives reopening.

## Build Android

Use JDK 17, Gradle 8.9 and Android SDK Platform 35. From the repository root:

```sh
gradle assembleDebug
adb install -r app/build/outputs/apk/debug/app-debug.apk
```

The Android activity loads bundled assets into a WebView. Network loads are blocked and the manifest requests no network or location permissions. The eight fictional profiles use a single school timezone. A match is an availability estimate from a recurring weekly schedule. Booking, payments and live schedules would require a backend.

## Match rule and tests

A slot qualifies when its start is at or before the request and the requested end is at or before the slot end. Equal boundaries count. A one-minute overrun disqualifies the slot. Ties on price are ordered by name.

Run `node test.cjs` with Node 22. CI assembles the APK and runs an instrumentation test on an API 35 emulator. The test opens the actual bundled WebView, changes the session start by one minute, saves the remaining tutor, recreates the activity and checks that the shortlist persists. With a connected device or emulator, run `gradle connectedDebugAndroidTest`. The matcher lives in [match.js](app/src/main/assets/match.js) and can be used independently of Android.

## Origin

An independent, AI-assisted project inspired by the tutor-discovery problem from an earlier Android training project. This implementation uses newly written source and fictional data. It does not depend on the training app's assets, cloud project or API keys.
