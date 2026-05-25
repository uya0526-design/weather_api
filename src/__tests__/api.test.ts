// --- api.test.ts ---

import { describe, test, expect, jest, afterEach } from "@jest/globals";
import { getWeather } from "../api";

describe("getWeather", () => {
    afterEach(() => {
        jest.restoreAllMocks();
    });
    // 天気APIの呼び出しが成功すること
    test("天気APIの呼び出しをした結果、WeatherResponse型のオブジェクトが返されること", async () => {
        const weather = await getWeather(35, 139, "Asia/Tokyo");
        expect(weather).toMatchObject({
            latitude: expect.any(Number),
            longitude: expect.any(Number),
            timezone: expect.any(String),
            timezone_abbreviation: expect.any(String),
            current_units: {
                temperature_2m: expect.any(String),
                relative_humidity_2m: expect.any(String),
                weather_code: expect.any(String),
                wind_speed_10m: expect.any(String),
            },
            current: {
                time: expect.any(String),
                interval: expect.any(Number),
                temperature_2m: expect.any(Number),
                relative_humidity_2m: expect.any(Number),
                weather_code: expect.any(Number),
                wind_speed_10m: expect.any(Number),
            },
        });
    });
    // 天気APIの呼び出しが失敗すること
    test("天気APIの呼び出しをした結果、エラーが発生すること", async () => {
        jest.spyOn(global, "fetch").mockResolvedValue({
            ok: false,
            status: 400,
            statusText: "Bad Request",
            json: () => Promise.resolve({ error: "Invalid latitude or longitude" }),
        } as Response);
        await expect(getWeather(-1, -1, "Asia/Tokyo")).rejects.toThrow();
    });
});
