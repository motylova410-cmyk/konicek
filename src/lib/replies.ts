export const horseReplies = [
  'Íhaha! Zrovna jsem na tebe myslel. A na oves. Hlavně na oves.',
  'Frrr! Píšu kopytem, tak promiň překlepy.',
  'Íhahaha! Máš mrkev? Ptám se pro kamaráda.',
  'Řehtám se na celou stáj. Uvidíme se u napajedla?',
  'Klapy klap! To jako srdce, ne kopyta. I když taky kopyta.',
];

/** Picks a reply; pass Math.random() (a number from 0 up to, but not including, 1). */
export function pickReply(random: number): string {
  return horseReplies[Math.floor(random * horseReplies.length)];
}
