# Skill Ventures chatbot: how to switch it on

The chat button on skill.ventures ("Ask Skill Ventures") talks to a small program, called a **Worker**, that runs on Cloudflare. That program sends the visitor's question to Claude (the Haiku model) with our company knowledge, and sends the answer back.

It works exactly like the MVRK and Skill Graphics bots, on the **same Cloudflare account**.

**The button stays hidden on the website until this Worker is switched on.** So nothing changes for visitors until you finish the steps below.

| File | What it is |
|---|---|
| `src/knowledge.js` | What the bot knows and how it behaves. Edit this to change answers. |
| `src/index.js` | The program itself (no need to touch it). |
| `wrangler.toml` | Settings: the bot's name (`sv-chat`) and which websites may use it. |
| `../docs/skill-ventures-knowledge.md` | The readable company fact sheet. |

The Anthropic key is **never** stored in these files. It is saved inside Cloudflare as a secret.

---

## One-time setup (about 10 minutes)

You need: a computer with **Node.js** installed (nodejs.org, LTS version), your **Cloudflare login** (the same one used for MVRK), and your **Anthropic API key** (console.anthropic.com → API keys; the same kind of key the MVRK bot uses, or a new one).

**1. Get the latest code and open the chatbot folder**

```bash
git clone https://github.com/akib897/skill-ventures-site
```

```bash
cd skill-ventures-site/chatbot
```

(If you already have the folder: `cd skill-ventures-site`, then `git pull`, then `cd chatbot`.)

**2. Install the tools** (downloads the small helper programs; takes a minute)

```bash
npm install
```

**3. Log in to Cloudflare.** A browser window opens; approve it.

```bash
npx wrangler login
```

**4. Save the Anthropic key in Cloudflare.** It asks you to paste the key. Paste it and press Enter. It is not shown on screen and not saved in any file.

```bash
npx wrangler secret put ANTHROPIC_API_KEY
```

If it asks "There doesn't seem to be a Worker called sv-chat. Do you want to create a new Worker?", answer **Y**.

**5. Switch it on**

```bash
npx wrangler deploy
```

At the end it prints the address. It should be:
**https://sv-chat.wild-salad-7cd3.workers.dev**

**6. Check it.** Open https://akib897.github.io/skill-ventures-site/ (refresh once). After a second, the round chat button appears bottom-right. Ask it something like "I need 500 product photos retouched".

> If the address in step 5 is different, tell Claude the new address. It's one line to change in `assets/js/chat.js`.

---

## Later: everyday tasks

**Change what the bot says:** edit `src/knowledge.js` (or ask Claude to), then from the `chatbot` folder:

```bash
npx wrangler deploy
```

**Test a change privately before it goes live** (gives you a separate preview address):

```bash
npx wrangler versions upload --preview-alias training
```

**Watch live questions/errors** (press Ctrl+C to stop):

```bash
npx wrangler tail
```

**Switch the bot off:** Cloudflare dashboard → Workers & Pages → `sv-chat` → Settings → delete, or disable its workers.dev route. The website hides the button automatically when the bot doesn't answer.

---

## When the site moves to skill.ventures

The bot already accepts requests from skill.ventures and www.skill.ventures (see `ALLOWED_ORIGINS` in `wrangler.toml`). If the site ever lives on another address, add it there and run `npx wrangler deploy` again.

## Cost and safety

- Model: Claude Haiku 5.5, short answers, the long fact sheet is cached. Cost is very low per conversation and is paid from the Anthropic API credit/billing on the key you use. Set a monthly spend limit in console.anthropic.com → Limits.
- Anti-abuse: at most 10 messages per minute per visitor.
- Only akib897.github.io, skill.ventures and www.skill.ventures can use it.
- Conversations are not stored by us; see the "Chat assistant" section of the privacy policy.
