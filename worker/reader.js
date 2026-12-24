// Pal's reader: a photo of one equation in, plain text out. It never solves anything and never stores the photo.
// Runs on Cloudflare Workers AI. Bindings: AI, PER_PERSON and EVERYONE (rate limits).
const PROMPT = 'Copy the handwritten or printed equation in this photo exactly as written, as one line of plain text. Use ^ for powers, (top)/(bottom) for fractions, sqrt(...) for roots, * for times. Leave out any problem number such as "3)". Do not solve it. If there is no equation, reply NONE. Reply with only the equation.';
const MODELS = ['@cf/meta/llama-4-scout-17b-16e-instruct', '@cf/qwen/qwen3.8-27b'];
const reply = (o, status = 200) => new Response(JSON.stringify(o), { status, headers: { 'content-type': 'application/json', 'cache-control': 'no-store' } });
// Keep only a line that looks like an equation, so nothing else can come back.
export const tidy = t => {
  const line = String(t || '').replace(/<think>[\s\S]*?<\/think>/g, '').replace(/[`$]/g, '').split('\n').map(s => s.trim()).filter(s => s.includes('=')).pop() || '';
  return line.length <= 90 && /^[\w\s.+\-−–*/^()=|{}\\√²³×·÷,]+$/.test(line) ? line.replace(/^\d+\s*[).:]\s+(?=\S)/, m => /\(/.test(line.slice(0, m.length)) ? m : '') : '';
};
export default {
  async fetch(req, env) {
    if (req.method !== 'POST') return reply({ error: 'Send a photo.' }, 405);
    const who = (req.headers.get('x-forwarded-for') || req.headers.get('cf-connecting-ip') || '?').split(',')[0].trim();
    if (!(await env.PER_PERSON.limit({ key: who })).success || !(await env.EVERYONE.limit({ key: 'all' })).success) return reply({ error: 'Too many photos at once. Wait a minute.' }, 429);
    if (+(req.headers.get('content-length') || 0) > 900000) return reply({ error: 'That photo is too big.' }, 413);
    let image; try { ({ image } = await req.json()); } catch { }
    if (typeof image !== 'string' || image.length > 900000 || !/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(image)) return reply({ error: 'Send a JPG or PNG.' }, 400);
    for (const model of MODELS) try {
      const r = await env.AI.run(model, { messages: [{ role: 'user', content: [{ type: 'text', text: PROMPT }, { type: 'image_url', image_url: { url: image } }] }], max_tokens: 1200, temperature: 0 });
      const equation = tidy(r?.response ?? r?.choices?.[0]?.message?.content);
      if (equation) return reply({ equation });
    } catch (e) { console.log(model, e.message); }
    return reply({ equation: '' });
  }
};
