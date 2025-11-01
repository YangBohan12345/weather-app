// 获取 DOM 元素
const cityInput = document.getElementById("city-input");
const searchBtn = document.getElementById("search-btn");
const cityName = document.getElementById("city-name");
const temp = document.querySelector(".temp");
const description = document.querySelector(".description");
const feelsLike = document.getElementById("feels-like");
const windSpeed = document.getElementById("wind-speed");
const humidity = document.getElementById("humidity");
const clothingTip = document.getElementById("clothing-tip");

// 点击搜索按钮获取天气
searchBtn.addEventListener("click", () => {
    const city = cityInput.value;
    if (city) {
        fetchWeather(city);
    } else {
        alert("请输入城市名称！");
    }
});

// 模拟天气数据（暂时不用 API）
function fetchWeather(city) {
    // 这里先模拟数据，后续替换成真实 API
    const mockData = {
        name: city,
        main: {
            temp: 22,
            feels_like: 20,
            humidity: 65
        },
        weather: [{ description: "晴天" }],
        wind: { speed: 10 }
    };

    updateWeatherUI(mockData);
}

// 更新天气界面
function updateWeatherUI(data) {
    cityName.textContent = data.name;
    temp.innerHTML = `${data.main.temp}<span>°C</span>`;
    description.textContent = data.weather[0].description;
    feelsLike.textContent = `${data.main.feels_like}°C`;
    windSpeed.textContent = `${data.wind.speed} km/h`;
    humidity.textContent = `${data.main.humidity}%`;

    // 根据温度推荐穿搭
    recommendClothing(data.main.temp);
}

// 穿搭推荐逻辑
function recommendClothing(temp) {
    let tip = "";
    if (temp < 0) tip = "❄️ 极寒！穿羽绒服+围巾！";
    else if (temp < 10) tip = "🥶 寒冷，建议穿厚外套。";
    else if (temp < 20) tip = "🧥 凉爽，适合穿夹克或毛衣。";
    else if (temp < 30) tip = "👕 温暖，T恤+薄外套即可。";
    else tip = "🔥 炎热！穿短袖+防晒！";

    clothingTip.textContent = tip;
}