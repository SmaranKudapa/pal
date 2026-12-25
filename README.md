# Pal

**Take a photo of the equation you're stuck on. Pal works it out right on your page, one step at a time.**

![Pal working on a photo of homework](docs/pal.png)

Pal is a small blue sticky note with a pencil. He circles the number, crosses out what cancels, and writes the next line under your own handwriting. Your symbols slide down the page with him, so you can see where every one of them went.

Made for [ConstructEd 2026](https://constructed-2026.devpost.com/), theme *Explain and Explore*.

**Live site:** https://pal-three-chi.vercel.app

## Try it in a minute

1. Open the site and tap one of the four **sample homework photos**. (Or press **Save**, then **Choose a photo**, to upload it like your own.)
2. Tap any of its problems, then **Read this one**, then **Yes, help me!**
3. Watch, or switch to **Try it** and answer a question at every step.

Stuck on a step? **I’m confused** draws a different picture of why it works. You can also type an equation, or open one of the six **Samples**, from Grade 5 fractions to differential equations.

## How it works

| Part | Who does it | Where |
|---|---|---|
| Reading the photo | A small vision model. It only copies the equation down, and you check it before anything happens. | `worker/reader.js` |
| Solving | Ordinary algebra with exact fractions. **No AI.** | `src/solver.js` |
| Finding each symbol in your handwriting | Pixels, blobs and a best-match search, all in your browser | `src/photo.js` |
| Questions, hints, circles and cross-outs | Made from the solved steps | `src/solver.js` |
| Animation | SVG, drawn from one list of numbers per step, so every step can be dragged back and forth | `src/draw.js`, `src/app.js` |

An AI that solves homework can be confidently wrong. Pal's solver can't make something up: every final answer is put back into the original equation, and if it doesn't check out, Pal says so and shows nothing.

**What Pal can solve today:** equations with one letter and one `=`. That covers brackets, fractions, letters on both sides, decimals, squares and quadratics (including the formula), square roots, absolute values, simple powers like `2^x = 16`, and cross-multiplying. He says no, politely, to anything else.

**Privacy:** only the part of the photo inside the box is sent to be read. Pal doesn't save it, and there are no accounts.

## Run it

```bash
node build.js      # makes public/index.html, no packages needed
npm test           # checks the samples, then 4,000 random equations line by line
```

Open `public/index.html` in any browser. Typing works right away. Reading photos needs the reader: deploy `worker/` with `npx wrangler deploy` and point the rewrite in `vercel.json` at it. If the reader is down, Pal asks you to type what you see and carries on with your photo.

## How it's tested

- `test/samples.js` recomputes every sample answer separately and checks every line of algebra with numbers.
- `test/fuzz.js` makes 4,000 random equations and checks every line, question, hint and mark.
- `test/why.js` draws every “I’m confused” picture and checks the sums in it.
- `test/homework.py` plays all 16 problems on the sample homework photos, from tap to answer.
- `test/play.py` clicks through the whole app in a real browser at phone size, wrong answers included.
- `test/match.py` checks how well Pal finds symbols in fake photos in seven handwriting styles.

The sample photos are made with handwriting fonts and Blender. They aren't real students' work.

## Made with

Plain JavaScript, SVG and Web Audio. Cloudflare Workers AI (Llama 4 Scout, with Qwen as backup) for reading photos. Fonts: Andika, Grandstander, STIX Two and Caveat.

Idea, design direction and testing by Smaran Kudapa. Much of the code was written with Claude.

[MIT License](LICENSE)
