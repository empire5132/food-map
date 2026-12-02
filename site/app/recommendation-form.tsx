"use client";

import { useState, type FormEvent } from "react";
import { meals, priorities } from "../lib/recommendation-input";

export function RecommendationForm({ locations }: { locations: { id: string; name: string }[] }) {
  const [order, setOrder] = useState([...priorities]);
  const [message, setMessage] = useState("");
  const [pending, setPending] = useState(false);

  function move(index: number, offset: number) {
    setOrder((previous) => {
      const next = [...previous];
      const target = index + offset;
      [next[index], next[target]] = [next[target], next[index]];
      return next;
    });
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setPending(true);
    setMessage("");
    try {
      const response = await fetch("/api/recommendations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          locationId: form.get("location"),
          meal: form.get("meal"),
          budget: Number(form.get("budget")),
          priorities: order,
        }),
      });
      if (response.ok) {
        setMessage("條件已驗證。餐廳推薦與營業查詢尚待串接。");
      } else {
        const result: unknown = await response.json();
        const error = result && typeof result === "object" && "error" in result && typeof result.error === "string"
          ? result.error
          : "無法驗證推薦條件。";
        setMessage(error);
      }
    } catch {
      setMessage("請求失敗，請稍後再試。");
    } finally {
      setPending(false);
    }
  }

  if (!locations.length) {
    return <p>沒有常用地點。可先匯入本機測試資料。</p>;
  }

  return (
    <form onSubmit={submit}>
      <div className="fields">
        <label>我在哪裡<select name="location">{locations.map((place) => <option key={place.id} value={place.id}>{place.name}</option>)}</select></label>
        <label>想吃哪一餐<select name="meal" defaultValue="晚餐">{meals.map((meal) => <option key={meal}>{meal}</option>)}</select></label>
        <label>每人預算上限（NT$）<input name="budget" type="number" min="1" step="1" defaultValue="400" required /></label>
      </div>
      <fieldset>
        <legend>優先考慮順位</legend>
        <ol>
          {order.map((priority, index) => (
            <li key={priority}>
              <span>{priority}</span>
              <button type="button" aria-label={`上移${priority}`} disabled={index === 0} onClick={() => move(index, -1)}>上移</button>
              <button type="button" aria-label={`下移${priority}`} disabled={index === order.length - 1} onClick={() => move(index, 1)}>下移</button>
            </li>
          ))}
        </ol>
      </fieldset>
      <button type="submit" className="primary" disabled={pending}>{pending ? "檢查中…" : "預覽推薦條件"}</button>
      <p role="status">{message}</p>
    </form>
  );
}
