// --- index.ts ---

import * as readline from "readline";
import { cityList, cityCoordinates, WeatherCode } from "./types";
import { getWeather } from "./api";

// コンソール入出力の設定
function askQuestion(question: string): Promise<string> {
    return new Promise((resolve) => {
        const rl = readline.createInterface({
            input: process.stdin,
            output: process.stdout
        });
        rl.question(question, (answer) => {
            resolve(answer);
            rl.close();
        });
    });
}

// メイン関数
async function main() {
    console.log("お天気API呼び出しCLI / Weather API Call CLI");
    while (true) {
        console.log("================================================");
        console.log("1. 都市名を選択して実行");
        console.log("2. 緯度と経度を入力して実行");
        console.log("3. 終了");
        const choice = await askQuestion("選択してください: ");
        switch (choice) {
            case "1": {
                cityList.forEach((city, index) => {
                    console.log(`${index + 1}. ${city}`);
                });
                const cityIndex = await askQuestion("都市名を選択してください: ");
                if (isNaN(Number(cityIndex)) || (Number(cityIndex) < 1 || Number(cityIndex) > cityList.length)) {
                    console.log("無効な選択です");
                    continue;
                }
                const city = cityList[Number(cityIndex) - 1] as keyof typeof cityCoordinates;
                const weather = await getWeather(
                    cityCoordinates[city].latitude,
                    cityCoordinates[city].longitude,
                    cityCoordinates[city].timezone
                );
                let weatherName = "異常気象";
                if (weather.current.weather_code in WeatherCode) {
                    weatherName = WeatherCode[weather.current.weather_code as keyof typeof WeatherCode].name;
                }
                console.log(`${city}の天気: ${weatherName}`);
                console.log(`${city}の気温: ${weather.current.temperature_2m}${weather.current_units.temperature_2m}`);
                console.log(`${city}の湿度: ${weather.current.relative_humidity_2m}${weather.current_units.relative_humidity_2m}`);
                console.log(`${city}の風速: ${weather.current.wind_speed_10m}${weather.current_units.wind_speed_10m}`);
                break;
            }
            case "2": {
                const latitude = await askQuestion("緯度を入力してください: ");
                const longitude = await askQuestion("経度を入力してください: ");
                if (isNaN(Number(latitude)) || isNaN(Number(longitude))) {
                    console.log("無効な緯度または経度です");
                    continue;
                }
                const weather = await getWeather(
                    Number(latitude),
                    Number(longitude),
                    undefined
                );
                let weatherName = "異常気象";
                if (weather.current.weather_code in WeatherCode) {
                    weatherName = WeatherCode[weather.current.weather_code as keyof typeof WeatherCode].name;
                }
                console.log(`天気: ${weatherName}`);
                console.log(`気温: ${weather.current.temperature_2m}${weather.current_units.temperature_2m}`);
                console.log(`湿度: ${weather.current.relative_humidity_2m}${weather.current_units.relative_humidity_2m}`);
                console.log(`風速: ${weather.current.wind_speed_10m}${weather.current_units.wind_speed_10m}`);
                break;
            }
            case "3":
                console.log("終了します");
                return;
            default:
                console.log("無効な選択です");
                break;
        }
    }
}

// メイン関数を実行
main().catch((error) => {
    console.error(error);
    process.exit(1);
});
