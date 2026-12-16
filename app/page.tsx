import { getCalendar } from "./calendar";
import { profile } from "./content";
import { Portfolio } from "./portfolio";

export default async function Home() {
  const days = profile.showGithubActivity ? await getCalendar(profile.github) : [];
  return <Portfolio days={days} year={new Date().getUTCFullYear()} />;
}
