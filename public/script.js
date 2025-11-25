// WebSocket đến server Node.js
const ws = new WebSocket("ws://localhost:8080");

// HTML elements
const tempSpan = document.getElementById("temp");
const humiSpan = document.getElementById("humi");

// Chart.js setup cho NHIỆT ĐỘ
const tempCtx = document.getElementById("tempChart").getContext("2d");
const tempData = {
    labels: [],
    datasets: [{
        label: "Temperature (°C)",
        data: [],
        borderWidth: 2,
        borderColor: "red"
    }]
};
const tempChart = new Chart(tempCtx, { type: "line", data: tempData });

// Chart.js setup cho ĐỘ ẨM
const humiCtx = document.getElementById("humiChart").getContext("2d");
const humiData = {
    labels: [],
    datasets: [{
        label: "Humidity (%)",
        data: [],
        borderWidth: 2,
        borderColor: "blue"
    }]
};
const humiChart = new Chart(humiCtx, { type: "line", data: humiData });

// Khi nhận dữ liệu từ Node.js
ws.onmessage = (msg) => {
    const d = JSON.parse(msg.data);

    // Update real-time values
    tempSpan.innerText = d.temp;
    humiSpan.innerText = d.humi;

    // Time label
    const time = new Date().toLocaleTimeString();

    // Update NHIỆT ĐỘ chart
    tempData.labels.push(time);
    tempData.datasets[0].data.push(d.temp);

    // Update ĐỘ ẨM chart
    humiData.labels.push(time);
    humiData.datasets[0].data.push(d.humi);

    // Giới hạn 20 điểm
    if (tempData.labels.length > 20) {
        tempData.labels.shift();
        tempData.datasets[0].data.shift();
        humiData.labels.shift();
        humiData.datasets[0].data.shift();
    }

    tempChart.update();
    humiChart.update();
};
