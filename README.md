# シンプルお天気API呼び出し CLI / Simple weather API call CLI

![TypeScript](https://img.shields.io/badge/TypeScript-6.x-3178C6?logo=typescript&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-v18+-339933?logo=node.js&logoColor=white)
![Jest](https://img.shields.io/badge/Tested_with-Jest-C21325?logo=jest&logoColor=white)
![License](https://img.shields.io/badge/License-ISC-blue)

TypeScript で作ったシンプルな天気API呼び出しの CLI ツールです。  
This is a simple CLI tool for calling weather APIs, written in TypeScript.

---

## 概要 / Overview

都市を選択するか、緯度・経度を入力することで天気のAPI呼び出しができる CLI ツールです。  
This is a CLI tool that allows you to call weather APIs by selecting a city or entering its latitude and longitude.

async/await・fetch・レスポンス型定義 を中心に実装しています。  
The implementation focuses on async/await, fetch, and response type definitions.

---

## 機能 / Features

| # | 機能 | Description |
|---|------|-------------|
| 1 | 都市を選択してAPIを実行 | Select a city and execute the API |
| 2 | 緯度経度を入力してAPIを実行 | Enter latitude and longitude to execute the API |
| 3 | 終了 | Exit the tool |

---

## 技術スタック / Tech Stack

| | |
|---|---|
| Language | TypeScript |
| Runtime | Node.js |
| Test Framework | Jest + ts-jest |
| Module System | CommonJS (NodeNext resolution) |

---

## フォルダ構成 / Project Structure

```
20260525_weather_api/
├── src/
│   ├── index.ts             # エントリポイント / Entry point
│   ├── api.ts               # API操作ロジック / Business logic
│   ├── types.ts             # 型定義 / Type definitions
│   └── __tests__/
│       └── api.test.ts     # ユニットテスト / Unit tests
├── jest.config.js
├── tsconfig.json
├── package.json
├── README.md
└── LEARNING_LOG.md
```

---

## セットアップ / Getting Started

### 必要環境 / Prerequisites

- Node.js v18+
- npm v9+

### インストール / Install

```bash
git clone https://github.com/uya0526-design/weather_api.git
cd weather_api
npm install
```

### 起動 / Run

```bash
npm start
```

### テスト / Test

```bash
npm test
```

---

## 実行例 / Example

```
お天気API呼び出しCLI / Weather API Call CLI
================================================
1. 都市名を選択して実行
2. 緯度と経度を入力して実行
3. 終了
選択してください: 1
1. 札幌
2. 仙台
3. 東京
4. 名古屋
5. 大阪
6. 福岡
7. 鹿児島
8. 那覇
都市名を選択してください: 3
東京の天気: 一部曇り
東京の気温: 20.4°C
東京の湿度: 80%
東京の風速: 3.1km/h
================================================
1. 都市名を選択して実行
2. 緯度と経度を入力して実行
3. 終了
選択してください: 3
終了します
```

---

## テスト結果 / Test Results

```
 PASS  src/__tests__/api.test.ts
                                                                                                                
Test Suites: 1 passed, 1 total                                                                                  
Tests:       2 passed, 2 total
Snapshots:   0 total
Time:        1.216 s, estimated 2 s
```

---

## 型設計 / Type Design

```typescript
// 選択可能な都市のリストを定義
export const cityList = [
    "札幌",
    "仙台",
    "東京",
    "名古屋",
    "大阪",
    "福岡",
    "鹿児島",
    "那覇"
]
// 都市の緯度と経度とタイムゾーンを定義（札幌、仙台、東京、名古屋、大阪、福岡、鹿児島、那覇）
export const cityCoordinates = {
    "札幌": {
        "latitude": 43.06417,
        "longitude": 141.34694,
        "timezone": "Asia/Tokyo"
    },
    "仙台": {
        "latitude": 38.26912,
        "longitude": 140.86694,
        "timezone": "Asia/Tokyo"
    },
    "東京": {
        "latitude": 35.68123,
        "longitude": 139.76712,
        "timezone": "Asia/Tokyo"
    },
    "名古屋": {
        "latitude": 35.18144,
        "longitude": 136.88250,
        "timezone": "Asia/Tokyo"
    },
    "大阪": {
        "latitude": 34.69374,
        "longitude": 135.50216,
        "timezone": "Asia/Tokyo"
    },
    "福岡": {
        "latitude": 33.59018,
        "longitude": 130.38137,
        "timezone": "Asia/Tokyo"
    },
    "鹿児島": {
        "latitude": 31.56031,
        "longitude": 130.55808,
        "timezone": "Asia/Tokyo"
    },
    "那覇": {
        "latitude": 26.21236,
        "longitude": 127.68089,
        "timezone": "Asia/Tokyo"
    }
}
// 天気APIのレスポンス型を定義
/**
- レスポンス例（実際に確認済み）:
{
  "latitude": 35.7,
  "longitude": 139.6875,
  "timezone": "Asia/Tokyo",
  "timezone_abbreviation": "GMT+9",
  "current_units": {
    "temperature_2m": "°C",
    "relative_humidity_2m": "%",
    "weather_code": "wmo code",
    "wind_speed_10m": "km/h"
  },
  "current": {
    "time": "2026-05-25T02:45",
    "interval": 900,
    "temperature_2m": 16.8,
    "relative_humidity_2m": 90,
    "weather_code": 3,
    "wind_speed_10m": 2.9
  }
}
 */
export type WeatherResponse = {
    latitude: number;
    longitude: number;
    timezone: string;
    timezone_abbreviation: string;
    current_units: {
        temperature_2m: string;
        relative_humidity_2m: string;
        weather_code: string;
        wind_speed_10m: string;
    };
    current: {
        time: string;
        interval: number;
        temperature_2m: number;
        relative_humidity_2m: number;
        weather_code: number;
        wind_speed_10m: number;
    };
}
// 天気コードを定義
/**
- WMO天気コード（weather_code）の主な対応:
  0: 快晴, 1: 晴れ, 2: 一部曇り, 3: 曇り,
  45/48: 霧, 51/53/55: 霧雨, 61/63/65: 雨（小/中/大）,
  71/73/75: 雪（小/中/大）, 95: 雷雨
 */
export const WeatherCode = {
    0 : { "name": "快晴" },
    1 : { "name": "晴れ" },
    2 : { "name": "一部曇り" },
    3 : { "name": "曇り" },
    45 : { "name": "霧" },
    48 : { "name": "霧" },
    51 : { "name": "雨（小）" },
    53 : { "name": "雨（中）" },
    55 : { "name": "雨（大）" },
    61 : { "name": "雨（小）" },
    63 : { "name": "雨（中）" },
    65 : { "name": "雨（大）" },
    71 : { "name": "雪（小）" },
    73 : { "name": "雪（中）" },
    75 : { "name": "雪（大）" },
    95 : { "name": "雷雨" },
}
```

---

## License

[ISC](https://opensource.org/licenses/ISC)
