# Pal: homework help that stays on your homework

**Take a photo of the equation you're stuck on. Pal works it out right on your page, one step at a time.**

- Live site: https://pal-three-chi.vercel.app
- Code: https://github.com/SmaranKudapa/pal
- Theme: Explain and Explore
- Submission type: App / software

## The problem

In 2024, 41% of public school 8th graders in the U.S. scored below NAEP Basic in math [1]. A lot of equation practice is homework, and at home there may be nobody to say why a step works.

Students who get stuck at home usually have two choices, and both have a cost.

**Ask an AI for the answer.** In an experiment with nearly 1,000 high school students, the ones who practiced with a plain chatbot scored 48% better during practice, then 17% *worse* than everyone else on the exam without it [2]. The same study tried a tutor version with safeguards, and most of that harm went away. The lesson for a builder is that the design of the help matters more than whether AI is involved.

**Read a worked solution.** Worked examples do help. A meta-analysis of 55 studies found a medium effect on math performance (g = 0.48) [3]. But the usual solution is a wall of text beside the problem, so you have to keep looking back and forth to work out which 4 it means. Researchers call this split attention. Putting the explanation *on* the thing it explains helps people learn: across 58 comparisons the effect was g = 0.63 [4].

So the gap is specific. Students need worked examples of **their own problem**, explained **on the problem itself**, without being handed the answer.

## What Pal does

Pal is a small blue sticky note with a pencil. You photograph your page and tap the problem you're stuck on. Then:

1. **He zooms in on your handwriting** and finds every symbol in it.
2. **He works on the page.** He circles the number, writes "· 4" on both sides, crosses out what cancels, and writes the next line underneath. Your own handwritten symbols slide down into the next line, so nothing appears from nowhere.
3. **He barely talks.** Each step gets four words at most. The picture does the explaining.
4. **You take over.** In *Watch it*, you see each step happen, and you can drag it back and forth. In *Try it*, he stops and asks before every step. A wrong answer gets a short nudge about that mistake ("4 is dividing."), not the solution.
5. **He shows why.** Tap "I'm confused" and he draws a different picture of that same step: a scale that has to stay level, a bar shared into equal parts, a grid that shows where the factors of a quadratic come from.
6. **Simpler is a choice.** If it's still too much, "Make it simpler" gives you an easier version of the same problem. It never happens on its own, because being handed the easy version when you didn't ask feels bad.

**No homework handy?** The first screen has four sample homework photos with 16 problems. Tap one to use it, or save it and upload it like your own.

There are also six built-in samples, from Grade 5 fractions to a differential equation. They show the same idea with brownies, bikes, ladders and tanks of salty water.

## What's different about it

Photo math solvers already exist, and so do AI tutors. I looked for what neither does:

- **It explains on your page, in your handwriting.** Solvers retype your problem and list the steps below it. Pal never makes you look away from your own work.
- **The AI isn't allowed to do the math.** A vision model copies the equation down and you confirm it. After that, ordinary algebra with exact fractions takes over. The answer is put back into your original equation before you see it, and if it doesn't check out, Pal says so and shows nothing. A tutor that's confidently wrong is worse than no tutor.
- **Motion carries the meaning.** Each symbol has an identity that lasts from line to line. When the 3 moves, it's the same 3.

## How it's built

- **Reading:** only the part of the photo inside your box is sent to a small vision model (Llama 4 Scout on Cloudflare Workers AI). Pal doesn't save it, and there are no accounts.
- **Solving:** my own solver handles one-letter equations: brackets, fractions, letters on both sides, quadratics, roots, absolute values and simple powers. It produces the lines, the questions, the hints for likely mistakes, and the marks to draw.
- **Finding your symbols:** the browser separates ink from paper, groups it, and matches it against the equation by size, place and order.
- **Animation:** plain JavaScript and SVG, no framework. Every step is one timeline, which is why you can drag through it.

I used Claude to write much of the code. The idea, the design decisions and the testing direction are mine.

## How I know it works, and what I don't know yet

**Tested so far**

| What | Result |
|---|---|
| Random equations solved, every line checked with numbers | 3,798 equations, 60,665 lines, 0 false lines |
| Questions checked for a correct answer and a helpful reply to each wrong choice | 24,632, 0 problems |
| "I'm confused" pictures drawn, with the sums in them checked | 15,035 pictures, 0 problems |
| The 16 problems on the sample homework photos, wrong answers included | 16 of 16 read correctly by the AI on the live site, and 16 of 16 played to the right answer at phone and laptop size |
| Made-up photos in 7 handwriting styles: every symbol matched one by one | 69 of 70 |
| Whole lessons played in a real browser, at phone and laptop size | 145 steps answered wrong and then right, plus 30 photo runs, no errors |

**Not tested yet:** whether students learn more with it. The photos in my tests use handwriting fonts, not real students' pages, so real handwriting will be harder. I'd rather say that here than have you find it.

**The plan to find out**

1. **This week: watch 5 to 8 students use it.** Each brings a problem they got stuck on. I say nothing and write down where they hesitate, whether Pal reads their page, and whether they can explain one step back to me. Goal: 4 out of 5 pages read right, and everyone gets to the end without help.
2. **January: a small fair test.** About 30 students in Algebra 1 each do a five-question pre-test, then 15 minutes of practice with either Pal or a normal written solution, picked at random. They take a post-test right after and another a week later, both **without any help**, because practice scores are exactly what misled people in the chatbot study.
3. **What would change my mind.** If Pal's group does no better a week later, the animation is decoration, and I'd put the effort into *Try it* instead. If students only ever use *Watch it*, I'd start each lesson with a question.

## Challenges, and what's next

- **Real handwriting is messy.** If Pal can't match every symbol, he falls back to rough positions, and if he can't read the page at all, he asks you to type it and keeps your photo.
- **One letter only, for now.** Next are two-equation systems, inequalities and lines (y = mx + b), in the order they show up in Algebra 1. The animation already works from data, so a new topic needs new solving rules, not new drawings.
- **Checking your work, not only the question.** The next big feature is taking a photo of your *attempt*, so Pal can circle the line where it went wrong.
- **Access.** It runs in a phone browser with no account, works with reduced motion, and says every step in very few words, which should help English learners. I want to test that with them, not assume it.

## Sources

1. NAEP 2024 Mathematics, grade 8 public schools: [state snapshot with national figures](https://nces.ed.gov/nationsreportcard/subject/publications/stt2024/pdf/2024219MA8.pdf)
2. Bastani et al., "Generative AI without guardrails can harm learning", PNAS, 2025: [paper](https://papers.ssrn.com/abstract=4895486), [summary](https://knowledge.wharton.upenn.edu/article/without-guardrails-generative-ai-can-harm-education)
3. Barbieri et al., "A Meta-analysis of the Worked Examples Effect on Mathematics Performance", Educational Psychology Review, 2023: [paper](https://doi.org/10.1007/s10648-023-09745-1)
4. Schroeder and Cenkci, "Spatial Contiguity and Spatial Split-Attention Effects in Multimedia Learning Environments: a Meta-Analysis", Educational Psychology Review, 2018
