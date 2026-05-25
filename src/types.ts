// --- types.ts ---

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
