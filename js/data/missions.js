// The 50-mission campaign: 5 theatres × 10 missions. Each mission is a fixed seed, so its scene and
// answer key are identical for every player; question ORDER and option order are reshuffled every play.

export const THEATERS = [
  { id: 0, theme: 'market',    name: 'Bazaar',       code: 'OP SPICE ROUTE', color: '#f2852b', blurb: 'Crowded stalls, a hundred colours. Learn to see everything at once.' },
  { id: 1, theme: 'airbase',   name: 'Flight Line',  code: 'OP HIGH WIRE',   color: '#2f6fe0', blurb: 'Jets, crews and cargo. Small details decide who flies.' },
  { id: 2, theme: 'harbor',    name: 'Harbour',      code: 'OP DEEP WATER',  color: '#00bfa5', blurb: 'Ships come and go. Track what moves on the water and the dock.' },
  { id: 3, theme: 'camp',      name: 'Forward Camp', code: 'OP DUST STORM',  color: '#c9a227', blurb: 'Kit, vehicles and tents. Nothing out of place goes unnoticed.' },
  { id: 4, theme: 'safehouse', name: 'Safehouse',    code: 'OP NIGHT DESK',  color: '#8b4fd6', blurb: 'One room, many secrets. Every object on the desk is evidence.' },
];

const BRIEFS = [
  // Bazaar
  ['First Light', 'Morning market. A courier passes through. Log what is on the street.'],
  ['Spice Row', 'Our contact runs a stall here. Memorise the scene around it.'],
  ['Crowd Cover', 'Busy hour. Faces and colours blur — your job is to keep them sharp.'],
  ['The Handoff', 'A package changes hands somewhere in this frame. Catch every detail.'],
  ['Rooftop View', 'Overwatch photo from above the bazaar. Positions matter.'],
  ['Market Noise', 'More clutter, same 10 seconds. Ignore nothing.'],
  ['Dusk Trade', 'The stalls are closing. Remember who and what remained.'],
  ['Tail Check', 'Were we followed? Compare carefully. Trust only what you saw.'],
  ['Crowded Lane', 'Peak traffic. Count carefully.'],
  ['Bazaar Finale', 'The full picture. Clear the theatre.'],
  // Flight Line
  ['Preflight', 'Walk-around photo of the flight line. Log the equipment.'],
  ['Hangar Doors', 'Ground crew at work. What colour is everything?'],
  ['Scramble', 'Aircraft on the move. Ten seconds to fix the picture.'],
  ['Cargo Run', 'A shipment arrived overnight. Inventory the apron.'],
  ['Tower Watch', 'Photo from the tower. Where was each item?'],
  ['Crosswind', 'Busy sky, busy ground. Split your attention.'],
  ['Hot Pit', 'Refuel and go. Numbers on the kit matter.'],
  ['Night Recovery', 'Late landing. Count what is on the line.'],
  ['Airshow', 'Everything is in the air at once. Hold it.'],
  ['Flight Line Finale', 'Final inspection before the squadron deploys.'],
  // Harbour
  ['Low Tide', 'Quiet dock at dawn. Log every vessel.'],
  ['Pier Seven', 'A boat we are tracking is moored here. Note its colour.'],
  ['Customs', 'Cargo is being unloaded. Inventory the dock.'],
  ['Gull Watch', 'Lots of movement, little meaning. Find the details that matter.'],
  ['Fog Bank', 'Visibility is dropping. Fix positions fast.'],
  ['Container Yard', 'Numbers everywhere. Remember the right ones.'],
  ['Night Ferry', 'Last crossing of the day. Who is on the dock?'],
  ['Smugglers', 'Something here does not belong. Do not invent what is not there.'],
  ['Storm Warning', 'Crowded harbour before the storm. Count everything.'],
  ['Harbour Finale', 'The whole port in one frame. Clear the theatre.'],
  // Forward Camp
  ['Dig In', 'New camp. Log the kit and vehicles.'],
  ['Supply Drop', 'Pallets arrived by air. What came in?'],
  ['Perimeter', 'Patrol photo of the camp edge. Positions matter.'],
  ['Motor Pool', 'Vehicles lined up for inspection. Colours and numbers.'],
  ['Radio Silence', 'No comms. Your memory is the only record.'],
  ['Sandstorm', 'Clutter and dust. Separate signal from noise.'],
  ['Night Patrol', 'Return from patrol. What changed in camp?'],
  ['Sentry Duty', 'Long watch. Every object counts.'],
  ['Convoy', 'The convoy is forming up. Count it.'],
  ['Camp Finale', 'Full camp inspection. Clear the theatre.'],
  // Safehouse
  ['Check-in', 'First look at the safehouse. Learn the room.'],
  ['The Desk', 'Our agent left in a hurry. What is on the desk?'],
  ['Wall Clock', 'Time matters here. Note it.'],
  ['Dead Drop', 'Something was left for us. Find it in the room.'],
  ['Search Warrant', 'Inventory everything. Do not guess.'],
  ['Cold Coffee', 'Someone was here recently. Details tell the story.'],
  ['Locked Room', 'The safe is the key. Remember its number.'],
  ['Midnight', 'Late visit. Note every item and where it was.'],
  ['Double Agent', 'Lies hide in false memories. Only report what you saw.'],
  ['Safehouse Finale', 'The final room. Clear the campaign.'],
];

/** Difficulty curve: object count grows within each theatre and across theatres. */
function params(i) {
  const t = Math.floor(i / 10), k = i % 10;
  const count = Math.min(14, 5 + Math.round(k * 0.6) + t);
  return { count, maxPerType: k >= 4 ? 2 : 1 };
}

export const MISSIONS = BRIEFS.map(([title, brief], i) => {
  const theater = THEATERS[Math.floor(i / 10)];
  return {
    id: `m${String(i + 1).padStart(2, '0')}`,
    index: i,
    number: i + 1,
    theater: theater.id,
    theme: theater.theme,
    title,
    brief,
    seed: `mission-${i + 1}-v1`,
    ...params(i),
  };
});

export function missionUnlocked(p, i) {
  if (i === 0) return true;
  const prev = MISSIONS[i - 1];
  return (p.missions[prev.id]?.stars || 0) >= 1;
}
export function theaterCleared(p, t) {
  return MISSIONS.filter((m) => m.theater === t).every((m) => (p.missions[m.id]?.stars || 0) >= 1);
}
export function totalStars(p) {
  return MISSIONS.reduce((s, m) => s + (p.missions[m.id]?.stars || 0), 0);
}
export function starsFor(correct, total) {
  const pct = correct / total;
  return pct >= 0.999 ? 3 : pct >= 0.8 ? 2 : pct >= 0.6 ? 1 : 0;
}
