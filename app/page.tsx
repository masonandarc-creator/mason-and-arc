import Hero from "../components/home/Hero";
import EditorialHome from "../components/home/EditorialHome";
const approvedHeroImage = "https://d2ol7oe51mr4n9.cloudfront.net/user_3HDVjjdApfFlxvKkHr2XjkIPjln/a038160e-176f-4621-996a-29acbc8cbf46.png";
import { listPublishedWebsiteProjects } from "@/lib/server/websiteProjects";

export const dynamic = "force-dynamic";

export default async function Home() {
  const projects = await listPublishedWebsiteProjects();
  return (
    <>
      <Hero imageUrl={approvedHeroImage} />
      <EditorialHome projects={projects} />
    </>
  );
}
