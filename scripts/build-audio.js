#!/usr/bin/env node
/* Pre-renders the spoken names and words once, so every device hears the same
   good voice instead of whatever speechSynthesis happens to have installed.
   One folder per interface language: the English app reads the romaji with an
   English voice, the Spanish app with Spanish phonetics.

   The MP3s are committed; this script only runs when the voice, the model or
   the word list changes.

     node scripts/build-audio.js                 # every missing clip, both languages
     node scripts/build-audio.js --lang=en       # only English
     node scripts/build-audio.js --only=o-soto-gari
     node scripts/build-audio.js --force         # redraw everything
     node scripts/build-audio.js --check         # report what is missing
     node scripts/build-audio.js --elevenlabs    # use ElevenLabs for both (needs key)

   Both languages use Google Translate TTS by default (keyless): a genuinely
   Spanish voice reads GA-ke/GE-ri correctly, and English gets the same
   provider so the folder never mixes voices. The keyless endpoint is
   unofficial and short-text only, but the MP3s are committed, so it is a
   one-off generation path, not a runtime dependency. Override a language
   with --voice-en=ID / --voice-es=ID, or use --elevenlabs with the key from
   ELEVENLABS_API_KEY or ~/.elevenlabs_key. The key is never printed. */

const fs = require("fs");
const os = require("os");
const path = require("path");
const https = require("https");

const ROOT = path.resolve(__dirname, "..");
const OUT = path.join(ROOT, "audio");
const ARGS = {};
process.argv.slice(2).forEach((arg) => {
  const m = arg.match(/^--([^=]+)(?:=(.*))?$/);
  if (m) ARGS[m[1]] = m[2] == null ? true : m[2];
});

/* The Free plan can use premade voices only; Sarah is one of them. */
const VOICES = {
  en: ARGS["voice-en"] || "EXAVITQu4vr4xnSDxMaL",
  es: ARGS["voice-es"] || "EXAVITQu4vr4xnSDxMaL",
};
const MODEL = ARGS.model || "eleven_multilingual_v2";
const FORMAT = "mp3_44100_64";
const LANGS = ARGS.lang ? [String(ARGS.lang)] : ["en", "es"];
const CONCURRENCY = Number(ARGS.concurrency || 3);

function fail(message) {
  process.stderr.write("build-audio: " + message + "\n");
  process.exit(1);
}

function readKey() {
  if (process.env.ELEVENLABS_API_KEY) return process.env.ELEVENLABS_API_KEY.trim();
  try {
    return fs.readFileSync(path.join(os.homedir(), ".elevenlabs_key"), "utf8").trim();
  } catch (_) {
    return "";
  }
}

/* The same slug the app and the share pages use. */
function slug(value) {
  return String(value || "")
    .split("/")[0]
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

global.window = global;
require(path.join(ROOT, "data.js"));
require(path.join(ROOT, "learn-data.js"));
const Core = require(path.join(ROOT, "learn.js"));
const PACK = Core.PACK;
const GLOSSARY = (global.window.ATLAS_DATA && global.window.ATLAS_DATA.glossary) || [];

const seen = new Set();
const texts = [];
function collect(value) {
  /* Every variant gets a clip: "Goshi / Koshi" is spoken both ways, because
     Koshi Guruma and Uki Goshi are different names in the pack. */
  String(value || "")
    .split("/")
    .forEach((part) => {
      const text = part.trim();
      const key = slug(text);
      if (!key || seen.has(key)) return;
      seen.add(key);
      texts.push({ text: text, slug: key });
    });
}
PACK.senses.forEach((sense) => collect(sense.word));
PACK.techniques.forEach((tech) => collect(tech.name));
GLOSSARY.forEach((entry) => collect(entry.term));
/* The card's name breakdown is also tappable: every atom in a technique's
   `literal` needs a clip even when the atom only exists as a headword variant
   ("ne" inside Ne Waza is the case that exposed this). */
const TECHNIQUES = (global.window.ATLAS_DATA && global.window.ATLAS_DATA.techniques) || [];
TECHNIQUES.forEach((tech) => {
  String(tech.literal || "")
    .split("+")
    .forEach((part) => collect(part.replace(/\s*\([^)]*\)\s*$/, "").trim()));
});

const only = ARGS.only ? String(ARGS.only).replace(/^audio\//, "").replace(/\.mp3$/, "") : null;
const list = (only ? texts.filter((item) => item.slug === only) : texts).sort((a, b) =>
  a.slug.localeCompare(b.slug)
);
if (only && !list.length) fail("no word matches --only=" + only);

const key = readKey();
const useEleven = Boolean(ARGS.elevenlabs || ARGS["voice-en"] || ARGS["voice-es"]);
if (useEleven && !key && !ARGS.check) fail("no ElevenLabs key (ELEVENLABS_API_KEY or ~/.elevenlabs_key)");

function clipPath(lang, item) {
  return path.join(OUT, lang, item.slug + ".mp3");
}

function requestTts(voice, text, lang) {
  return new Promise((resolve, reject) => {
    const body = JSON.stringify({
      text: text,
      model_id: MODEL,
      language_code: lang,
      voice_settings: { stability: 0.6, similarity_boost: 0.75 },
    });
    const req = https.request(
      {
        method: "POST",
        hostname: "api.elevenlabs.io",
        path: "/v1/text-to-speech/" + encodeURIComponent(voice) + "?output_format=" + FORMAT,
        headers: {
          "xi-api-key": key,
          "Content-Type": "application/json",
          Accept: "audio/mpeg",
          "Content-Length": Buffer.byteLength(body),
        },
        timeout: 60000,
      },
      (res) => {
        const chunks = [];
        res.on("data", (chunk) => chunks.push(chunk));
        res.on("end", () => {
          const data = Buffer.concat(chunks);
          if (res.statusCode === 200 && data.length) {
            resolve(data);
            return;
          }
          const message = data.toString("utf8").slice(0, 300);
          const error = new Error("HTTP " + res.statusCode + ": " + message);
          error.status = res.statusCode;
          reject(error);
        });
      }
    );
    req.on("timeout", () => req.destroy(new Error("timeout")));
    req.on("error", reject);
    req.write(body);
    req.end();
  });
}

/* Spanish folder: Google Translate TTS. Unofficial endpoint, no key, short
   texts only — fine for a one-off generation; the committed MP3s are the
   distribution mechanism, not the endpoint. */
function requestGoogle(text, lang) {
  return new Promise((resolve, reject) => {
    const query = new URLSearchParams({
      ie: "UTF-8",
      q: text,
      tl: lang || "es",
      client: "tw-ob",
    }).toString();
    const req = https.request(
      {
        method: "GET",
        hostname: "translate.google.com",
        path: "/translate_tts?" + query,
        headers: { "User-Agent": "Mozilla/5.0" },
        timeout: 60000,
      },
      (res) => {
        const chunks = [];
        res.on("data", (chunk) => chunks.push(chunk));
        res.on("end", () => {
          const data = Buffer.concat(chunks);
          if (res.statusCode === 200 && data.length > 1000) {
            resolve(data);
            return;
          }
          const error = new Error("HTTP " + res.statusCode + ": " + data.toString("utf8").slice(0, 200));
          error.status = res.statusCode;
          reject(error);
        });
      }
    );
    req.on("timeout", () => req.destroy(new Error("timeout")));
    req.on("error", reject);
    req.end();
  });
}

function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function render(lang, item) {
  const voice = VOICES[lang];
  const useGoogle = ARGS.elevenlabs
    ? false
    : !(lang === "es" ? ARGS["voice-es"] : ARGS["voice-en"]);
  if (!useGoogle && !voice) return { skipped: true };
  const file = clipPath(lang, item);
  if (fs.existsSync(file) && !ARGS.force) return { kept: true };
  let last = null;
  for (let attempt = 0; attempt < 4; attempt += 1) {
    try {
      if (useGoogle) await wait(300);
      const audio = useGoogle
        ? await requestGoogle(item.text, lang)
        : await requestTts(voice, item.text, lang);
      fs.mkdirSync(path.dirname(file), { recursive: true });
      fs.writeFileSync(file, audio);
      return { wrote: true, bytes: audio.length };
    } catch (error) {
      last = error;
      /* A revoked key or an out-of-characters account will not heal by retry;
         a Google rate-limit might, so only ElevenLabs auth/quota stops early. */
      if (!useGoogle && [401, 402, 403].indexOf(error.status) >= 0) break;
      await wait(800 * (attempt + 1) * (useGoogle ? 2 : 1));
    }
  }
  return { error: last };
}

async function main() {
  if (ARGS.check) {
    let missing = 0;
    LANGS.forEach((lang) => {
      list.forEach((item) => {
        if (!fs.existsSync(clipPath(lang, item))) {
          missing += 1;
          if (only) process.stdout.write("missing " + lang + "/" + item.slug + ".mp3\n");
        }
      });
    });
    process.stdout.write(
      "audio: " + list.length + " words, " + missing + " missing clip(s) across " + LANGS.join("/") + "\n"
    );
    return;
  }

  fs.mkdirSync(OUT, { recursive: true });
  const jobs = [];
  LANGS.forEach((lang) => list.forEach((item) => jobs.push({ lang: lang, item: item })));
  let wrote = 0;
  let kept = 0;
  let failed = 0;
  let index = 0;
  let stopped = null;

  async function worker() {
    while (index < jobs.length) {
      if (stopped) return;
      const job = jobs[index];
      index += 1;
      const result = await render(job.lang, job.item);
      if (result.kept) kept += 1;
      else if (result.wrote) {
        wrote += 1;
        process.stdout.write(
          "  " + job.lang + "/" + job.item.slug + ".mp3 (" + Math.round(result.bytes / 1024) + " kB)\n"
        );
      } else if (result.error) {
        failed += 1;
        process.stderr.write("  failed " + job.lang + "/" + job.item.slug + ": " + result.error.message + "\n");
        /* Auth/quota failures are ElevenLabs-only; a Google hiccup on one
           clip should not abort the whole folder. */
        const elevenlabs = job.lang !== "es" || ARGS["voice-es"];
        if (elevenlabs && [401, 402, 403].indexOf(result.error.status) >= 0) stopped = result.error;
      }
    }
  }

  await Promise.all(Array.from({ length: CONCURRENCY }, worker));
  process.stdout.write(
    "audio: " + wrote + " written, " + kept + " kept, " + failed + " failed (" + list.length + " words per language)\n"
  );
  if (stopped) fail(stopped.message);
}

main();
