# 学習ログ / Learning Log

**日付**: 2026-05-25  
**テーマ**: TypeScript CLI「天気取得ツール」開発

---

## 自分で実装した部分

### types.ts
- `cityList`（都市名の配列）と `cityCoordinates`（緯度・経度・タイムゾーンのオブジェクト）の定義
- `WeatherResponse` 型（APIレスポンスの interface 設計）
- `WeatherCode` オブジェクト（WMOコードと日本語テキストのマッピング）
  - 最初は `enum` で実装 → 日本語テキストへの変換がしやすい `const` オブジェクトに自分で判断して変更

### api.ts
- `getWeather` 関数の実装（fetch による非同期API呼び出し）
- URL クエリパラメータの組み立て
- `response.ok` によるHTTPエラーハンドリング
- `timezone` が `undefined` の場合の分岐処理

### index.ts
- `readline` を使った `askQuestion` 関数（Promise 化）
- `while(true)` ループによるメニュー繰り返し
- 都市選択・緯度経度入力の2つのフロー実装
- 入力バリデーション（`isNaN`・範囲チェック）
- `WeatherCode` を使った天気コードの日本語変換ロジック
- `main().catch()` でのエラーハンドリング

### api.test.ts
- `describe` / `test` / `expect` によるテスト構造の設計
- 成功ケース: 実際のAPIを叩いて動作確認
- 失敗ケース: `jest.spyOn` + `mockResolvedValue` でモックを使ったエラーテスト
- `afterEach` によるモックのクリーンアップ設計

---

## AIに指摘してもらった部分・修正した内容

| # | 指摘内容 | 修正内容 |
|---|---------|---------|
| 1 | `WeatherResponse` の数値フィールドが `string` になっていた | `latitude` / `longitude` / `current` 内の数値フィールドを `number` に修正 |
| 2 | 風速の単位を `m/s` とハードコードしていた | `weather.current_units.wind_speed_10m` から動的に取得するよう変更（気温・湿度も同様に改善） |
| 3 | `WeatherCode` のキーが文字列 `"0"` だったが `weather_code`（数値）と不整合 | キーを数値 `0` に変更 |
| 4 | `index.ts` で使っていない `WeatherResponse` をインポートしていた | インポートから削除 |
| 5 | 成功テストが `toBeDefined()` のみで型確認ができていなかった | `toMatchObject` + `expect.any(Number/String)` に変更 |
| 6 | `jest.restoreAllMocks()` をテスト本体に書いていた（テスト失敗時に呼ばれないリスク） | `afterEach` に移動 |
| 7 | `toMatchObject` 追加後も `toBeDefined()` が残っていて重複していた | 冗長な `toBeDefined()` を全削除 |

---

## 学んだこと

### TypeScript の型定義
- JSONレスポンスの各フィールドを `type` で表現する方法
- `number` と `string` の使い分けの重要性（型定義ミスは実行時エラーにつながる）
- `keyof typeof` でオブジェクトのキーの型を取り出す方法
- `as const` を使わずとも TypeScript が推論してくれるケースがあること

### async/await と fetch
- `async function` と `await` で非同期処理を同期的に書く方法
- `response.ok` で HTTP エラーを検出する方法
- `response.json()` で JSON を取得する方法

### Jest テスト
- `describe` / `test` / `expect` の基本構造
- `jest.spyOn(global, "fetch")` でグローバルな `fetch` をモックに差し替える方法
- `mockResolvedValue` で `Promise` を返すモックを作る方法
- `rejects.toThrow()` で非同期エラーを検証する方法
- `afterEach` でテスト後のクリーンアップを行う方法（Java の `@AfterEach` に相当）
- `toMatchObject` + `expect.any()` でオブジェクトの構造と型を一括検証する方法

### 設計上の判断
- **単位はハードコードせず API レスポンスから取得する**方が仕様変更に強い
- **使わないインポートは削除する**（可読性・保守性の観点）
- **テストは「動く」だけでなく「何を検証しているか」を意識して書く**

---

## npm パッケージのバージョン管理

### peer dependency とは
- あるパッケージが「動作するために必要な別パッケージのバージョン範囲」を指定したもの
- Java で言う `pom.xml` の `<dependency>` に近い概念

### 学んだこと
- `npm install` は各パッケージを**独立して最新版**にするため、組み合わせのバージョンがズレる場合がある
- ただし npm はエラーにせずそのままインストールするため、気づきにくい
- `npm info <パッケージ名> peerDependencies` で対応バージョンを事前確認できる

```bash
npm info ts-jest peerDependencies
# 結果: jest: '^29.0.0 || ^30.0.0' → jest 29 と 30 の両方に対応していた
```

- 今回は `jest ^30` と `ts-jest ^29` の組み合わせだったが、ts-jest が両バージョンに対応していたため実際には問題なかった
- **AIの指摘が必ずしも正しいとは限らない。コマンドで事実を確認することが大事。**

---

## 振り返り

今回は「コードを自分で書いてAIにレビューしてもらう」スタイルで開発した。  
指摘はすべてヒントとして受け取り、自分で考えて修正することができた。

特に `toMatchObject` + `expect.any()` の組み合わせは、単なる存在確認ではなく **型も含めた検証**ができる点で実践的な書き方だと感じた。  
`afterEach` の使い方も、「テストが失敗した場合」を想定したロバストな設計として理解できた。

また、AIに「バージョン不一致の可能性がある」と指摘されても、`npm info` で自分で確認して「実際は問題なかった」と判断できたことも良い経験だった。
