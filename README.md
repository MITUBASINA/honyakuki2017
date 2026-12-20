# 翻訳機2017

2017年ごろの機械翻訳の、不安定で珍妙な訳を再現する翻訳機です。

https://mitubasina.github.io/honyakuki2017/

- 日本語と英語を相互に翻訳します。
- 翻訳はブラウザの中の小さな翻訳モデル（[Transformers.js](https://github.com/huggingface/transformers.js)）で行い、入力した文章はどこにも送信されません。
- 初回だけ翻訳モデル（1方向あたり約100MB）をダウンロードします。
- 入力文ごとに乱数の種を固定してサンプリングするため、同じ文には同じ訳が出ますが、句読点ひとつ変えるだけで訳ががらりと変わります。

## 翻訳モデル

- 日本語→英語: [Helsinki-NLP/opus-mt-ja-en](https://huggingface.co/Helsinki-NLP/opus-mt-ja-en)（Apache-2.0）の ONNX 版 [Xenova/opus-mt-ja-en](https://huggingface.co/Xenova/opus-mt-ja-en)
- 英語→日本語: [Mitsua/elan-mt-bt-en-ja](https://huggingface.co/Mitsua/elan-mt-bt-en-ja)（CC BY-SA 4.0）の ONNX 版 [fluxora-labs/elan-mt-bt-en-ja-onnx-int8](https://huggingface.co/fluxora-labs/elan-mt-bt-en-ja-onnx-int8)

特定の翻訳サービスとは関係ありません。
