// 翻訳モデルを動かすワーカー。入力ごとに乱数の種を固定してサンプリングするので、
// 同じ文には同じ訳、少し違う文にはがらりと違う訳が出る。
import {pipeline, env, random} from 'https://cdn.jsdelivr.net/npm/@huggingface/transformers@4.3.2';

env.allowLocalModels = false;

const MODELS = {
  'ja-en': 'Xenova/opus-mt-ja-en',
  'en-ja': 'fluxora-labs/elan-mt-bt-en-ja-onnx-int8'
};
const loaded = {};

const load = dir => loaded[dir] ??= pipeline('translation', MODELS[dir], {
  dtype: 'q8',
  device: 'wasm',
  progress_callback: x => {
    if (x.status === 'progress_total') postMessage({type: 'progress', loaded: x.loaded, total: x.total});
  }
});

self.onmessage = async ({data: {id, dir, parts, seed, temp}}) => {
  try {
    const tr = await load(dir);
    const out = [];
    for (let i = 0; i < parts.length; i++) {
      const s = parts[i];
      if (!s.trim()) { out.push(s); continue; }
      random.seed((seed + i * 7919) >>> 0);
      const n = [...s].length;
      const max = Math.max(16, Math.min(256, Math.round(dir === 'ja-en' ? n * 1.6 + 10 : n * 0.9 + 10)));
      const r = await tr(s, {do_sample: true, temperature: temp, top_k: 20, num_beams: 1, max_new_tokens: max});
      out.push(r[0].translation_text);
      postMessage({type: 'partial', id, out});
    }
    postMessage({type: 'done', id, out});
  } catch (e) {
    postMessage({type: 'error', id, message: String(e?.message || e)});
  }
};
