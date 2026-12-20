import { exports } from "cloudflare:workers";
import { expect, it } from "vite-plus/test";

const site = { origin: "https://david-uka.github.io", "content-type": "application/json" };
const post = (body: unknown, headers: Record<string, string> = site) =>
	exports.default.fetch("https://example.com/lap", { method: "POST", headers, body: JSON.stringify(body) });

it("keeps the best lap per name and ranks it", async () => {
	expect((await post({ track: "ridge", car: "m3", name: "Ada", ms: 90000 })).status).toBe(200);
	expect(await (await post({ track: "ridge", car: "sf26", name: "Ben", ms: 80000 })).json()).toEqual({ rank: 1, kept: true });
	expect(await (await post({ track: "ridge", car: "m3", name: "Ada", ms: 95000 })).json()).toEqual({ rank: 2, kept: false });
	const rows = (await (await exports.default.fetch("https://example.com/top?track=ridge")).json()) as { name: string; ms: number }[];
	expect(rows.map((r) => [r.name, r.ms])).toEqual([["BEN", 80000], ["ADA", 90000]]);
});

it("turns away impossible laps, unknown cars and other sites", async () => {
	expect((await post({ track: "ridge", car: "m3", name: "Ada", ms: 1000 })).status).toBe(400);
	expect((await post({ track: "ridge", car: "tank", name: "Ada", ms: 90000 })).status).toBe(400);
	expect((await post({ track: "ridge", car: "m3", name: "Ada", ms: 90000 }, { origin: "https://elsewhere.example" })).status).toBe(403);
});
