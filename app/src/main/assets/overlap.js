"use strict";

const TutorOverlap = (() => {
  const minute = 60000;
  const formatters = new Map();

  function wallMinute(timestamp, zone) {
    if (!formatters.has(zone)) {
      formatters.set(zone, new Intl.DateTimeFormat("en-CA", {
        timeZone: zone, year: "numeric", month: "2-digit", day: "2-digit",
        hour: "2-digit", minute: "2-digit", hourCycle: "h23"
      }));
    }
    const fields = Object.fromEntries(formatters.get(zone).formatToParts(timestamp).map(({type,value}) => [type,value]));
    return Date.UTC(+fields.year,+fields.month-1,+fields.day,+fields.hour,+fields.minute);
  }

  function localToInstant(date, time, zone) {
    if (!/^(20\d{2})-\d{2}-\d{2}$/.test(date) || !/^(?:[01]\d|2[0-3]):[0-5]\d$/.test(time)) {
      throw new Error("Choose a valid date between 2000 and 2099 and a time.");
    }
    const wall = new Date(date + "T" + time + ":00Z").getTime();
    if (!Number.isFinite(wall) || new Date(wall).toISOString().slice(0,10) !== date) {
      throw new Error("Choose a valid calendar date.");
    }

    // Sample offsets on both sides of the target to catch both sides of a DST transition.
    const offsets = new Set();
    for (let hours = -36; hours <= 36; hours += 6) {
      const sample = wall + hours * 60 * minute;
      offsets.add(wallMinute(sample, zone) - sample);
    }
    const matches = [...offsets].map(offset => wall - offset)
      .filter(instant => wallMinute(instant, zone) === wall);
    if (matches.length === 0) throw new Error(time + " does not exist on " + date + " in " + zone + ".");
    if (matches.length > 1) throw new Error(time + " occurs twice on " + date + " in " + zone + ". Choose an unambiguous endpoint.");
    return matches[0];
  }

  function findWindows(windows, duration) {
    if (!Number.isInteger(duration) || duration < 15 || duration > 480) throw new Error("Use a duration from 15 to 480 minutes.");
    if (windows.length < 2 || windows.length > 8) throw new Error("Enter two to eight availability windows.");
    const endpoints = windows.map(({zone,date,from,to,nextDay}) => {
      if (!nextDay && to <= from) throw new Error("End time must be later, or marked as ending the next day.");
      const endDate = nextDay ? new Date(Date.parse(date + "T00:00Z") + 86400000).toISOString().slice(0,10) : date;
      const start = localToInstant(date,from,zone);
      const end = localToInstant(endDate,to,zone);
      if (end <= start || end - start > 26 * 60 * minute) throw new Error("Each window must cover more than zero and at most 26 hours.");
      return [start,end];
    });
    const first = Math.max(...endpoints.map(pair => pair[0]));
    const last = Math.min(...endpoints.map(pair => pair[1]));
    if (first + duration * minute > last) return { first, last, slots: [] };
    const slots = [];
    const step = 15 * minute;
    for (let start = first; start + duration * minute <= last; start += step) slots.push(start);
    if (slots.at(-1) !== last - duration * minute) slots.push(last - duration * minute);
    return { first, last, slots };
  }

  function calendarFile(title, start, duration, uid, now=Date.now()) {
    const stamp = ms => new Date(ms).toISOString().replace(/[-:]/g,"").replace(/\.\d{3}Z$/,"Z");
    const esc = text => text.replace(/\\/g,"\\\\").replace(/\r\n?|\n/g,"\\n").replace(/[;,]/g,"\\$&");
    const lines = [
      "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Tutor Window//Lesson Planner//EN",
      "CALSCALE:GREGORIAN", "BEGIN:VEVENT", "UID:" + esc(uid), "DTSTAMP:" + stamp(now),
      "DTSTART:" + stamp(start), "DTEND:" + stamp(start + duration * minute), "SUMMARY:" + esc(title),
      "END:VEVENT", "END:VCALENDAR"
    ];
    const encoder = new TextEncoder();
    return lines.map(line => {
      let bytes = 0;
      let folded = "";
      for (const char of line) {
        const size = encoder.encode(char).length;
        if (bytes + size > 75) { folded += "\r\n "; bytes = 1; }
        folded += char;
        bytes += size;
      }
      return folded;
    }).join("\r\n") + "\r\n";
  }

  return {localToInstant, findWindows, calendarFile};
})();

if (typeof module !== "undefined") module.exports = TutorOverlap;
