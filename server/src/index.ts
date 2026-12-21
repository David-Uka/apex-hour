// World times for Apex Hour: the best lap per driver name, per track, dry and wet.
// One KV entry per board holds the top rows as JSON.

const TRACKS: Record<string, number> = { ridge: 50000, carousel: 40000, harbour: 25000, mountain: 50000, speedway: 45000, parkway: 60000, drift: 20000 }; // fastest lap accepted, ms
const CARS = ["m3", "zupra", "gt3rs", "f226", "snake", "jesco", "eonr", "evia", "terzo", "tachion", "eone", "sp3", "avent", "sf26", "r26", "amr26", "af1", "vantage", "mclf1", "senna", "venom", "tuatara", "chiron", "zonda", "m4", "u9", "speirling", "rb22", "rb22x"];
const ORIGINS = ["https://david-uka.github.io", "http://localhost:8765", "http://127.0.0.1:8765"];
const KEEP = 50;
const SLOWEST = 15 * 60 * 1000;

type Row = { name: string; car: string; ms: number; at: number };
type Env = { BOARD: KVNamespace };

function cors(request: Request): Record<string, string> {
	const origin = request.headers.get("origin") || "";
	return {
		"access-control-allow-origin": ORIGINS.includes(origin) ? origin : ORIGINS[0],
		"access-control-allow-methods": "GET, POST, OPTIONS",
		"access-control-allow-headers": "content-type",
		"access-control-max-age": "86400",
		vary: "origin",
	};
}

function reply(request: Request, body: unknown, status = 200, extra: Record<string, string> = {}): Response {
	return new Response(JSON.stringify(body), { status, headers: { "content-type": "application/json", ...cors(request), ...extra } });
}

async function load(env: Env, key: string): Promise<Row[]> {
	const rows = await env.BOARD.get<Row[]>(key, "json");
	return Array.isArray(rows) ? rows : [];
}

export default {
	async fetch(request: Request, env: Env): Promise<Response> {
		const url = new URL(request.url);
		if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: cors(request) });

		if (request.method === "GET" && url.pathname === "/top") {
			const track = url.searchParams.get("track") || "";
			if (!(track in TRACKS)) return reply(request, { error: "unknown track" }, 400);
			const key = "top:" + track + (url.searchParams.get("wet") === "1" ? ":wet" : ":dry");
			return reply(request, (await load(env, key)).slice(0, 20), 200, { "cache-control": "public, max-age=20" });
		}

		if (request.method === "POST" && url.pathname === "/lap") {
			const origin = request.headers.get("origin") || "";
			if (!ORIGINS.includes(origin)) return reply(request, { error: "not allowed" }, 403);
			const text = await request.text();
			if (text.length > 400) return reply(request, { error: "too large" }, 413);
			let d: Record<string, unknown>;
			try { d = JSON.parse(text); } catch { return reply(request, { error: "bad request" }, 400); }
			const track = String(d.track || ""), car = String(d.car || ""), ms = Math.round(Number(d.ms));
			const name = String(d.name || "").replace(/[^A-Za-z0-9 _.-]/g, "").trim().slice(0, 12).toUpperCase();
			if (!(track in TRACKS) || !CARS.includes(car) || !name) return reply(request, { error: "bad request" }, 400);
			if (!Number.isFinite(ms) || ms < TRACKS[track] || ms > SLOWEST) return reply(request, { error: "lap time out of range" }, 400);

			const key = "top:" + track + (d.wet ? ":wet" : ":dry");
			const rows = await load(env, key);
			const mine = rows.find((r) => r.name === name);
			if (mine && mine.ms <= ms) return reply(request, { rank: rows.indexOf(mine) + 1, kept: false });
			const next = rows.filter((r) => r.name !== name);
			next.push({ name, car, ms, at: Date.now() });
			next.sort((a, b) => a.ms - b.ms);
			const rank = next.findIndex((r) => r.name === name) + 1;
			if (rank > KEEP) return reply(request, { rank: 0, kept: false });
			await env.BOARD.put(key, JSON.stringify(next.slice(0, KEEP)));
			return reply(request, { rank, kept: true });
		}

		return reply(request, { error: "not found" }, 404);
	},
};
