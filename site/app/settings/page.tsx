import { getDb } from "../../db";
import { locations, restaurants } from "../../db/schema";
import { requireChatGPTUser } from "../chatgpt-auth";

export const dynamic = "force-dynamic";

export default async function Settings({ searchParams }: { searchParams: Promise<{ tab?: string }> }) {
  await requireChatGPTUser("/settings");
  const showLocations = (await searchParams).tab === "locations";
  const db = getDb();

  return (
    <>
      <h1>設定</h1>
      <nav aria-label="設定分頁">
        <a href="/settings" aria-current={!showLocations ? "page" : undefined}>店家清單</a>
        <a href="/settings?tab=locations" aria-current={showLocations ? "page" : undefined}>常用地點</a>
      </nav>
      {showLocations ? (
        <ul className="records">
          {(await db.select().from(locations).all()).map((place) => <li key={place.id}><strong>{place.name}</strong><span>{place.address}</span></li>)}
        </ul>
      ) : (
        <ul className="records">
          {(await db.select().from(restaurants).all()).map((restaurant) => (
            <li key={restaurant.id}><strong>{restaurant.name}</strong><a href={restaurant.mapsUrl}>開啟地圖</a></li>
          ))}
        </ul>
      )}
    </>
  );
}
