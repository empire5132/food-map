import { getDb } from "../db";
import { locations } from "../db/schema";
import { requireChatGPTUser } from "./chatgpt-auth";
import { RecommendationForm } from "./recommendation-form";

export const dynamic = "force-dynamic";

export default async function Home() {
  await requireChatGPTUser("/");
  const places = await getDb().select({ id: locations.id, name: locations.name }).from(locations).all();

  return (
    <>
      <h1>這餐想吃什麼？</h1>
      <RecommendationForm locations={places} />
    </>
  );
}
