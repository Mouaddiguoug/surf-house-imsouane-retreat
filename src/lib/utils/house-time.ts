import { SITE } from "@/lib/constants/site";

const clock = new Intl.DateTimeFormat("en-GB", {
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
  timeZone: SITE.timeZone,
});

/** "07:58" on the house's clock, wherever the reader is. */
export function houseTime(ms: number): string {
  return clock.format(ms);
}
