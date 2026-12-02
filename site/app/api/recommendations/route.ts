import { eq } from "drizzle-orm";
import { getChatGPTUser } from "../../chatgpt-auth";
import { getDb } from "../../../db";
import { locations } from "../../../db/schema";
import { recommendationInput } from "../../../lib/recommendation-input";

export async function POST(request: Request) {
  if (!await getChatGPTUser()) {
    return Response.json({ error: "請先登入" }, { status: 401 });
  }

  const input = recommendationInput.safeParse(await request.json().catch(() => null));
  if (!input.success) {
    return Response.json({ error: "請確認地點、餐別、預算和優先順位" }, { status: 400 });
  }

  const location = await getDb().select({ id: locations.id }).from(locations)
    .where(eq(locations.id, input.data.locationId)).get();
  if (!location) {
    return Response.json({ error: "找不到這個常用地點" }, { status: 404 });
  }

  return Response.json({ status: "preview", criteria: input.data });
}
