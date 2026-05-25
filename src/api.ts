// --- api.ts ---

import { WeatherResponse } from "./types";

// APIのエンドポイントを定義
const API_ENDPOINT = "https://api.open-meteo.com/v1/forecast";

/**
 * 天気APIを呼び出す関数
 * @param latitude 緯度
 * @param longitude 経度
 * @param timezone タイムゾーン
 * @returns 天気APIのレスポンス
 */
export async function getWeather(latitude: number, longitude: number, timezone: string | undefined): Promise<WeatherResponse> {
    let url = `${API_ENDPOINT}?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m`;
    if (timezone !== undefined) {
        url += `&timezone=${timezone}`;
    }
    const response = await fetch(url);
    // エラーハンドリング
    if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status} ${response.statusText}`);
    }
    return response.json();
}
