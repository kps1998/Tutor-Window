"use strict";

const $lesson = id => document.getElementById(id);
const people = $lesson("people");
const fallbackZones = ["Africa/Johannesburg","America/Los_Angeles","America/New_York","America/Sao_Paulo","Asia/Kolkata","Asia/Singapore","Asia/Tokyo","Australia/Sydney","Europe/Berlin","Europe/London","Pacific/Auckland"];
const zones = ["UTC", ...(typeof Intl.supportedValuesOf === "function" ? Intl.supportedValuesOf("timeZone") : fallbackZones)];
const date = new Date().toISOString().slice(0,10);
let comparison;

function addPerson(name, zone, start, end) {
  const card = document.createElement("fieldset");
  const legend = document.createElement("legend");
  const fields = document.createElement("div");
  fields.className = "fields";
  for (const [key,caption,type,value] of [
    ["name","Name","text",name], ["zone","Time zone","select",zone], ["date","Local date","date",date],
    ["from","Available from","time",start], ["to","Available until","time",end]
  ]) {
    const label = document.createElement("label");
    label.textContent = caption;
    const input = document.createElement(type === "select" ? "select" : "input");
    if (type === "select") {
      for (const option of [...new Set([...zones, zone])]) input.add(new Option(option.replaceAll("_"," "),option));
    } else input.type = type;
    if (key === "name") input.maxLength = 60;
    input.value = value;
    input.name = key;
    input.required = true;
    label.append(input);
    fields.append(label);
  }
  const overnight = document.createElement("label");
  overnight.className = "check";
  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.name = "nextDay";
  overnight.append(checkbox,"End is on the next calendar day");
  const remove = document.createElement("button");
  remove.type = "button";
  remove.className = "secondary";
  remove.textContent = "Remove person";
  remove.addEventListener("click", () => { card.remove(); updatePeople(); invalidate(); });
  card.append(legend, fields, overnight, remove);
  people.append(card);
  updatePeople();
}

function updatePeople() {
  const cards = [...people.children];
  cards.forEach((card,i) => {
    card.querySelector("legend").textContent = "Person " + (i + 1);
    card.querySelector("button").hidden = cards.length <= 2;
  });
  $lesson("add").disabled = cards.length >= 8;
}

function invalidate() {
  $lesson("results").hidden = true;
  $lesson("error").textContent = "";
}

function present(start, zone) {
  return new Intl.DateTimeFormat(undefined,{timeZone:zone,weekday:"short",month:"short",day:"numeric",
    hour:"numeric",minute:"2-digit",timeZoneName:"short"}).format(start);
}

function selectSlot() {
  const start = Number($lesson("slot").value);
  $lesson("calendar-source").value = TutorOverlap.calendarFile(comparison.title,start,comparison.duration,comparison.uid);
  $lesson("details").replaceChildren(...comparison.participants.map(person => {
    const row = document.createElement("li");
    row.textContent = person.name + " · " + present(start, person.zone) + " – " +
      present(start + comparison.duration*60000,person.zone);
    return row;
  }));
}

function evaluate(event) {
  event.preventDefault();
  invalidate();
  try {
    const participants = [...people.children].map(card => {
      const read = key => card.querySelector('[name="'+key+'"]');
      const name = read("name").value.trim();
      if (!name) throw new Error("Enter a name for each person.");
      return {name, zone:read("zone").value, date:read("date").value,
        from:read("from").value, to:read("to").value, nextDay:read("nextDay").checked};
    });
    const title = $lesson("title").value.trim();
    const duration = $lesson("duration").valueAsNumber;
    if (!title) throw new Error("Enter a lesson title.");
    const result = TutorOverlap.findWindows(participants,duration);
    const uid = (typeof crypto.randomUUID === "function" ? crypto.randomUUID()
      : [...crypto.getRandomValues(new Uint32Array(4))].map(x=>x.toString(16)).join("-")) + "@tutor-window";
    comparison = {participants, duration, title, uid};
    $lesson("results").hidden = false;
    $lesson("slot-label").hidden = !result.slots.length;
    $lesson("save").hidden = !result.slots.length;
    $lesson("calendar-text").hidden = !result.slots.length;
    $lesson("details").replaceChildren();
    if (!result.slots.length) {
      const minutes = Math.max(0,(result.last-result.first)/60000);
      $lesson("summary").textContent = minutes ? "Only " + minutes + " overlapping minutes. Try a shorter lesson." : "These windows do not overlap. Try another date or time.";
      return;
    }
    $lesson("summary").textContent = result.slots.length + (result.slots.length === 1 ? " start" : " starts") +
      " in " + participants[0].name + "’s time zone.";
    $lesson("slot").replaceChildren(...result.slots.map(start => new Option(present(start,participants[0].zone),String(start))));
    selectSlot();
  } catch (error) {
    $lesson("error").textContent = error.message;
  }
}

$lesson("lesson-form").addEventListener("submit", evaluate);
$lesson("lesson-form").addEventListener("input", invalidate);
$lesson("slot").addEventListener("change", selectSlot);
$lesson("add").addEventListener("click", () => { addPerson("", "UTC","09:00","17:00"); invalidate(); });
$lesson("save").addEventListener("click", () => {
  const event = $lesson("calendar-source").value.replace(/\r?\n/g,"\r\n");
  const url = URL.createObjectURL(new Blob([event],{type:"text/calendar;charset=utf-8"}));
  const link = document.createElement("a");
  link.href = url;
  link.download = "lesson.ics";
  link.click();
  setTimeout(() => URL.revokeObjectURL(url),1000);
});
addPerson("Tutor","Europe/London","09:00","15:30");
addPerson("Student","Asia/Kolkata","16:00","20:00");
